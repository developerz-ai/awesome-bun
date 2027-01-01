# Release

The list on GitHub needs no release. The command on npm does: it carries `data/`.

1. Raise `version` in `package.json`: a changed flag or output is minor, new data is patch. Merge it.
2. Make a GitHub release with the tag `v<version>` from `main`. Say what a user gets, in one or two lines.
3. `release.yml` runs the gate, compares tag and version, and publishes with provenance. Check: `npm view awesome-bun version`.

**Once, by a person:** the first version goes out by hand (`npm publish --access public`). Then set the trusted publisher on npmjs.com: organization `developerz-ai`, repository `awesome-bun`, workflow `release.yml`, environment `npm`. On GitHub, limit the environment `npm` to tags `v*`.
