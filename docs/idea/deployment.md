# Deployment

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

`.github/workflows/pages.yml` builds with `bun run site` and deploys static output from `dist/` to GitHub Pages. `.github/workflows/release.yml` gates non-prerelease npm publishing on `bin/check` and an exact version tag, using OIDC and provenance. `package.json` lists the shipped paths. `.github/workflows/weekly.yml` runs read-only probe jobs separately from the job that writes status and generated docs.
