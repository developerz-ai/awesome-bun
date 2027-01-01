# AI-first scorecard

> This card records onboarding and the latest local gate verification. Items not rechecked below remain historical onboarding observations.

- Onboarding run: `run_e4444d62ca6a4c689bf75f84c97e8318`
- Gate rechecked: 2027-01-01T19:18:41Z, during PR #3 review fixes.
- Proof: **ok**, `bin/check` exited 0 on this checkout after the launcher regression test was formatted. All seven stages passed, as recorded below.
- Score: 13 of 15 items ok (access and layout remain historical gaps).

## `policy` — ok

- .dz/maintainer/maintainer.yml already present, left alone
- .dz/maintainer/reviewer.md already present, left alone

## `brain` — ok

- CLAUDE.md already present, left alone

## `roster` — ok

- .claude/agents already present, left alone

## `skills` — ok

- .claude/skills already present, left alone

## `scripts` — ok

- bin/setup already present, left alone
- bin/dev established
- bin/check already present, left alone
- bin/stop established
- down: ./bin/stop (bin)
- ./bin/setup exited 0 at head (0.1s)

## `wiring` — ok

- .mcp.json already present, left alone

## `commands` — ok

- .claude/commands/planx.md established
- .claude/commands/feature.md established
- .claude/commands/bug-sweep.md established
- .claude/commands/release.md established
- .claude/commands/ci-repair.md established
- .claude/commands/dependency-bump.md established

## `access` — gap

- GH_TOKEN was reported missing during onboarding; access was not rechecked here.
- npm publishing uses OIDC, and ulsp is a local stdio tool. Neither needs an environment variable.

## `layout` — gap

- move to the house layout planned, not offered
- nothing moves until someone asks for it in an issue
- apps/awesome-bun: 14 move(s)

## `smoke_test`: ok

- test/cli.test.ts in the repository
- `bun test test/cli.test.ts`: 13 pass, 0 fail, including launcher arguments and caller-relative folders.

## `env_example` — ok

- .env.example established

## `agents_md` — ok

- AGENTS.md already present, left alone

## `per_workspace_brains` — ok

- single-package repository: 0 workspaces
- CLAUDE.md already present, left alone

## `docs_readme` — ok

- docs/README.md already present, left alone

## `gate_proved`: ok

- The original onboarding run reported exit 1 but stored no failing output in this card; its cause is unknown.
- This review round first returned exit 1 with the output below. Formatting `test/cli.test.ts` resolved it.

```text
FAIL  format
test/cli.test.ts
1 file needs formatting. Run bun fmt to fix it.
ok    lint
ok    types
ok    browser
ok    tests
ok    pages
ok    site
```

- Final `bin/check`: exit 0.

```text
ok    format
ok    lint
ok    types
ok    browser
ok    tests
ok    pages
ok    site
```
