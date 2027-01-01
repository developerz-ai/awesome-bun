# Standards

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

| Rule | Check |
| --- | --- |
| Use Bun formatting, linting and strict types; check browser types separately. | `bin/check` format, lint, types and browser steps. |
| Change YAML or the template, not generated pages. | `bin/check` runs `bun scripts/build.ts --check` and builds the static site. |
| Keep picks first and the rest alphabetical, describe entries without praise, disclose our projects, and keep probe files mapped to entries. | `test/list.test.ts` exercises catalog validation and probe mapping. |
| Give every built-in row runnable proof and verify its stated release. | `test/builtins.test.ts` for row proof; historical release check in review. |
| Keep the CLI read-only and the scanner shared and pure. | CLI and workspace behavior in `test/cli.test.ts`; no writes or network by review. |
| Escape site content and keep links relative to the deployed subfolder. | `test/site.test.ts`. |
| Keep probes in Docker, results validated, and writes isolated from package execution. | `.github/workflows/ci.yml`, `.github/workflows/weekly.yml`, and merge tests in `test/list.test.ts`. |
| Review new entries and picks for demonstrated claims and editorial signoff; accept no runtime dependency. | `CONTRIBUTING.md` and `.dz/maintainer/reviewer.md`. |

Latest local verification, 2027-01-01T19:18:41Z during PR #3 review fixes: `bin/check` exited 0 with all seven stages passing. `bun test test/cli.test.ts` passed 13 tests, including launcher arguments and caller-relative folders. The [scorecard](../../.dz/onboarding/scorecard.md#gate_proved-ok) records the output and distinguishes it from the original unproven onboarding result. Setup, browser previews, Docker package probes and publishing were not rerun in this review round.
