# Stack

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

Bun 1.5.0 is pinned in `.bun-version`. `package.json` has no runtime dependencies; `bun.lock` pins the Bun type dependency tree. `tsconfig.json` enables strict, no-emit TypeScript; `site/tsconfig.json` adds browser libraries. `bunfig.toml` points Bun tests to `test/` and sets a one-week minimum release age. No database or Compose stack for setup, CLI, or the local gate. Docker is needed only for the separate package probe lane.
