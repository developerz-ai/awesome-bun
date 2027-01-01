#!/usr/bin/env bun
import { resolve } from "node:path";
import {
  type Effort,
  keyOf,
  linkOf,
  loadReplacements,
  loadSections,
  loadStatus,
} from "./data.ts";
import { type Manifest, readProject, type Report, scan } from "./scan.ts";

const HELP = `awesome-bun: what Bun can replace in your project, and good packages for the rest

  bunx awesome-bun [folder]       read package.json and say what you can uninstall
  bunx awesome-bun find <words>   search the list
  --json                          the same as JSON
  --help                          this text

It reads package.json, in a monorepo also those of the workspaces. Nothing else. It changes nothing and sends nothing.`;

const color = Bun.enableANSIColors && !process.env.NO_COLOR;
const paint = (code: number) => (s: string) =>
  color ? `\u001b[${code}m${s}\u001b[0m` : s;
const [bold, dim, green, yellow, cyan] = [
  paint(1),
  paint(2),
  paint(32),
  paint(33),
  paint(36),
];

const LABEL: Record<Effort, string> = {
  drop: green("Just uninstall"),
  swap: cyan("Change a little code"),
  maybe: yellow("Maybe, read the note"),
};

const clean = (s: string) => s.replaceAll("`", "");

function show(report: Report, where: string): void {
  if (report.findings.length === 0) {
    console.log(
      `\n${green("Nothing to remove.")} None of the ${report.total} packages in ${where} is something Bun has built in.\n`,
    );
    return;
  }
  const width = Math.max(
    ...report.findings.map((f) => f.packages.join(", ").length),
  );
  const column = Math.min(width, 44);
  for (const effort of ["drop", "swap", "maybe"] as const) {
    const group = report.findings.filter((f) => f.effort === effort);
    if (group.length === 0) continue;
    console.log(`\n${bold(LABEL[effort])}`);
    for (const f of group) {
      const newer =
        Bun.semver.order(Bun.version, f.since) < 0
          ? yellow(` needs Bun ${f.since}`)
          : "";
      console.log(
        `  ${f.packages.join(", ").padEnd(column)}  ${dim("→")} ${bold(f.bun)}${newer}`,
      );
      if (f.note)
        console.log(`  ${" ".repeat(column)}    ${dim(clean(f.note))}`);
    }
  }
  const closer = `${report.maybe} ${report.maybe === 1 ? "needs" : "need"} a closer look`;
  const parts = [
    report.removable > 0 &&
      `Bun can replace ${report.removable} of your ${report.total} packages.`,
    report.maybe > 0 &&
      (report.removable > 0
        ? `${closer}.`
        : `${closer}, of ${report.total} packages.`),
  ];
  console.log(`\n${bold(parts.filter(Boolean).join(" "))}`);
  console.log(
    dim(
      "How to, and tested packages for the rest: https://github.com/developerz-ai/awesome-bun\n",
    ),
  );
}

async function find(words: string[], json: boolean): Promise<number> {
  const [sections, status] = await Promise.all([loadSections(), loadStatus()]);
  const want = words.map((w) => w.toLowerCase());
  const hits = sections
    .flatMap((s) => s.entries.map((e) => ({ section: s.title, entry: e })))
    .filter(({ section, entry }) => {
      const text = [
        section,
        entry.name,
        entry.what,
        entry.when,
        entry.npm,
        entry.repo,
      ]
        .join(" ")
        .toLowerCase();
      return want.every((w) => text.includes(w));
    });
  if (json)
    console.log(
      JSON.stringify(
        hits.map((h) => ({
          section: h.section,
          ...h.entry,
          link: linkOf(h.entry),
          status: status.entries[keyOf(h.entry)],
        })),
        null,
        2,
      ),
    );
  else if (hits.length === 0)
    console.log(
      `Nothing found for "${words.join(" ")}". Try one word, such as: bunx awesome-bun find auth`,
    );
  else {
    for (const { section, entry } of hits) {
      const tested =
        status.entries[keyOf(entry)]?.test === "ok"
          ? green(` runs on Bun ${status.bun}`)
          : "";
      console.log(
        `\n${bold(entry.name)}${entry.ours ? " ◆" : ""} ${dim(section)}${tested}\n  ${clean(entry.what)}${entry.when ? ` Pick it when ${clean(entry.when)}.` : ""}`,
      );
      if (entry.note) console.log(`  ${yellow(clean(entry.note))}`);
      console.log(
        `  ${cyan(linkOf(entry))}${entry.npm ? dim(`  bun add ${entry.npm}${entry.version ? `@${entry.version}` : ""}`) : ""}`,
      );
    }
    console.log();
  }
  return hits.length ? 0 : 1;
}

async function main(argv: string[]): Promise<number> {
  const json = argv.includes("--json");
  const unknown = argv.find(
    (a) => a.startsWith("-") && !["--json", "--help", "-h"].includes(a),
  );
  if (unknown) {
    console.error(`Unknown flag ${unknown}\n\n${HELP}`);
    return 2;
  }
  if (argv.includes("--help") || argv.includes("-h")) {
    console.log(HELP);
    return 0;
  }
  const [first, ...rest] = argv.filter((a) => !a.startsWith("-"));
  if (first === "find") {
    if (rest.length > 0) return find(rest, json);
    console.error("Say what you look for: bunx awesome-bun find auth");
    return 2;
  }
  const path = resolve(
    first ?? ".",
    first?.endsWith(".json") ? "" : "package.json",
  );
  const file = Bun.file(path);
  if (!(await file.exists())) {
    console.error(
      `No package.json at ${path}\nRun it in a project, or name the folder: bunx awesome-bun ./my-app`,
    );
    return 2;
  }
  let project: Manifest[];
  try {
    project = await readProject(path);
  } catch (error) {
    console.error(
      `Cannot read ${path} or one of its workspaces: ${(error as Error).message}`,
    );
    return 2;
  }
  const report = scan(project, await loadReplacements());
  if (json) console.log(JSON.stringify(report, null, 2));
  else
    show(
      report,
      project.length > 1
        ? `${project.length} package.json files`
        : "package.json",
    );
  return 0;
}

process.exitCode = await main(process.argv.slice(2));
