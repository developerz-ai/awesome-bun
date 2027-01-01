# Data model

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

`data/sections.yml` orders the catalog. Entry types and rules live in `src/data.ts`; each entry has a name, description, and either a GitHub repository or URL, with optional probe metadata. Status keys prefer npm name, then repo, URL, or name. `data/replaces.yml` maps package patterns to Bun features with a full `since` version and `drop`, `swap`, or `maybe` effort. `data/examples.yml` keys guides by replacement ID. `scripts/record.ts` writes `data/status.json`.
