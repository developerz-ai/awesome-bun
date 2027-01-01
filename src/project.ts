import { dirname, join } from "node:path";
import type { Manifest } from "./scan.ts";

/** The package.json files of a monorepo: the one given, and those its `workspaces` or pnpm-workspace.yaml name. */
export async function readProject(path: string): Promise<Manifest[]> {
  const root = (await Bun.file(path).json()) as Manifest;
  const folder = dirname(path);
  const listed = Array.isArray(root.workspaces)
    ? root.workspaces
    : (root.workspaces?.packages ?? []);
  const pnpm = Bun.file(join(folder, "pnpm-workspace.yaml"));
  const more = (await pnpm.exists())
    ? ((Bun.YAML.parse(await pnpm.text()) as { packages?: string[] } | null)
        ?.packages ?? [])
    : [];
  const patterns = [...listed, ...more];
  const find = async (list: string[]) => {
    const found = await Promise.all(
      list.map((p) =>
        Array.fromAsync(
          new Bun.Glob(
            `${p.replace(/^\.\//, "").replace(/\/$/, "")}/package.json`,
          ).scan({ cwd: folder }),
        ),
      ),
    );
    return new Set(found.flat().filter((f) => !f.includes("node_modules")));
  };
  const no = await find(
    patterns.filter((p) => p.startsWith("!")).map((p) => p.slice(1)),
  );
  const yes = await find(patterns.filter((p) => !p.startsWith("!")));
  const members = [...yes].filter((f) => !no.has(f)).toSorted();
  return [
    root,
    ...(await Promise.all(
      members.map((f) => Bun.file(join(folder, f)).json() as Promise<Manifest>),
    )),
  ];
}
