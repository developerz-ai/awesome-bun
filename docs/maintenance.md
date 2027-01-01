# Maintenance

The list lives as long as it is answered and tested. Most of it runs on its own.

| When | What | Who |
| --- | --- | --- |
| Monday 05:23 UTC | `weekly.yml`: tests every package on the newest Bun, looks at every repository, saves, opens or closes one issue | GitHub Actions |
| Monday 09:00 UTC | [weekly look](../.dz/schedules/weekly-look.md): the red lines, and people who wait | dz |
| twice a month | [new in Bun](../.dz/schedules/new-in-bun.md): new built-ins, a new Bun version | dz |
| each pull request | `check` and `probe`, then a review | CI, dz |
| each new entry or pick | yes or no | a person |
| once a month | dependency updates, two weeks old | Dependabot |

## When something is red

| You see | Do |
| --- | --- |
| one package fails | `bun run probe <package>`, then the same code on Node.js. Fails on both: fix the test. Bun only: say it in `note` |
| many packages fail at once | look at npm and Docker Hub first, then at the newest Bun release. Run `weekly` again before you change anything |
| `pages do not match data/` | `bun run build`, and commit |
| a shard is missing | nothing is lost: `record` keeps the last result |
| `weekly` has not run | GitHub stops schedules after 60 days without a commit. The weekly commit prevents that; turn it on again in the Actions tab |

## Limits

- A package that imports can still be broken in use. Write a real test in `probes/` for the ones people rely on.
- `since` in `data/replaces.yml` is checked on the first release of each line, not on each patch.
