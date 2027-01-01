// Installs each package in its own container and runs its test on Bun. Packages are strangers' code: they run
// without network, without capabilities, without install scripts (unless the entry says so), and see no file of ours.
//   bun run probe [--bun 1.5.0] [--shard 1/4] [--jobs 6] [--out results/probe.json] [name …]
import { join } from "node:path";
import { parseArgs } from "node:util";
import { type Entry, keyOf, loadSections, type Result } from "../src/data.ts";
import { run } from "./run.ts";

const PROBES = join(import.meta.dir, "..", "probes");
export const probeFile = (npm: string) =>
  `${npm.replace("@", "").replace("/", "__")}.mjs`;

async function probe(e: Entry, image: string): Promise<Result> {
  const npm = e.npm as string;
  const volume = `awesome-bun-${Bun.randomUUIDv7()}`;
  const box = [
    "docker",
    "run",
    "--rm",
    "--cap-drop=ALL",
    "--security-opt=no-new-privileges",
    "--memory=2g",
    "--pids-limit=512",
    "-v",
    `${volume}:/w`,
    "-w",
    "/w",
  ];
  const custom = Bun.file(join(PROBES, probeFile(npm)));
  const code = (await custom.exists())
    ? await custom.text()
    : `const m = await import(${JSON.stringify(npm)});\nif (Object.keys(m).length === 0) throw new Error("the package exports nothing");\nprocess.exit(0);\n`;
  const packages = [e.version ? `${npm}@${e.version}` : npm, ...(e.add ?? [])];
  const setup = `echo '{"name":"probe","type":"module"}' > package.json && printf '%s' "$PROBE" > probe.mjs && ${e.scripts ? `bun add --trust ${packages.join(" ")}` : `bun add --ignore-scripts ${packages.join(" ")}`}`;
  try {
    let install = await run(
      [...box, "-e", `PROBE=${code}`, image, "sh", "-c", setup],
      120_000,
    );
    if (install.code !== 0)
      install = await run(
        [...box, "-e", `PROBE=${code}`, image, "sh", "-c", setup],
        120_000,
      );
    if (install.code !== 0)
      return { test: "install", error: install.text.slice(-300) };
    const found = await run(
      [
        ...box,
        "--network=none",
        image,
        "bun",
        "-p",
        `JSON.parse(await Bun.file("/w/node_modules/${npm}/package.json").text()).version`,
      ],
      20_000,
    );
    const ran = await run(
      [...box, "--network=none", image, "timeout", "45", "bun", "probe.mjs"],
      60_000,
    );
    return ran.code === 0
      ? { test: "ok", version: found.text }
      : {
          test: "fail",
          version: found.text,
          error: ran.text.slice(-300) || `exit code ${ran.code}`,
        };
  } finally {
    await run(["docker", "volume", "rm", "-f", volume], 20_000);
  }
}

if (import.meta.main) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      bun: { type: "string", default: Bun.version },
      shard: { type: "string", default: "1/1" },
      jobs: { type: "string", default: "6" },
      out: { type: "string", default: "results/probe.json" },
    },
  });
  const [shard = 1, shards = 1] = values.shard.split("/").map(Number);
  const image = `oven/bun:${values.bun}`;
  const all = (await loadSections())
    .flatMap((s) => s.entries)
    .filter((e) => e.npm);
  const unknown = positionals.filter(
    (p) => !all.some((e) => keyOf(e) === p || e.name === p),
  );
  if (unknown.length)
    throw new Error(`not in the list, or not a package: ${unknown.join(", ")}`);
  const queue = all.filter((e, i) =>
    positionals.length
      ? positionals.includes(keyOf(e)) || positionals.includes(e.name)
      : i % shards === shard - 1,
  );
  const pull = await run(["docker", "pull", "-q", image], 300_000);
  if (pull.code !== 0) throw new Error(`cannot get ${image}: ${pull.text}`);
  const entries: Record<string, Result> = {};
  await Promise.all(
    Array.from({ length: Number(values.jobs) }, async () => {
      for (let e = queue.shift(); e; e = queue.shift()) {
        const r = await probe(e, image);
        entries[keyOf(e)] = r;
        console.log(
          `${(r.test ?? "").padEnd(8)}${keyOf(e)} ${r.version ?? ""}${r.error ? `\n${r.error}\n` : ""}`,
        );
      }
    }),
  );
  const version = (
    await run(["docker", "run", "--rm", image, "bun", "--version"], 20_000)
  ).text;
  await Bun.write(
    values.out,
    JSON.stringify({ bun: version, entries }, null, 2),
  );
  const bad = Object.values(entries).filter((r) => r.test !== "ok").length;
  console.log(
    `\n${Object.keys(entries).length - bad} of ${Object.keys(entries).length} run on Bun ${version}`,
  );
  // A named package must pass; the weekly run records failures and goes on.
  if (positionals.length && bad) process.exit(1);
}
