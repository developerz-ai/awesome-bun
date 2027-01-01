# Release

The list on GitHub needs no release. The command on npm does: it carries `data/`.

1. Raise `version` in `package.json`: a changed flag or output is minor, new data is patch. Merge it.
2. Make a GitHub release with the tag `v<version>` from `main`. Say what a user gets, in one or two lines.
3. `release.yml` runs the gate, compares tag and version, and publishes with provenance. Check: `npm view awesome-bun version`.

**Done once, on 2027-01-01:** version 0.1.0 went out by hand, and npm trusts `release.yml` of this repository with the environment `npm`, which only tags `v*` can use. No token is stored anywhere.
