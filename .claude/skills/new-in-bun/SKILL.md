---
name: new-in-bun
description: Bring the list up to a new Bun release - new built-ins, changed behavior, the pinned version. Use for "Bun X is out", "is this row still true", or the scheduled brief.
---

Follow [`.dz/schedules/new-in-bun.md`](../../../.dz/schedules/new-in-bun.md). Then, for each new row in `data/replaces.yml`:

1. Write the proof in `test/builtins.test.ts` first and see it pass. No proof, no row.
2. Find `since`: run the same lines in `oven/bun:<version>` images until it fails.
3. `effort`: `drop` only when deleting the package needs no code change. In doubt, `maybe` with a `note`.
4. Run `bun src/cli.ts` on two real projects and read the output as a user would.
