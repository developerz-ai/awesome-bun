// Writes README.md, STATUS.md and llms.txt from data/. `--check` writes nothing and fails when they are old.
import { join } from "node:path";
import {
  type Entry,
  keyOf,
  linkOf,
  loadExamples,
  loadReplacements,
  loadSections,
  loadStatus,
  problems,
  type Replacement,
  type Section,
  type Status,
} from "../src/data.ts";

const ROOT = join(import.meta.dir, "..");
const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
const short = (version: string) => version.replace(/\.0$/, "");

function line(e: Entry, status: Status): string {
  const tested = status.entries[keyOf(e)]?.test === "ok" ? " ✅" : "";
  return `- [${e.name}](${linkOf(e)})${e.ours ? " ◆" : ""} - ${e.what}${e.when ? ` **Pick it when** ${e.when}.` : ""}${e.note ? ` ${e.note}` : ""}${tested}`;
}

function section(s: Section, status: Status): string {
  const picks = s.entries.filter((e) => e.pick);
  const rest = s.entries.filter((e) => !e.pick);
  const groups = [...new Set(picks.map((e) => e.group ?? ""))];
  const top = groups
    .map(
      (g) =>
        `${g ? `**${g}**\n\n` : ""}${picks
          .filter((e) => (e.group ?? "") === g)
          .map((e) => line(e, status))
          .join("\n")}`,
    )
    .join("\n\n");
  const more = rest.length
    ? `\n\n<details>\n<summary><b>${rest.length} more</b>: ${rest.map((e) => e.name).join(", ")}</summary>\n\n${rest.map((e) => line(e, status)).join("\n")}\n\n</details>`
    : "";
  return `## ${s.title}\n\n${top}${more}\n`;
}

const SITE = "https://developerz-ai.github.io/awesome-bun/";
const examples = await loadExamples();
const row = (r: Replacement) =>
  `| ${examples[r.id] ? `[${r.need}](${SITE}replace/${r.id}/)` : r.need} | ${(r.shown ?? r.packages.filter((p) => !p.startsWith("@types/") && !p.includes("*")).slice(0, 3)).map((p) => `\`${p}\``).join(", ")} | ${
    r.bun === "built in"
      ? "[built in]"
      : `[${r.bun
          .split(", ")
          .map((b) => `\`${b}\``)
          .join(", ")}]`
  }(https://bun.com/docs/${r.docs}) | ${short(r.since)} | ${r.note ?? ""} |`;
const HEAD =
  "| You need to | You install | Bun has | Since | Good to know |\n| --- | --- | --- | --- | --- |";

function readme(
  sections: Section[],
  replacements: Replacement[],
  status: Status,
  template: string,
): string {
  const entries = sections.flatMap((s) => s.entries);
  const tested = entries.filter(
    (e) => status.entries[keyOf(e)]?.test === "ok",
  ).length;
  const top = replacements.filter((r) => r.top);
  const rest = replacements.filter((r) => !r.top);
  const parts: Record<string, string> = {
    COUNTS: `${entries.length} projects · ${tested} packages tested on Bun ${status.bun} · last check ${status.checked}`,
    TABLE: `${HEAD}\n${top.map(row).join("\n")}\n\n<details>\n<summary><b>${rest.length} more</b>: ${rest.map((r) => r.need).join(", ")}</summary>\n\n${HEAD}\n${rest.map(row).join("\n")}\n\n</details>`,
    CONTENTS: sections
      .map((s) => `[${s.title}](#${slug(s.title)})`)
      .join(" · "),
    SECTIONS: sections.map((s) => section(s, status)).join("\n"),
  };
  return template.replace(/\{\{(\w+)\}\}/g, (_, name: string) => {
    const part = parts[name];
    if (part === undefined)
      throw new Error(
        `docs/readme.template.md asks for {{${name}}}, which does not exist`,
      );
    return part;
  });
}

function statusPage(sections: Section[], status: Status): string {
  const mark = (e: Entry) =>
    ({
      ok: "✅ runs",
      fail: "❌ does not run",
      install: "❌ does not install",
      none: "not a package",
    })[status.entries[keyOf(e)]?.test ?? "none"];
  const body = sections
    .filter((s) => s.entries.some((e) => e.repo))
    .map(
      (s) =>
        `## ${s.title}\n\n| Project | On Bun ${status.bun} | Version | Last commit |\n| --- | --- | --- | --- |\n${s.entries
          .filter((e) => e.repo)
          .map((e) => {
            const r = status.entries[keyOf(e)];
            return `| [${e.name}](${linkOf(e)})${e.ours ? " ◆" : ""} | ${mark(e)} | ${r?.version ?? ""} | ${r?.gone ? "gone" : r?.archived ? "archived" : (r?.pushed ?? "")} |`;
          })
          .join("\n")}\n`,
    )
    .join("\n");
  return `# Status\n\nWritten by the weekly check on ${status.checked}. Do not edit: run \`bun run build\`.\n\n"Runs" means: the package was installed in an empty container, without network after that, and its test in [\`probes/\`](probes) passed on Bun ${status.bun}. Packages without a file there are only imported. It does not mean that every feature works.\n\n${body}`;
}

function llms(
  sections: Section[],
  replacements: Replacement[],
  status: Status,
): string {
  return `# Awesome Bun\n\n> Tools and libraries for the Bun JavaScript runtime, each package tested on Bun ${status.bun} (${status.checked}). Before you add a dependency, check the first list: Bun may have it built in.\n\n## Built into Bun: do not install these\n\n${replacements
    .map(
      (r) =>
        `- ${r.need}: use ${r.bun
          .split(", ")
          .map((b) => (b === "built in" ? b : `\`${b}\``))
          .join(
            " or ",
          )} (Bun ${r.since}+) instead of ${(r.shown ?? r.packages).join(", ")}. [Docs](https://bun.com/docs/${r.docs}).${r.note ? ` ${r.note}` : ""}`,
    )
    .join(
      "\n",
    )}\n\n${sections.map((s) => `## ${s.title}\n\n${s.entries.map((e) => `- [${e.name}](${linkOf(e)}): ${e.what}${e.when ? ` Pick it when ${e.when}.` : ""}${e.note ? ` ${e.note}` : ""}${e.npm ? ` \`bun add ${e.npm}${e.version ? `@${e.version}` : ""}\`` : ""}${e.ours ? " (made by the maintainers of this list)" : ""}`).join("\n")}`).join("\n\n")}\n`;
}

if (import.meta.main) {
  const [sections, replacements, status, template] = await Promise.all([
    loadSections(),
    loadReplacements(),
    loadStatus(),
    Bun.file(join(ROOT, "docs/readme.template.md")).text(),
  ]);
  const wrong = problems(sections, replacements);
  if (wrong.length) {
    console.error(wrong.join("\n"));
    process.exit(1);
  }
  const pages = {
    "README.md": readme(sections, replacements, status, template),
    "STATUS.md": statusPage(sections, status),
    "llms.txt": llms(sections, replacements, status),
  };
  const check = process.argv.includes("--check");
  const old: string[] = [];
  for (const [name, text] of Object.entries(pages)) {
    const file = Bun.file(join(ROOT, name));
    if ((await file.exists()) && (await file.text()) === text) continue;
    old.push(name);
    if (!check) await Bun.write(file, text);
  }
  if (check && old.length) {
    console.error(`${old.join(", ")} do not match data/. Run: bun run build`);
    process.exit(1);
  }
  console.log(
    check
      ? "pages match data/"
      : `wrote ${old.join(", ") || "nothing, all up to date"}`,
  );
}
