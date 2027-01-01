// Builds the website into dist/ from data/ and site/. Every link is relative, so it works in a subfolder.
import { cp, rm } from "node:fs/promises";
import { join } from "node:path";
import {
  type Entry,
  type Example,
  keyOf,
  linkOf,
  loadExamples,
  loadReplacements,
  loadSections,
  loadStatus,
  type Replacement,
  type Section,
  type Status,
} from "../src/data.ts";

const ROOT = join(import.meta.dir, "..");
const URL_ = "https://developerz-ai.github.io/awesome-bun/";
const TITLE =
  "Awesome Bun: what Bun already replaces, and tested packages for the rest";
const ABOUT =
  "Paste your package.json and see which npm packages Bun has built in. Then find libraries that are tested on the newest Bun every week.";

/** Plain text to HTML: everything is escaped, and `code` becomes code. */
export const html = (text: string) =>
  Bun.escapeHTML(text).replace(/`([^`]+)`/g, "<code>$1</code>");
const code = (text: string) => `<code>${Bun.escapeHTML(text)}</code>`;

function card(e: Entry, status: Status): string {
  const ok = status.entries[keyOf(e)]?.test === "ok";
  return `<article class="entry${e.pick ? " pick" : ""}"><h3><a href="${Bun.escapeHTML(linkOf(e))}">${html(e.name)}</a>${ok ? `<span class="ok">runs on Bun ${Bun.escapeHTML(status.bun)}</span>` : ""}</h3><p>${html(e.what)}</p>${e.when ? `<p><strong>Pick it when</strong> ${html(e.when)}.</p>` : ""}${e.note ? `<p>${html(e.note)}</p>` : ""}<small>${[e.npm ? code(`bun add ${e.npm}${e.version ? `@${e.version}` : ""}`) : "", e.ours ? "made by us" : ""].filter(Boolean).join(" · ")}</small></article>`;
}

/** The start of every page. `up` is the way back to the root of the site. */
function head(
  title: string,
  about: string,
  path: string,
  up: string,
  data: object,
): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${Bun.escapeHTML(title)}</title>
<meta name="description" content="${Bun.escapeHTML(about)}">
<link rel="canonical" href="${URL_}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${Bun.escapeHTML(title)}">
<meta property="og:description" content="${Bun.escapeHTML(about)}">
<meta property="og:url" content="${URL_}${path}">
<meta property="og:image" content="${URL_}social.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#15100d">
<link rel="icon" href="${up}logo.png">
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${json(data)}</script>`;
}

/** Safe inside a script element. */
const json = (value: unknown) =>
  JSON.stringify(value).replaceAll("<", "\\u003c");

export function page(
  sections: Section[],
  replacements: Replacement[],
  status: Status,
  examples: Record<string, Example> = {},
): string {
  const entries = sections.flatMap((s) => s.entries);
  const tested = entries.filter(
    (e) => status.entries[keyOf(e)]?.test === "ok",
  ).length;
  const about = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Awesome Bun",
    url: URL_,
    description: ABOUT,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    dateModified: status.checked,
    publisher: {
      "@type": "Organization",
      name: "developerz.ai",
      url: "https://developerz.ai",
    },
  };
  return `${head(TITLE, ABOUT, "", "./", about)}
<script type="module" src="./app.js"></script>
</head>
<body>
<header class="hero"><div class="top">
<div>
<h1>Awesome Bun</h1>
<p>See which npm packages Bun already replaces in your project, and find tested ones for the rest.</p>
<div class="actions"><a class="button primary" href="#check">Check my package.json</a><a class="button" href="https://github.com/developerz-ai/awesome-bun">GitHub</a></div>
<p class="numbers">${entries.length} projects · ${tested} packages run on Bun ${Bun.escapeHTML(status.bun)} · last check ${Bun.escapeHTML(status.checked)} · kept by <a href="#who">developerz.ai</a></p>
</div>
<picture><source media="(prefers-reduced-motion: reduce)" srcset="./logo.png"><img src="./bun.webp" width="384" height="384" alt="A steamed bun turning on a bamboo steamer"></picture>
</div></header>
<main>
<h2 id="check">What can you uninstall?</h2>
<p class="lead">Paste your <code>package.json</code>. It stays in your browser. In a terminal: <code>bunx github:developerz-ai/awesome-bun</code></p>
<div id="drop"><textarea id="manifest" aria-label="Your package.json" spellcheck="false" placeholder='{ "dependencies": { … } }'></textarea></div>
<div class="actions"><button id="example" type="button">Try an example</button><button id="open" type="button">Open files</button><input id="files" type="file" accept=".json,application/json" multiple hidden></div>
<div id="result" aria-live="polite"></div>
<h2 id="built-in">Bun already does that</h2>
<p class="lead">Look here before you install something.</p>
<div class="scroll"><table><thead><tr><th>You need to</th><th>You install</th><th>Bun has</th><th>Since</th><th>Good to know</th></tr></thead><tbody>
${replacements.map((r) => `<tr><td>${examples[r.id] ? `<a href="./replace/${r.id}/">${html(r.need)}</a>` : html(r.need)}</td><td>${(r.shown ?? r.packages.filter((p) => !p.startsWith("@types/") && !p.includes("*")).slice(0, 3)).map(code).join(" ")}</td><td><a href="https://bun.com/docs/${Bun.escapeHTML(r.docs)}">${r.bun === "built in" ? "built in" : r.bun.split(", ").map(code).join(" ")}</a></td><td>${Bun.escapeHTML(r.since.replace(/\.0$/, ""))}</td><td>${html(r.note ?? "")}</td></tr>`).join("\n")}
</tbody></table></div>
<h2 id="list">Tested packages for the rest</h2>
<p class="lead">A brighter border marks what we would pick. Stars do not count here, the test does.</p>
<div class="find"><input id="search" type="search" aria-label="Search the list" placeholder="Search: auth, queue, terminal, sqlite …"></div>
<nav class="sections" aria-label="Sections">${sections.map((s) => `<a href="#${s.id}">${html(s.title)}</a>`).join("")}</nav>
<p id="nothing" hidden>Nothing found. Something missing? <a href="https://github.com/developerz-ai/awesome-bun/issues/new/choose">Suggest it</a>.</p>
${sections.map((s) => `<section data-section="${Bun.escapeHTML(s.title)}"><h2 id="${s.id}">${html(s.title)}</h2><div class="entries">${s.entries.map((e) => card(e, status)).join("")}</div></section>`).join("\n")}
</main>
<footer>
<h2 id="who">Who keeps this</h2>
<p>Lists like this die when their people run out of time. This one is kept by <a href="https://developerz.ai">developerz.ai</a>: AI engineers that plan, write, review and ship code. Every week they run every package on the newest Bun, and they answer every pull request. A person decides what gets in. Want this for your own repository? <a href="https://developerz.ai">Take a look</a>.</p>
<p>We also make <a href="https://github.com/developerz-ai/ultimate">Ultimate</a>, Rails' philosophy for TypeScript: jobs, realtime, auth, mail, storage and admin in the box, on Bun.</p>
<p>Something missing or wrong? <a href="https://github.com/developerz-ai/awesome-bun/blob/main/CONTRIBUTING.md">Tell us</a>. The bun is made with <a href="https://github.com/developerz-ai/ts23d">ts23d</a>, this page with Bun and nothing else. Not affiliated with the Bun team.</p>
</footer>
<script type="application/json" id="data">${json(replacements)}</script>
</body>
</html>
`;
}

/** One page for one replacement: what people search for, answered with code. */
export function guide(
  r: Replacement,
  x: Example,
  others: [string, Example][],
): string {
  const names = r.packages
    .filter((p) => !p.startsWith("@types/") && !p.includes("*"))
    .slice(0, 4);
  const about = `${x.title}: the code before and after, what to check first, and when to keep ${names.slice(0, 2).join(" or ")}. Built in since Bun ${r.since.replace(/\.0$/, "")}.`;
  const data = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: x.title,
    description: about,
    url: `${URL_}replace/${r.id}/`,
    about: ["Bun", ...names],
    publisher: {
      "@type": "Organization",
      name: "developerz.ai",
      url: "https://developerz.ai",
    },
  };
  return `${head(`${x.title}: before and after`, about, `replace/${r.id}/`, "../../", data)}
</head>
<body>
<main class="guide">
<p><a href="../../">Awesome Bun</a></p>
<h1>${html(x.title)}</h1>
<p class="lead">Built into Bun since ${Bun.escapeHTML(r.since.replace(/\.0$/, ""))}. ${html(r.note ?? "")}</p>
<h2>Before</h2>
<pre><code>${Bun.escapeHTML(x.before)}</code></pre>
<h2>After</h2>
<pre><code>${Bun.escapeHTML(x.after)}</code></pre>
<h2>What to know</h2>
<ol>${x.steps.map((s) => `<li>${html(s)}</li>`).join("")}</ol>
${names.length ? `<h2>Then remove the package</h2>\n<pre><code>bun remove ${Bun.escapeHTML(names[0] ?? "")}</code></pre>` : ""}
<p><a href="https://bun.com/docs/${Bun.escapeHTML(r.docs)}">Read Bun's documentation</a></p>
<div class="actions"><a class="button primary" href="../../#check">Check my whole package.json</a></div>
<h2>More that Bun replaces</h2>
<ul class="more">${others
    .filter(([id]) => id !== r.id)
    .map(([id, o]) => `<li><a href="../${id}/">${html(o.title)}</a></li>`)
    .join("")}</ul>
</main>
<footer><p>Something wrong here? <a href="https://github.com/developerz-ai/awesome-bun/issues/new/choose">Tell us</a>. Kept by <a href="https://developerz.ai">developerz.ai</a>. Not affiliated with the Bun team.</p></footer>
</body>
</html>
`;
}

if (import.meta.main) {
  const out = join(ROOT, "dist");
  await rm(out, { recursive: true, force: true });
  const built = await Bun.build({
    entrypoints: [join(ROOT, "site/app.ts"), join(ROOT, "site/style.css")],
    outdir: out,
    target: "browser",
    minify: true,
    external: ["*.jpg"],
  });
  if (!built.success)
    throw new AggregateError(built.logs, "the site does not build");
  const [sections, replacements, status, examples] = await Promise.all([
    loadSections(),
    loadReplacements(),
    loadStatus(),
    loadExamples(),
  ]);
  await Bun.write(
    join(out, "index.html"),
    page(sections, replacements, status, examples),
  );
  const all = Object.entries(examples);
  await Promise.all(
    replacements.map(async (r) => {
      const example = examples[r.id];
      if (example)
        await Bun.write(
          join(out, "replace", r.id, "index.html"),
          guide(r, example, all),
        );
    }),
  );
  const addresses = ["", ...all.map(([id]) => `replace/${id}/`)];
  const urls = addresses
    .map((a) => `<url><loc>${URL_}${a}</loc></url>`)
    .join("\n");
  await Bun.write(
    join(out, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  await Promise.all(
    ["logo.png", "social.jpg", "hero.jpg", "bun.webp"].map((f) =>
      cp(join(ROOT, "assets", f), join(out, f)),
    ),
  );
  await cp(join(ROOT, "llms.txt"), join(out, "llms.txt"));
  console.log(
    `built dist/ with ${sections.flatMap((s) => s.entries).length} projects`,
  );
}
