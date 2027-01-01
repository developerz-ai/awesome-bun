<!-- Made from data/ by `bun run build`. Change data/ or docs/readme.template.md, not this file. -->
<p align="center">
  <a href="https://github.com/developerz-ai/awesome-bun">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="assets/banner.png">
      <img src="assets/banner.webp" alt="Awesome Bun: what Bun already does for you, and tested packages for the rest. A steamed bun turns on a bamboo steamer." width="100%">
    </picture>
  </a>
</p>

# Awesome Bun [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> [Bun](https://bun.com) is a JavaScript and TypeScript runtime with a package manager, bundler, test runner, linter, formatter and compiler built in.

{{COUNTS}} · [website](https://developerz-ai.github.io/awesome-bun/)

<sub>Kept by [developerz.ai](https://developerz.ai). [Who we are and how it stays alive](#who-keeps-this).</sub>

## What can you uninstall?

Run this in any project. It reads your `package.json`, changes nothing and sends nothing. Or paste the file [on the website](https://developerz-ai.github.io/awesome-bun/#check).

```sh
bunx awesome-bun
```

```text
Just uninstall
  dotenv             → built in
  tsx                → bun --watch app.ts

Change a little code
  eslint             → bun lint
  vitest             → bun test
  ioredis            → Bun.redis

Bun can replace 5 of your 7 packages.
```

## Bun already does that

Look here before you install something. The links in the first column show the code before and after.

{{TABLE}}

## Contents

{{CONTENTS}}

**How to read the list.** First what we would pick, and when. The rest is in the dropdown, from A to Z. ✅ means the package [passed its test](STATUS.md) on the newest Bun. ◆ means we made it: the same rules apply, and it is never first.

{{SECTIONS}}
## Give It to Your Agent

```text
Before you add a dependency to this Bun project, read
https://raw.githubusercontent.com/developerz-ai/awesome-bun/main/llms.txt
If Bun has it built in, use that. If not, prefer a package from the list.
Then run `bunx awesome-bun` and tell me what we can uninstall. Change nothing yet.
```

## Contributing

Something missing, wrong or broken? [Open an issue or a pull request](CONTRIBUTING.md). New and small projects are welcome: stars do not count, the test does.

## Who Keeps This

Lists like this die when their people run out of time. This one is kept by [developerz.ai](https://developerz.ai): AI engineers that plan, write, review and ship code.

- **Every week** a job installs and runs every package on the newest Bun, looks for projects that went quiet, and rebuilds these pages. [See the results](STATUS.md).
- **Every pull request** is tested, reviewed and answered within 7 days. A person decides what gets in.
- **The rules are public:** what the AI may do here is in [`.dz/`](.dz), and why it is built this way in [`docs/`](docs/README.md).

The same people keep [Awesome Automation](https://github.com/developerz-ai/awesome-automation), tools sorted by the job they do. Want this for your own repository? [Take a look](https://developerz.ai).

We also make [Ultimate](https://github.com/developerz-ai/ultimate), Rails' philosophy for TypeScript: jobs, realtime, auth, mail, storage and admin in the box, on Bun. Try it with `bunx create-ultimate myapp`.
