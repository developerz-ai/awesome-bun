// The proof behind the table "Bun already does that": one test for each row of data/replaces.yml.
import { Database } from "bun:sqlite";
import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadReplacements } from "../src/data.ts";

let dir = "";
beforeAll(async () => {
  dir = await mkdtemp(join(tmpdir(), "builtins-"));
  const files: Record<string, string> = {
    "package.json": JSON.stringify({
      name: "app",
      type: "module",
      version: "1.0.0",
      scripts: { one: "echo first", two: "echo second" },
    }),
    "tsconfig.json": JSON.stringify({
      compilerOptions: { strict: true, noEmit: true },
    }),
    ".env": "FROM_DOTENV=yes\n",
    "app.ts":
      "const text: string = process.env.FROM_DOTENV ?? 'no';\nconsole.log(text);\n",
    "ugly.ts": "export const  a   =   1\n",
    // Not lint.ts: `bun lint` would run that file instead of the linter.
    "loop.ts":
      "export function f() {\n  for (let i = 0; i < 9; i--) console.log(i);\n}\n",
    "types.ts": "export const n: number = 'text';\n",
    "math.test.ts":
      "import { expect, test } from 'vitest';\ntest('adds', () => expect(1 + 1).toBe(2));\n",
    "lib.ts": "export const double = (n: number): number => n * 2;\n",
  };
  await Promise.all(
    Object.entries(files).map(([name, text]) =>
      Bun.write(join(dir, name), text),
    ),
  );
});
afterAll(() => rm(dir, { recursive: true }));

async function bun(...args: string[]) {
  const child = Bun.spawn([process.execPath, ...args], {
    cwd: dir,
    stdout: "pipe",
    stderr: "pipe",
    env: { PATH: process.env.PATH, HOME: dir, NO_COLOR: "1" },
  });
  const [out, err] = await Promise.all([
    child.stdout.text(),
    child.stderr.text(),
  ]);
  return { code: await child.exited, text: out + err };
}

const proofs: Record<string, () => unknown> = {
  lint: async () =>
    expect((await bun("lint", "loop.ts")).text).toContain("for-direction"),
  fmt: async () => {
    await bun("fmt", "ugly.ts");
    expect(await Bun.file(join(dir, "ugly.ts")).text()).toBe(
      "export const a = 1;\n",
    );
  },
  biome: async () => {
    await proofs.lint?.();
    await proofs.fmt?.();
  },
  check: async () =>
    expect((await bun("check", "types.ts")).text).toContain("TS2322"),
  test: async () =>
    expect(await bun("test", "math.test.ts")).toMatchObject({
      code: 0,
      text: expect.stringContaining("1 pass"),
    }),
  run: async () => expect((await bun("app.ts")).code).toBe(0),
  dotenv: async () => expect((await bun("app.ts")).text).toBe("yes\n"),
  compile: async () => {
    expect((await bun("compile", "./app.ts", "./app")).code).toBe(0);
    // A compiled program does not read .env, so it prints the fallback.
    expect(await Bun.$`./app`.cwd(dir).text()).toBe("no\n");
  },
  postgres: () =>
    expect(new Bun.SQL("postgres://u:p@localhost/x").options.adapter).toBe(
      "postgres",
    ),
  mysql: () =>
    expect(new Bun.SQL("mysql://u:p@localhost/x").options.adapter).toBe(
      "mysql",
    ),
  sqlite: () =>
    expect(new Database(":memory:").query("select 7 as n").get()).toEqual({
      n: 7,
    }),
  redis: () =>
    expect(new Bun.RedisClient("redis://localhost:1").connected).toBe(false),
  s3: () =>
    expect(
      new Bun.S3Client({
        accessKeyId: "a",
        secretAccessKey: "b",
        bucket: "c",
      }).presign("file.txt"),
    ).toContain("X-Amz-Signature"),
  password: async () =>
    expect(
      await Bun.password.verify(
        "secret",
        await Bun.password.hash("secret", { algorithm: "bcrypt", cost: 4 }),
      ),
    ).toBe(true),
  shell: async () =>
    expect(await Bun.$`echo hi | tr a-z A-Z`.text()).toBe("HI\n"),
  websocket: async () => {
    using server = Bun.serve({
      port: 0,
      fetch: (req, s) => (s.upgrade(req) ? undefined : new Response("no")),
      websocket: { message: (ws, text) => void ws.send(text) },
    });
    const socket = new WebSocket(`ws://localhost:${server.port}`);
    const echoed = new Promise((done) =>
      socket.addEventListener("message", (e) => done(e.data)),
    );
    socket.addEventListener("open", () => socket.send("hello"));
    expect(await echoed).toBe("hello");
    socket.close();
  },
  bundle: async () =>
    expect(
      (await Bun.build({ entrypoints: [join(dir, "lib.ts")] })).success,
    ).toBe(true),
  dts: async () => {
    await bun("build", "./lib.ts", "--dts", "--outdir", "dist");
    expect(await Bun.file(join(dir, "dist/lib.d.ts")).text()).toContain(
      "number",
    );
  },
  parallel: async () =>
    expect((await bun("run", "--parallel", "one", "two")).text).toMatch(
      /first[\s\S]*second|second[\s\S]*first/,
    ),
  staged: async () => {
    await Bun.$`git init -q && git add ugly.ts`.cwd(dir).quiet();
    expect((await bun("fmt", "--staged", "--check")).code).toBe(0);
  },
  patch: async () =>
    expect((await bun("patch", "--help")).text).toContain("bun patch"),
  cron: () => expect(Bun.cron.parse("0 9 * * *")).toBeInstanceOf(Date),
  image: async () => {
    const dot = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
      "base64",
    );
    expect(
      (await new Bun.Image(dot).resize(4, 4).webp().bytes()).length,
    ).toBeGreaterThan(20);
  },
  webview: () => expect(Bun.WebView).toBeFunction(),
  markdown: () => expect(Bun.markdown.html("# Hi")).toContain("<h1"),
  yaml: () => expect(Bun.YAML.parse("a: [1, 2]")).toEqual({ a: [1, 2] }),
  toml: () =>
    expect(Bun.TOML.parse(Bun.TOML.stringify({ a: 1 }))).toEqual({ a: 1 }),
  json5: () =>
    expect([
      Bun.JSON5.parse("{a: 1,}"),
      Bun.JSONC.parse('{"a": 1, /* x */}'),
    ]).toEqual([{ a: 1 }, { a: 1 }]),
  jsonl: () =>
    expect(Bun.JSONL.parse('{"a":1}\n{"a":2}\n')).toEqual([{ a: 1 }, { a: 2 }]),
  xml: () =>
    expect(Bun.XML.parse("<a><b>1</b></a>")).toEqual({ a: { b: "1" } }),
  archive: async () => {
    const zip = await new Bun.Archive(
      { "a.txt": "hello" },
      { format: "zip" },
    ).bytes();
    expect(
      await (await new Bun.Archive(zip).files()).get("a.txt")?.text(),
    ).toBe("hello");
  },
  diff: () =>
    expect(
      Bun.diff.applyPatch("a\nb\n", Bun.diff.createPatch("a\nb\n", "a\nc\n")),
    ).toBe("a\nc\n"),
  glob: async () =>
    expect(await Array.fromAsync(new Bun.Glob("lib.*").scan(dir))).toContain(
      "lib.ts",
    ),
  ansi: () =>
    expect([
      Bun.stringWidth("\u001b[31m包\u001b[0m"),
      Bun.stripANSI("\u001b[31mx\u001b[0m"),
    ]).toEqual([2, "x"]),
  pty: () => expect(Bun.Terminal).toBeFunction(),
  uuid: () => expect(Bun.randomUUIDv7()[14]).toBe("7"),
  fetch: async () => {
    using server = Bun.serve({
      port: 0,
      fetch: async (req) =>
        Response.json(
          Object.fromEntries(
            (await req.formData()) as unknown as Iterable<[string, string]>,
          ),
        ),
    });
    const body = new FormData();
    body.set("a", "1");
    expect(
      await (await fetch(server.url, { method: "POST", body })).json(),
    ).toEqual({ a: "1" });
  },
  cookies: () => expect(new Bun.CookieMap("a=1; b=2").get("b")).toBe("2"),
  csrf: () =>
    expect(Bun.CSRF.verify(Bun.CSRF.generate("key"), { secret: "key" })).toBe(
      true,
    ),
  secrets: () => expect(Bun.secrets.get).toBeFunction(),
  equals: () =>
    expect(Bun.deepEquals({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })).toBe(
      true,
    ),
  escape: () => expect(Bun.escapeHTML("<a>")).toBe("&lt;a&gt;"),
  which: () => expect(Bun.which("sh")).toEndWith("/sh"),
  urlpattern: () =>
    expect(
      new URLPattern({ pathname: "/u/:id" }).exec("http://x/u/7")?.pathname
        .groups.id,
    ).toBe("7"),
};

const ids = (await loadReplacements()).map((r) => r.id);
test("every row has a proof, and every proof a row", () =>
  expect(Object.keys(proofs).toSorted()).toEqual(ids.toSorted()));
test.each(ids)("%s", async (id) => void (await proofs[id]?.()));
