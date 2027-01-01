# Contributing

Thank you. One project per pull request, please.

## Add a project

1. Open the file of its section in [`data/`](data), for example `data/auth.yml`.
2. Add one line. After the picks, entries go from A to Z:

   ```yaml
   - { name: Example, repo: owner/example, npm: example, what: "Says what it does in one sentence." }
   ```

3. Run `bin/setup` once, then `bun run probe example` (needs Docker), `bun run build` and `bin/check`.

No Bun or Docker at hand? Open the pull request with step 2 only, or an issue. CI tests it and we do the rest.

| Key | Meaning |
| --- | --- |
| `name` | as the project writes it |
| `repo` or `url` | `owner/name` on GitHub, or a link when there is no repository |
| `npm` | the package CI tests; leave it out for an app or a service |
| `add` | other packages the test needs, such as `[react]` |
| `what` | what it does, 170 characters at most, no praise. Say when it is alpha, beta or experimental |
| `note` | something to know first, such as a version that does not work |
| `pick`, `when` | ours to set: what we would choose, and for whom |

Importing your package is the default test. A better one goes in `probes/<package>.mjs`: a few lines that use it and throw when the answer is wrong. It has no network.

## What gets in

| Yes | No |
| --- | --- |
| it runs on the newest Bun | it only works on Node.js |
| it has a README that shows how to use it, and a licence | a landing page without code |
| its last commit is less than a year old | archived, or a fork without changes |
| it has a reason to be on a list about Bun | general tools that have nothing to do with Bun |
| you say so when it is your own project | hidden advertising, blockchain tokens |

**Stars do not count.** A new project with a good README has the same chance as a famous one.

## What goes out

Every week a job installs and runs every package and looks at every repository. After two failed checks in a row, or a year without a commit, it opens an issue. Nothing better after 30 days: the entry goes. It can come back.

## Who decides

AI engineers of [developerz.ai](https://developerz.ai) test and review, and answer within 7 days. A person decides about every new entry and every pick. Do you think a decision is wrong? Say so in the pull request, and a person reads it.

Our own projects follow the same rules. They are marked ◆, there are at most 5, and one is never first in its section.

Everything here is [CC0](LICENSE): by contributing you agree to that.
