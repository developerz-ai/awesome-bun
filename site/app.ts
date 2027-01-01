import type { Effort, Replacement } from "../src/data.ts";
import { type Manifest, type Report, scan } from "../src/scan.ts";

const LABEL: Record<Effort, string> = {
  drop: "Just uninstall",
  swap: "Change a little code",
  maybe: "Maybe, read the note",
};
const PAGE = "https://developerz-ai.github.io/awesome-bun/";
const EXAMPLE = {
  dependencies: {
    dotenv: "^17",
    express: "^5",
    ioredis: "^5",
    pg: "^8",
    react: "^19",
    uuid: "^13",
  },
  devDependencies: {
    eslint: "^10",
    prettier: "^3",
    tsx: "^4",
    typescript: "^7",
    vitest: "^4",
  },
};

function need<T extends Element>(selector: string, kind: new () => T): T {
  const found = document.querySelector(selector);
  if (!(found instanceof kind)) throw new Error(`the page has no ${selector}`);
  return found;
}

const replacements = JSON.parse(
  need("#data", HTMLScriptElement).text,
) as Replacement[];
const input = need("#manifest", HTMLTextAreaElement);
const result = need("#result", HTMLDivElement);
const search = need("#search", HTMLInputElement);

function element(tag: string, text = "", className = ""): HTMLElement {
  const e = document.createElement(tag);
  e.textContent = text;
  if (className) e.className = className;
  return e;
}

const summary = (r: Report) =>
  r.removable
    ? `Bun can replace ${r.removable} of my ${r.total} npm packages.`
    : "";

function show(report: Report): void {
  const score = report.removable
    ? `Bun can replace ${report.removable} of your ${report.total} packages.`
    : report.maybe
      ? `${report.maybe} of your ${report.total} packages may be replaceable.`
      : `Nothing to remove: none of your ${report.total} packages is built into Bun.`;
  result.replaceChildren(element("p", score, "score"));
  for (const effort of ["drop", "swap", "maybe"] as const) {
    const found = report.findings.filter((f) => f.effort === effort);
    if (found.length) result.append(element("p", LABEL[effort], "group"));
    for (const f of found) {
      const row = element("div", "", "finding");
      const link = element("a", f.bun) as HTMLAnchorElement;
      link.href = f.docs;
      const right = element("div");
      right.append(
        link,
        element("small", ` since Bun ${f.since.replace(/\.0$/, "")}`),
      );
      if (f.note)
        right.append(
          element("br"),
          element("small", f.note.replaceAll("`", "")),
        );
      row.append(element("div", f.packages.join(", ")), right);
      result.append(row);
    }
  }
  if (!report.removable) return;
  const copy = element("button", "Copy my result") as HTMLButtonElement;
  copy.type = "button";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(
        `${summary(report)} Check yours: ${PAGE}`,
      );
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Your browser did not allow copying";
    }
  });
  const actions = element("div", "", "actions");
  actions.append(copy);
  result.append(actions);
}

function check(texts: string[]): void {
  if (texts.every((t) => !t.trim())) {
    result.replaceChildren();
    return;
  }
  try {
    const project = texts.map((t) => JSON.parse(t) as Manifest);
    if (
      project.some(
        (p) => typeof p !== "object" || p === null || Array.isArray(p),
      )
    )
      throw new Error("not an object");
    show(scan(project, replacements));
  } catch {
    result.replaceChildren(
      element(
        "p",
        "This is not a complete package.json yet. Paste the whole file, from { to }.",
      ),
    );
  }
}

input.addEventListener("input", () => check([input.value]));
need("#example", HTMLButtonElement).addEventListener("click", () => {
  input.value = JSON.stringify(EXAMPLE, null, 2);
  check([input.value]);
});

async function read(files: FileList | null | undefined): Promise<void> {
  const texts = await Promise.all([...(files ?? [])].map((f) => f.text()));
  if (texts.length === 0) return;
  input.value = texts.length === 1 ? (texts[0] ?? "") : "";
  input.placeholder = texts.length === 1 ? "" : `${texts.length} files read`;
  check(texts);
}
const files = need("#files", HTMLInputElement);
need("#open", HTMLButtonElement).addEventListener("click", () => files.click());
files.addEventListener("change", () => void read(files.files));
const drop = need("#drop", HTMLDivElement);
for (const name of ["dragover", "dragleave", "drop"] as const) {
  drop.addEventListener(name, (event) => {
    event.preventDefault();
    drop.classList.toggle("drag", name === "dragover");
    if (name === "drop") void read(event.dataTransfer?.files);
  });
}

const sections = [
  ...document.querySelectorAll<HTMLElement>("section[data-section]"),
];
function filter(): void {
  const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const section of sections) {
    let here = 0;
    for (const entry of section.querySelectorAll<HTMLElement>(".entry")) {
      const text =
        `${section.dataset.section} ${entry.textContent}`.toLowerCase();
      entry.hidden = !words.every((w) => text.includes(w));
      if (!entry.hidden) here++;
    }
    section.hidden = here === 0;
    shown += here;
  }
  need("#nothing", HTMLParagraphElement).hidden = shown > 0;
  const url = new URL(location.href);
  if (search.value) url.searchParams.set("q", search.value);
  else url.searchParams.delete("q");
  history.replaceState(null, "", url);
}
search.addEventListener("input", filter);
search.value = new URL(location.href).searchParams.get("q") ?? "";
if (search.value) filter();
