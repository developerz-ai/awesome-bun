# Architecture

```text
data/<section>.yml ──┐
data/replaces.yml  ──┼─► scripts/build.ts ─► README.md · STATUS.md · llms.txt
docs/readme.template.md ─┘        ▲
                                  │
probes/ ─► scripts/probe.ts ─┐    │
           (Docker, no net)  ├─► scripts/record.ts ─► data/status.json
GitHub ─► scripts/health.ts ─┘

data/ + src/ ─► npm ─► bunx awesome-bun
data/ + site/ ─► scripts/site.ts ─► dist/ ─► GitHub Pages
```

| Part | Knows | Does not know |
| --- | --- | --- |
| `src/data.ts` | the shape of an entry, and every rule a machine can check | Docker, GitHub, Markdown |
| `src/scan.ts` | which packages Bun replaces; also runs in the browser | files, and how it is printed |
| `src/project.ts` | how to read a monorepo from disk | what is replaced |
| `src/cli.ts` | arguments, colors, exit codes | the rules |
| `scripts/probe.ts` | how to run a hostile package | what the result means for the list |
| `scripts/record.ts` | how results change the status, and when a person must look | how the results were made |
| `scripts/build.ts` | Markdown | how to get data |

## One test of a package

1. An empty container installs the package: no capabilities, memory and process limits, no install scripts.
2. A second container runs `probes/<package>.mjs`, or imports the package. No network.
3. Exit code 0 is `ok`. The volume is deleted.

## Trust

The `probe` job runs strangers' code, so it has no secrets and cannot write. The `record` job can write, so it never runs a listed package and takes only known keys and shapes from the results. `merge()` in `scripts/record.ts` is that border; `test/list.test.ts` attacks it.

## Exit codes of the command

| Code | Means |
| --- | --- |
| 0 | done, also when there is nothing to remove |
| 1 | `find` found nothing |
| 2 | wrong arguments, or `package.json` cannot be read |
