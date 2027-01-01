// Asks GitHub when each project last had a commit, and if it is archived or gone.
//   bun run health [--out results/health.json]     needs `gh`, signed in
import { parseArgs } from "node:util";
import { keyOf, loadSections, type Result } from "../src/data.ts";

const PER_CALL = 40;
type Repo = { isArchived: boolean; pushedAt: string } | null;

const { values } = parseArgs({
  options: { out: { type: "string", default: "results/health.json" } },
});
const all = (await loadSections())
  .flatMap((s) => s.entries)
  .filter((e) => e.repo);
const entries: Record<string, Result> = {};
await Promise.all(
  Array.from({ length: Math.ceil(all.length / PER_CALL) }, async (_, page) => {
    const part = all.slice(page * PER_CALL, (page + 1) * PER_CALL);
    const query = `query{${part
      .map((e, i) => {
        const [owner, name] = (e.repo as string).split("/");
        return `r${i}:repository(owner:${JSON.stringify(owner)},name:${JSON.stringify(name)}){isArchived pushedAt}`;
      })
      .join(" ")}}`;
    // gh exits 1 when one repository is missing, and still prints the others.
    const child = Bun.spawn(["gh", "api", "graphql", "-f", `query=${query}`], {
      stdout: "pipe",
      stderr: "pipe",
      timeout: 60_000,
    });
    const [out, err] = await Promise.all([
      child.stdout.text(),
      child.stderr.text(),
    ]);
    await child.exited;
    const data: Record<string, Repo> | undefined = out.startsWith("{")
      ? JSON.parse(out).data
      : undefined;
    if (!data) throw new Error(`GitHub did not answer: ${err || out}`);
    for (const [i, e] of part.entries()) {
      const r = data[`r${i}`];
      entries[keyOf(e)] = r
        ? { pushed: r.pushedAt.slice(0, 10), archived: r.isArchived }
        : { gone: true };
    }
  }),
);
await Bun.write(values.out, JSON.stringify({ entries }, null, 2));
const old = new Date(Date.now() - 365 * 86_400_000).toISOString().slice(0, 10);
const bad = Object.entries(entries).filter(
  ([, r]) => r.gone || r.archived || (r.pushed ?? "") < old,
);
console.log(`${all.length - bad.length} of ${all.length} projects are active`);
for (const [key, r] of bad)
  console.log(
    `${key}: ${r.gone ? "gone" : r.archived ? "archived" : `last commit ${r.pushed}`}`,
  );
