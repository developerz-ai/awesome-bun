# API

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

`src/cli.ts` supports `awesome-bun [folder]`, `awesome-bun find <words>`, `--json`, and `--help`. Exit codes: 0 for success, 1 for no search results, 2 for invalid arguments or an unreadable manifest. `src/project.ts` reads root and declared workspace manifests. `site/app.ts` scans browser inputs locally; no backend is needed.
