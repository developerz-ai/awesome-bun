import { join } from "node:path";

const DATA = join(import.meta.dir, "..", "data");

export interface Entry {
  name: string;
  /** GitHub `owner/name`. Either this or `url` is set. */
  repo?: string;
  url?: string;
  /** The package CI installs and runs. Missing: an app, a service or a page. */
  npm?: string;
  /** A version range, when the newest one does not work on Bun. */
  version?: string;
  /** Peer packages the test needs. */
  add?: string[];
  /** The package cannot work without its install script. */
  scripts?: boolean;
  what: string;
  /** Ends the sentence "Pick it when …". Required on a pick. */
  when?: string;
  note?: string;
  pick?: boolean;
  /** Made by developerz.ai. Marked in every list. */
  ours?: boolean;
  group?: string;
}

export interface Section {
  id: string;
  title: string;
  entries: Entry[];
}

export type Effort = "drop" | "swap" | "maybe";

export interface Replacement {
  id: string;
  need: string;
  /** npm names; `@scope/*` matches a whole scope. */
  packages: string[];
  /** What the table shows when there is no package to name. */
  shown?: string[];
  bun: string;
  since: string;
  docs: string;
  effort: Effort;
  note?: string;
  top?: boolean;
}

/** Before and after, for the page "Replace X with Bun". */
export interface Example {
  title: string;
  lang: "ts" | "sh";
  before: string;
  after: string;
  steps: string[];
}

export interface Result {
  /** `ok`: installed and ran. `fail`: installed, did not run. `install`: did not install. */
  test?: "ok" | "fail" | "install";
  version?: string;
  error?: string;
  /** Weekly checks failed in a row. */
  fails?: number;
  pushed?: string;
  archived?: boolean;
  gone?: boolean;
}

export interface Status {
  bun: string;
  checked: string;
  entries: Record<string, Result>;
}

async function yaml<T>(file: string): Promise<T> {
  return Bun.YAML.parse(await Bun.file(join(DATA, file)).text()) as T;
}

export const keyOf = (e: Entry): string => e.npm ?? e.repo ?? e.url ?? e.name;
export const linkOf = (e: Entry): string =>
  e.url ?? `https://github.com/${e.repo}`;

export async function loadSections(): Promise<Section[]> {
  const list = await yaml<{ id: string; title: string }[]>("sections.yml");
  return Promise.all(
    list.map(async (s) => ({
      ...s,
      entries: await yaml<Entry[]>(`${s.id}.yml`),
    })),
  );
}

export const loadReplacements = (): Promise<Replacement[]> =>
  yaml("replaces.yml");

/** By the id of the replacement. */
export const loadExamples = (): Promise<Record<string, Example>> =>
  yaml("examples.yml");

export async function loadStatus(): Promise<Status> {
  const file = Bun.file(join(DATA, "status.json"));
  return (await file.exists())
    ? file.json()
    : { bun: "", checked: "", entries: {} };
}

/** Every rule of the list that a machine can check. Returns one line per problem. */
export function problems(
  sections: Section[],
  replacements: Replacement[],
): string[] {
  const out: string[] = [];
  const seen = new Map<string, string>();
  const known = new Set([
    "name",
    "repo",
    "url",
    "npm",
    "version",
    "add",
    "scripts",
    "what",
    "when",
    "note",
    "pick",
    "ours",
    "group",
  ]);
  for (const s of sections) {
    const rest = s.entries.filter((e) => !e.pick).map((e) => e.name);
    const sorted = rest.toSorted((a, b) =>
      a.localeCompare(b, "en", { sensitivity: "base" }),
    );
    const wrong = rest.findIndex((n, i) => n !== sorted[i]);
    if (wrong >= 0)
      out.push(
        `${s.id}: "${rest[wrong]}" is out of order; after the picks, entries go from A to Z`,
      );
    const picks = s.entries.filter((e) => e.pick).length;
    if (picks === 0 || picks > 5)
      out.push(`${s.id}: has ${picks} picks; a section has 1 to 5`);
    if (s.entries.findIndex((e) => !e.pick) < picks && picks < s.entries.length)
      out.push(`${s.id}: picks come first`);
    if (s.entries[0]?.ours)
      out.push(`${s.id}: our own project cannot be first`);
    for (const e of s.entries) {
      const at = `${s.id}: ${e.name}`;
      for (const k of Object.keys(e))
        if (!known.has(k)) out.push(`${at}: unknown key "${k}"`);
      if (!e.name || !e.what) out.push(`${at}: needs "name" and "what"`);
      if (!e.repo === !e.url)
        out.push(`${at}: needs "repo" or "url", not both`);
      if (e.repo && !/^[\w.-]+\/[\w.-]+$/.test(e.repo))
        out.push(`${at}: "repo" is owner/name`);
      if (e.what && !/[.!]$/.test(e.what))
        out.push(`${at}: "what" ends with a full stop`);
      if (e.what && e.what.length > 170)
        out.push(
          `${at}: "what" is ${e.what.length} characters; 170 is the most`,
        );
      if (
        /\b(best|fastest|blazing|ultimate guide|revolutionary|next-gen|world-class)\b/i.test(
          e.what,
        )
      )
        out.push(`${at}: say what it does, not how great it is`);
      if (e.pick && !e.when && !["built-with-bun", "learn"].includes(s.id))
        out.push(`${at}: a pick needs "when"`);
      if (e.when?.endsWith("."))
        out.push(`${at}: "when" has no full stop; the page adds it`);
      if (e.repo?.startsWith("developerz-ai/") !== Boolean(e.ours))
        if (e.repo?.startsWith("developerz-ai/"))
          out.push(`${at}: our own project needs "ours: true"`);
      const key = keyOf(e).toLowerCase();
      if (seen.has(key)) out.push(`${at}: already listed in ${seen.get(key)}`);
      seen.set(key, s.id);
    }
  }
  const ours = sections.flatMap((s) => s.entries).filter((e) => e.ours).length;
  if (ours > 5) out.push(`${ours} of our own projects; 5 is the most`);
  const names = new Map<string, string>();
  for (const r of replacements) {
    if (!/^\d+\.\d+\.\d+$/.test(r.since))
      out.push(`replaces: ${r.id}: "since" is a full version`);
    if (!["drop", "swap", "maybe"].includes(r.effort))
      out.push(`replaces: ${r.id}: unknown effort "${r.effort}"`);
    for (const p of r.packages) {
      if (names.has(p))
        out.push(`replaces: ${p} is in ${names.get(p)} and ${r.id}`);
      names.set(p, r.id);
    }
  }
  return out;
}
