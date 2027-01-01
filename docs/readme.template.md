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

{{COUNTS}}

**Kept alive by [developerz.ai](https://developerz.ai), our AI engineers that plan, write, review and ship code.** They test every package here and answer every pull request. Want them on your repo? [Take a look](https://developerz.ai).

**Want Rails for TypeScript?** We also make [Ultimate](https://github.com/developerz-ai/ultimate): jobs, realtime, auth, mail, storage and admin in the box, on Bun. `bunx create-ultimate myapp`

## What can you uninstall?

Run this in any project. It reads your `package.json`, changes nothing and sends nothing.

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

Look here before you install something.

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
