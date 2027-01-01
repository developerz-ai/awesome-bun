import { afterAll, describe, expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadReplacements } from "../src/data.ts";
import { readProject } from "../src/project.ts";
import { scan } from "../src/scan.ts";

const replacements = await loadReplacements();
const dir = await mkdtemp(join(tmpdir(), "awesome-bun-"));
afterAll(() => rm(dir, { recursive: true }));

async function cli(...args: string[]) {
  const child = Bun.spawn(
    [process.execPath, join(import.meta.dir, "../src/cli.ts"), ...args],
    {
      cwd: dir,
      stdout: "pipe",
      stderr: "pipe",
      env: { ...process.env, NO_COLOR: "1" },
    },
  );
  const [out, err] = await Promise.all([
    child.stdout.text(),
    child.stderr.text(),
  ]);
  return { code: await child.exited, out, err };
}

describe("scan", () => {
  test("counts packages, not rows, and keeps the doubtful ones apart", () => {
    const report = scan(
      [
        {
          dependencies: { pg: "8", "@types/pg": "8", sharp: "1", react: "19" },
          devDependencies: { dotenv: "1", pg: "8" },
        },
      ],
      replacements,
    );
    expect(report).toMatchObject({ total: 5, removable: 3, maybe: 1 });
    expect(report.findings.map((f) => f.effort)).toEqual([
      "drop",
      "swap",
      "maybe",
    ]);
  });

  test("a scope pattern matches the scope only", () => {
    const names = scan(
      [
        {
          devDependencies: {
            "@typescript-eslint/parser": "8",
            "@typescript-eslint-fake/x": "1",
          },
        },
      ],
      replacements,
    ).findings.flatMap((f) => f.packages);
    expect(names).toEqual(["@typescript-eslint/parser"]);
  });

  test("an empty package.json is fine", () =>
    expect(scan([{}], replacements)).toMatchObject({
      total: 0,
      removable: 0,
      findings: [],
    }));
});

describe("a monorepo", () => {
  test("reads the workspaces, counts a package once, and leaves our own out", async () => {
    const files: Record<string, unknown> = {
      "mono/package.json": {
        name: "root",
        workspaces: ["apps/*", "packages/**", "!packages/old"],
        devDependencies: { eslint: "9" },
      },
      "mono/apps/web/package.json": {
        name: "@x/web",
        dependencies: { "@x/db": "workspace:*", eslint: "9", react: "19" },
      },
      "mono/packages/db/package.json": {
        name: "@x/db",
        dependencies: { pg: "8" },
      },
      "mono/packages/old/package.json": {
        name: "@x/old",
        dependencies: { bcrypt: "5" },
      },
      "mono/packages/db/node_modules/junk/package.json": {
        name: "junk",
        dependencies: { ws: "8" },
      },
    };
    await Promise.all(
      Object.entries(files).map(([name, value]) =>
        Bun.write(join(dir, name), JSON.stringify(value)),
      ),
    );
    const report = scan(
      await readProject(join(dir, "mono/package.json")),
      replacements,
    );
    expect(report.total).toBe(3);
    expect(report.findings.flatMap((f) => f.packages).toSorted()).toEqual([
      "eslint",
      "pg",
    ]);
  });

  test("reads pnpm-workspace.yaml", async () => {
    await Bun.write(join(dir, "pnpm/package.json"), "{}");
    await Bun.write(
      join(dir, "pnpm/pnpm-workspace.yaml"),
      "packages:\n  - libs/*\n",
    );
    await Bun.write(
      join(dir, "pnpm/libs/a/package.json"),
      JSON.stringify({ dependencies: { uuid: "1" } }),
    );
    expect(
      scan(await readProject(join(dir, "pnpm/package.json")), replacements)
        .removable,
    ).toBe(1);
  });
});

describe("the command", () => {
  test("bin/dev forwards arguments and keeps the caller's directory", async () => {
    await Bun.write(
      join(dir, "dev app/package.json"),
      JSON.stringify({ dependencies: { dotenv: "1" } }),
    );
    for (const args of [
      ["dev app", "--json"],
      ["find", "jwt"],
      ["--help"],
      ["nowhere"],
    ]) {
      const child = Bun.spawn(
        ["bash", join(import.meta.dir, "../bin/dev"), ...args],
        {
          cwd: dir,
          stdout: "pipe",
          stderr: "pipe",
          env: { ...process.env, NO_COLOR: "1" },
        },
      );
      const [out, err] = await Promise.all([
        child.stdout.text(),
        child.stderr.text(),
      ]);
      expect({ code: await child.exited, out, err }).toEqual(
        await cli(...args),
      );
      if (args.includes("--json")) {
        expect(JSON.parse(out)).toMatchObject({ total: 1, removable: 1 });
      }
    }
  });

  test("reads the package.json in the folder", async () => {
    await Bun.write(
      join(dir, "package.json"),
      JSON.stringify({
        dependencies: { dotenv: "1", ioredis: "5", react: "19" },
      }),
    );
    const { code, out } = await cli();
    expect(code).toBe(0);
    expect(out).toContain("Bun can replace 2 of your 3 packages.");
  });

  test("does not say that Bun can replace 0 packages", async () => {
    await Bun.write(
      join(dir, "maybe/package.json"),
      JSON.stringify({ dependencies: { sharp: "1", react: "19" } }),
    );
    const { out } = await cli("maybe");
    expect(out).toContain("1 needs a closer look, of 2 packages.");
    expect(out).not.toContain("can replace");
  });

  test("gives JSON", async () =>
    expect(JSON.parse((await cli("--json")).out)).toMatchObject({
      total: 3,
      removable: 2,
    }));
  test("finds a project by what it does", async () =>
    expect((await cli("find", "jwt")).out).toContain("jose"));
  test("says what is wrong without a package.json", async () =>
    expect(await cli("nowhere")).toMatchObject({
      code: 2,
      out: "",
      err: expect.stringContaining("No package.json at"),
    }));
  test("says what is wrong with broken JSON", async () => {
    await Bun.write(join(dir, "broken/package.json"), "{");
    expect(await cli("broken")).toMatchObject({
      code: 2,
      err: expect.stringContaining("Cannot read"),
    });
  });
  test("refuses a flag it does not know", async () =>
    expect((await cli("--fix")).code).toBe(2));
});
