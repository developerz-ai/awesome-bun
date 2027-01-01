// Tests the packages whose entry or probe differs from another commit: bun scripts/changed.ts origin/main
import { type Entry, keyOf, loadSections } from "../src/data.ts";
import { probeFile } from "./probe.ts";

const base = process.argv[2];
if (!base || base.startsWith("-"))
  throw new Error("usage: bun scripts/changed.ts <commit>");

async function git(...args: string[]): Promise<string | undefined> {
  const child = Bun.spawn(["git", ...args], {
    stdout: "pipe",
    stderr: "ignore",
  });
  const text = await child.stdout.text();
  return (await child.exited) === 0 ? text : undefined;
}

const files = await git("diff", "--name-only", `${base}...HEAD`);
if (files === undefined) throw new Error(`git cannot compare with ${base}`);
const touched = new Set(files.split("\n"));
const names: string[] = [];
for (const s of await loadSections()) {
  const text = touched.has(`data/${s.id}.yml`)
    ? await git("show", `${base}:data/${s.id}.yml`)
    : undefined;
  const before = new Map(
    ((text ? Bun.YAML.parse(text) : []) as Entry[]).map((e) => [keyOf(e), e]),
  );
  for (const e of s.entries) {
    if (!e.npm) continue;
    const old = before.get(keyOf(e));
    const entryChanged =
      touched.has(`data/${s.id}.yml`) &&
      !Bun.deepEquals(
        [old?.npm, old?.version, old?.add, old?.scripts],
        [e.npm, e.version, e.add, e.scripts],
      );
    if (entryChanged || touched.has(`probes/${probeFile(e.npm)}`))
      names.push(e.npm);
  }
}
if (names.length === 0) console.log("no package to test");
else
  process.exitCode = await Bun.spawn(
    ["bun", "scripts/probe.ts", "--bun", "latest", ...names],
    { stdio: ["ignore", "inherit", "inherit"] },
  ).exited;
