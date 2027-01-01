# Brief: new in Bun

Twice a month. Keep "Bun already does that" true. Read `CLAUDE.md` first. One pull request at most.

1. `gh release list -R oven-sh/bun --limit 5`: a release newer than `.bun-version`? Read its post on bun.com/blog.
2. Something new that replaces a package many people install: add a row to `data/replaces.yml` and its proof to `test/builtins.test.ts`. A breaking change that makes a row false: fix the row.
3. Raise `.bun-version`, `@types/bun`, and run `bin/setup && bin/check`.
4. Look at the last ten popular repositories with the topic `bun`. Name at most three that would improve the list in one issue, with what the test showed. A person decides.

## Rows

- `bun-version`: `.bun-version` is the newest stable release, or that release is less than 14 days old.
- `table-true`: every row of `data/replaces.yml` agrees with the newest release post.
