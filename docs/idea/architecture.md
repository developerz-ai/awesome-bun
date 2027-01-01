# Architecture

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

`src/data.ts` loads and validates the catalog for `scripts/build.ts`, `scripts/site.ts`, and the CLI. `src/project.ts` handles filesystem and workspace discovery; `src/scan.ts` takes manifests in memory and is shared with `site/app.ts`. `scripts/probe.ts` and `scripts/health.ts` produce inputs for `scripts/record.ts`; the record lane validates results before updating the catalog status.
