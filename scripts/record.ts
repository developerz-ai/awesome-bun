// Merges the files in results/ into data/status.json, and writes results/attention.md: what a person must look at.
// The test results come from a job that ran strangers' code, so nothing in them is trusted: known keys and shapes only.
import { join } from "node:path";
import {
  keyOf,
  loadSections,
  loadStatus,
  type Result,
  type Status,
} from "../src/data.ts";

const ROOT = join(import.meta.dir, "..");
const VERSION = /^\d+\.\d+\.\d+[\w.+-]{0,40}$/;
const TESTS = ["ok", "fail", "install"] as const;

export function merge(
  old: Status,
  keys: string[],
  probes: unknown[],
  health: unknown,
  today: string,
): Status {
  const field = (x: unknown, k: string): unknown =>
    typeof x === "object" && x !== null && Object.hasOwn(x, k)
      ? (x as Record<string, unknown>)[k]
      : undefined;
  const bun =
    probes
      .map((p) => field(p, "bun"))
      .find((v): v is string => typeof v === "string" && VERSION.test(v)) ??
    old.bun;
  const entries: Status["entries"] = {};
  for (const key of keys) {
    const before = old.entries[key] ?? {};
    const next: Result = { ...before };
    const found = probes
      .map((p) => field(field(p, "entries"), key))
      .find((r) => r !== undefined);
    const test = TESTS.find((t) => t === field(found, "test"));
    if (test) {
      const version = field(found, "version");
      const error = field(found, "error");
      next.test = test;
      next.version =
        typeof version === "string" && VERSION.test(version)
          ? version
          : undefined;
      next.error =
        test !== "ok" && typeof error === "string"
          ? error.replace(/[^\x20-\x7e\n]/g, "").slice(0, 300)
          : undefined;
      next.fails = test === "ok" ? undefined : (before.fails ?? 0) + 1;
    }
    const seen = field(field(health, "entries"), key);
    if (seen !== undefined) {
      const pushed = field(seen, "pushed");
      next.pushed =
        typeof pushed === "string" && /^\d{4}-\d\d-\d\d$/.test(pushed)
          ? pushed
          : before.pushed;
      next.archived = field(seen, "archived") === true || undefined;
      next.gone = field(seen, "gone") === true || undefined;
    }
    entries[key] = next;
  }
  return { bun, checked: today, entries };
}

/** One line per entry that broke a rule of the list: two failed checks in a row, or no commit for a year. */
export function attention(status: Status, today: string): string[] {
  const year = new Date(Date.parse(today) - 365 * 86_400_000)
    .toISOString()
    .slice(0, 10);
  return Object.entries(status.entries).flatMap(([key, r]) => {
    const why = r.gone
      ? "the repository is gone"
      : r.archived
        ? "the repository is archived"
        : r.pushed && r.pushed < year
          ? `no commit since ${r.pushed}`
          : (r.fails ?? 0) >= 2
            ? `failed ${r.fails} checks in a row on Bun ${status.bun}`
            : "";
    return why ? [`- [ ] \`${key}\`: ${why}`] : [];
  });
}

if (import.meta.main) {
  const files = await Array.fromAsync(
    new Bun.Glob("results/**/*.json").scan({ cwd: ROOT, absolute: true }),
  );
  const read = await Promise.all(
    files.map(async (f) => ({
      health: f.endsWith("health.json"),
      data: (await Bun.file(f).json()) as unknown,
    })),
  );
  if (read.length === 0)
    throw new Error(
      "results/ is empty. Run first: bun run probe && bun run health",
    );
  const keys = (await loadSections())
    .flatMap((s) => s.entries)
    .filter((e) => e.repo)
    .map(keyOf);
  const today = new Date().toISOString().slice(0, 10);
  const status = merge(
    await loadStatus(),
    keys,
    read.filter((r) => !r.health).map((r) => r.data),
    read.find((r) => r.health)?.data,
    today,
  );
  await Bun.write(
    join(ROOT, "data/status.json"),
    `${JSON.stringify(status, null, 2)}\n`,
  );
  const lines = attention(status, today);
  await Bun.write(join(ROOT, "results/attention.md"), lines.join("\n"));
  console.log(
    `recorded ${keys.length} projects on Bun ${status.bun}; ${lines.length} need a person`,
  );
}
