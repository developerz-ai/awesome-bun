import { describe, expect, test } from "bun:test";
import {
  type Entry,
  loadReplacements,
  loadSections,
  problems,
  type Section,
} from "../src/data.ts";
import { attention, merge } from "../scripts/record.ts";
import { probeFile } from "../scripts/probe.ts";

const sections = await loadSections();
const replacements = await loadReplacements();
const one = (entry: Partial<Entry>, id = "auth"): Section[] => [
  {
    id,
    title: "Auth",
    entries: [
      {
        name: "First",
        repo: "a/first",
        what: "Does it.",
        when: "you need it",
        pick: true,
      },
      { name: "Second", repo: "a/second", what: "Does it too.", ...entry },
    ],
  },
];

describe("the list", () => {
  test("follows its own rules", () =>
    expect(problems(sections, replacements)).toEqual([]));

  test("every probe belongs to an entry", async () => {
    const files = await Array.fromAsync(
      new Bun.Glob("*.mjs").scan(`${import.meta.dir}/../probes`),
    );
    const expected = new Set(
      sections
        .flatMap((s) => s.entries)
        .flatMap((e) => (e.npm ? [probeFile(e.npm)] : [])),
    );
    expect(files.filter((f) => !expected.has(f))).toEqual([]);
  });

  test.each([
    ["praise", { what: "The best way to do it." }, "not how great it is"],
    ["no full stop", { what: "Does it" }, "full stop"],
    ["a typo in a key", { wat: "x" } as Partial<Entry>, 'unknown key "wat"'],
    ["our project without a mark", { repo: "developerz-ai/x" }, "ours: true"],
    ["the same project twice", { repo: "a/first" }, "already listed"],
    [
      "a link instead of owner/name",
      { repo: "https://github.com/a/b" },
      "owner/name",
    ],
  ])("refuses %s", (_, entry, message) =>
    expect(problems(one(entry), []).join("\n")).toContain(message),
  );

  test("refuses our own project in first place", () => {
    const [s] = one({}) as [Section];
    expect(
      problems(
        [
          {
            ...s,
            entries: [
              {
                name: "Ours",
                repo: "developerz-ai/x",
                ours: true,
                pick: true,
                what: "Is ours.",
                when: "you like it",
              },
            ],
          },
        ],
        [],
      ).join(),
    ).toContain("cannot be first");
  });
});

describe("the weekly record", () => {
  const old = {
    bun: "1.5.0",
    checked: "2027-01-01",
    entries: { a: { test: "fail" as const, fails: 1, pushed: "2026-12-01" } },
  };

  test("counts failures in a row, and forgets them after a pass", () => {
    const failed = merge(
      old,
      ["a"],
      [
        {
          bun: "1.5.1",
          entries: { a: { test: "fail", version: "1.0.0", error: "no" } },
        },
      ],
      undefined,
      "2027-01-08",
    );
    expect(failed.entries.a).toMatchObject({
      test: "fail",
      fails: 2,
      pushed: "2026-12-01",
    });
    expect(attention(failed, "2027-01-08")).toEqual([
      "- [ ] `a`: failed 2 checks in a row on Bun 1.5.1",
    ]);
    const passed = merge(
      failed,
      ["a"],
      [{ bun: "1.5.1", entries: { a: { test: "ok", version: "1.0.1" } } }],
      undefined,
      "2027-01-15",
    );
    expect(passed.entries.a?.fails).toBeUndefined();
  });

  test("keeps the last result when a shard is missing", () =>
    expect(merge(old, ["a"], [], undefined, "2027-01-08").entries.a).toEqual(
      old.entries.a,
    ));

  test("takes nothing it does not know from a job that ran strangers' code", () => {
    const evil = {
      bun: "$(rm -rf /)",
      entries: {
        a: { test: "great", version: "1.0.0](http://x)", pushed: "x" },
        b: { test: "ok" },
      },
    };
    const next = merge(
      old,
      ["a"],
      [evil, null, "x"],
      { entries: { a: { pushed: "<script>", archived: "yes" } } },
      "2027-01-08",
    );
    expect(next).toEqual({
      bun: "1.5.0",
      checked: "2027-01-08",
      entries: {
        a: {
          test: "fail",
          fails: 1,
          pushed: "2026-12-01",
          archived: undefined,
          gone: undefined,
        },
      },
    });
  });

  test("names projects that stopped", () => {
    const status = {
      bun: "1.5.0",
      checked: "",
      entries: {
        quiet: { pushed: "2025-06-01" },
        gone: { gone: true },
        shut: { archived: true, pushed: "2027-01-01" },
        fine: { pushed: "2026-12-01", fails: 1 },
      },
    };
    expect(attention(status, "2027-01-08")).toHaveLength(3);
  });
});
