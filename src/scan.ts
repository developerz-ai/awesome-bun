import type { Effort, Replacement } from "./data.ts";

export interface Manifest {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
  name?: string;
  workspaces?: string[] | { packages?: string[] };
}

export interface Finding {
  need: string;
  bun: string;
  since: string;
  effort: Effort;
  note?: string;
  docs: string;
  packages: string[];
}

export interface Report {
  total: number;
  /** Packages Bun can stand in for without a caveat: effort `drop` or `swap`. */
  removable: number;
  maybe: number;
  findings: Finding[];
}

const matches = (pattern: string, name: string): boolean =>
  pattern.endsWith("/*")
    ? name.startsWith(pattern.slice(0, -1))
    : pattern === name;

const ORDER: Effort[] = ["drop", "swap", "maybe"];

/** Compares package.json files with what Bun has built in. Reads names only; it runs nothing. */
export function scan(project: Manifest[], replacements: Replacement[]): Report {
  const own = new Set(project.map((p) => p.name));
  const all = project.flatMap((p) =>
    Object.keys({
      ...p.optionalDependencies,
      ...p.devDependencies,
      ...p.dependencies,
    }),
  );
  const names = [...new Set(all)].filter((n) => !own.has(n)).toSorted();
  const findings = replacements
    .map((r) => ({
      need: r.need,
      bun: r.bun,
      since: r.since,
      effort: r.effort,
      note: r.note,
      docs: `https://bun.com/docs/${r.docs}`,
      packages: names.filter((n) => r.packages.some((p) => matches(p, n))),
    }))
    .filter((f) => f.packages.length > 0)
    .toSorted((a, b) => ORDER.indexOf(a.effort) - ORDER.indexOf(b.effort));
  const count = (efforts: Effort[]) =>
    findings
      .filter((f) => efforts.includes(f.effort))
      .reduce((n, f) => n + f.packages.length, 0);
  return {
    total: names.length,
    removable: count(["drop", "swap"]),
    maybe: count(["maybe"]),
    findings,
  };
}
