---
description: Write a self-contained implementation plan under docs/plans/ for another agent to execute. Use for plan, planx, design the work, break this down.
argument-hint: <what you want planned>
allowed-tools: Read, Glob, Grep, Bash
---

# /planx — plan a piece of work in developerz-ai/awesome-bun

> Workflow command — established by the developerz.ai maintainer agent for the maintainers of this repository. Correct it in place;
> setup never overwrites a command that exists.

**Plan only.** No implementation, no edits outside the plan directory. A plan that lives
only in a session's context dies with the session; on disk it is reviewable, correctable,
and restartable by whoever picks it up.

## Goal

$ARGUMENTS

## Steps

1. Resolve the directory: `date +%Y %m %d`, then the highest existing numeric `NNN-*` (at least 101) under
   `docs/plans/<YYYY>/<MM>/<DD>/` plus 1, else `101`. Slug kebab-case, 5 words max.
2. Explore read-only first: find the patterns to follow and the files to change.
3. Draft `overview.md`: goal (1-2 sentences), context (only the facts the executor needs,
   as `path:line`), the slice files in execution order, done-when, risks.
4. Draft one `<NN>-<aspect>.md` per separable AREA OF WORK: `01-data-model.md`,
   `02-api.md`, `03-frontend.md`. Each carries: what it depends on, files to change
   (`path:line` — what, why), ordered steps, the tests to add, done-when.
5. Draft `status.yml`: `plan`, `title`, `status`, `owner`, `percent`, `current_focus`,
   `slices`, `evidence` (commits/PRs), `last_updated`.
6. From the checkout root, submit one JSON batch on stdin to `"$DZ_PLANX_RUNNER" --planx-write`.
   The maintainer sets `DZ_PLANX_RUNNER` to the installed runner executable before starting
   the session. If it is unset, stop. Use a quoted heredoc and JSON-escape the document
   contents to preserve the intended bytes.
   Set `repoFullName` to `"developerz-ai/awesome-bun"` in the JSON object,
   `planDir` to the relative dated plan directory without a trailing slash, and `files`
   to the array of `{ "name": "overview.md", "content": "..." }` objects for all documents.
   Report success only on exit zero. If the writer is unavailable or refuses, stop and
   report the reason. No direct file writes or shell redirection into the plan tree.

## Rules

- **Reference, never restate.** Cite `path:line`; pasted code is stale the day it is pasted.
- **Self-contained.** The executor reads `overview.md`, its own slice, and what those cite.
- **Split by area of work, never by chapter.** A slice boundary is the file-set boundary the
  build fans out on, and that file set is one pull request.
- **`status.yml` is the only tracker.** No checkboxes in a `.md` — two trackers disagree.
- **Skip the plan for a one-file fix.** Writing it costs more than the change.

## A public repo publishes its plans

The writer checks the exact GitHub origin and its live visibility. Unless privacy is proven,
it screens the batch before writing. Keep these out of documents and their names. Say what
the executor needs in terms of this repo alone, or leave the detail out.

- another organisation or customer, or a repository slug or URL under an owner other than this
  repo's own (`other-org/repo`, `github.com/other-org/repo`);
- an internal hostname (`.internal`, `.local`, `.lan`, `.corp`, `.home`, `.intranet`,
  `.svc.cluster.local`) or a private, loopback or tailnet IP address;
- a home-directory path (`/home/<user>/...`, `/Users/<user>/...`);
- a credential, token, key or the value of a secret.

A plan that cannot be written without one belongs in a private repo: write nothing and say so.

## Standards — open the page your change touches

Cross-repo rules, linked rather than copied so a correction reaches this repo too:

- [Project from zero](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/workflow/project-from-zero.md): the repo has no code yet: docs first, then tooling, then code.
- [The code graph](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/developer-experience/ulsp.md): the change edits a function others call: ask the `ulsp` server what it reaches (in a shell, `ulsp init` once first).
- [The inner loop](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/developer-experience/inner-loop.md): before the first check and before every push: scoped checks, stop at the first red, a deadline on every wait.
- [Cheap, fast CI](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/developer-experience/cheap-cicd.md): the change edits a CI workflow, a runner size or a cache: what pays, and what measured worse.
- [Resource lifetimes](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/architecture/resource-lifetimes.md): the change acquires a temp dir, child process, lock, pool or timer.
- [Memory and leaks](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/architecture/memory-and-leaks.md): a long-lived process grows, or restarts with no error.
- [Query shape](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/architecture/query-shape.md): the change adds a query inside a loop, a tick or a list view.
- [Bug sweep](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/workflow/bug-sweep.md): the ask is an area or a goal, not one stated fix.
- [The .dz/ contract](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/workflow/dz-contract.md): the change edits anything under `.dz/`.
- [Harness techniques](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/ai-agents/harness-techniques.md): the repo builds or tunes a coding agent.
- [Prompts for weak models](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/writing-for-agents/prompts-for-weak-models.md): you write a prompt a cheaper model must follow.
- [Dependency updates](https://github.com/developerz-ai/gold-standards-in-ai/blob/main/docs/developer-experience/dependency-updates.md): the change adds or bumps a dependency: a release younger than 14 days waits, a security fix does not.
