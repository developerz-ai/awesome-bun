import { describe, expect, test } from "bun:test";
import { guide, html, page } from "../scripts/site.ts";
import {
  loadExamples,
  loadReplacements,
  loadSections,
  loadStatus,
} from "../src/data.ts";

const sections = await loadSections();
const replacements = await loadReplacements();
const text = page(sections, replacements, await loadStatus());

describe("the page", () => {
  test("has every project and every built-in", () => {
    expect(text.match(/<article /g)).toHaveLength(
      sections.flatMap((s) => s.entries).length,
    );
    expect(text.match(/<tr><td>/g)).toHaveLength(replacements.length);
  });

  test("works in a subfolder: no link or file starts at the root of the site", () =>
    expect(text).not.toMatch(/(?:href|src|srcset)="\/(?!\/)/));

  test("every link inside the page has a target", () => {
    const ids = new Set([...text.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
    expect(
      [...text.matchAll(/href="#([^"]+)"/g)]
        .map((m) => m[1])
        .filter((id) => !ids.has(id)),
    ).toEqual([]);
  });

  test("escapes what comes from data", () => {
    expect(html("<img onerror=x> `a<b`")).toBe(
      "&lt;img onerror=x&gt; <code>a&lt;b</code>",
    );
    const evil = page(
      [
        {
          id: "x",
          title: "X",
          entries: [{ name: "</script><script>", repo: "a/b", what: '"><b>' }],
        },
      ],
      [
        {
          id: "a",
          need: "</script>",
          packages: [],
          bun: "x",
          since: "1.0.0",
          docs: "x",
          effort: "drop",
        },
      ],
      { bun: "1.5.0", checked: "", entries: {} },
    );
    // Ours are three: structured data, app.js and the list of built-ins.
    expect(evil.match(/<\/script>/g)).toHaveLength(3);
  });
});

describe("the guides", async () => {
  const examples = await loadExamples();
  const all = Object.entries(examples);

  test("every example belongs to a replacement", () =>
    expect(
      all
        .map(([id]) => id)
        .filter((id) => !replacements.some((r) => r.id === id)),
    ).toEqual([]));

  test.each(all.filter(([, x]) => x.lang === "ts"))(
    "%s: both programs are valid TypeScript",
    (_, x) => {
      for (const code of [x.before, x.after])
        expect(
          new Bun.Transpiler({ loader: "ts" }).transformSync(code),
        ).not.toBe("");
    },
  );

  test.each(all)("%s: short title, links that work in a subfolder", (id, x) => {
    const r = replacements.find((each) => each.id === id);
    if (!r) throw new Error(id);
    const text = guide(r, x, all);
    expect(/<title>(.*?)<\/title>/.exec(text)?.[1]?.length).toBeLessThanOrEqual(
      65,
    );
    expect(
      /name="description" content="(.*?)"/.exec(text)?.[1]?.length,
    ).toBeLessThanOrEqual(200);
    expect(text).not.toMatch(/(?:href|src)="\/(?!\/)/);
  });
});
