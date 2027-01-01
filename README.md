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

135 projects · 108 packages tested on Bun 1.5.0 · last check 2027-01-01 · [website](https://developerz-ai.github.io/awesome-bun/)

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

| You need to | You install | Bun has | Since | Good to know |
| --- | --- | --- | --- | --- |
| [Lint](https://developerz-ai.github.io/awesome-bun/replace/lint/) | `eslint`, `oxlint`, `typescript-eslint` | [`bun lint`](https://bun.com/docs/lint) | 1.5 | Reads your ESLint config. `bun lint --doctor` says which packages can go; some plugins still need ESLint. |
| [Format](https://developerz-ai.github.io/awesome-bun/replace/fmt/) | `prettier`, `oxfmt`, `prettier-plugin-svelte` | [`bun fmt`](https://bun.com/docs/format) | 1.4.4 | Reads your Prettier config. |
| Check types | `tsc --noEmit` | [`bun check`](https://bun.com/docs/runtime/check) | 1.4.3 | Your editor still uses the `typescript` package. |
| [Test](https://developerz-ai.github.io/awesome-bun/replace/test/) | `vitest`, `jest`, `ts-jest` | [`bun test`](https://bun.com/docs/test) | 1.0 | Runs files written for Vitest since 1.5. Vitest's browser mode is not in Bun. |
| [Run TypeScript](https://developerz-ai.github.io/awesome-bun/replace/run/) | `tsx`, `ts-node`, `ts-node-dev` | [`bun --watch app.ts`](https://bun.com/docs/runtime/watch-mode) | 1.0 |  |
| [Load .env](https://developerz-ai.github.io/awesome-bun/replace/dotenv/) | `dotenv`, `dotenv-cli`, `dotenv-expand` | [built in](https://bun.com/docs/runtime/environment-variables) | 1.0 |  |
| [Ship one file](https://developerz-ai.github.io/awesome-bun/replace/compile/) | `pkg`, `@yao-pkg/pkg`, `nexe` | [`bun compile`](https://bun.com/docs/bundler) | 1.5 | Real machine code. The program does not read `.env` on its own. |
| [Postgres](https://developerz-ai.github.io/awesome-bun/replace/postgres/) | `pg`, `postgres` | [`Bun.sql`](https://bun.com/docs/runtime/sql) | 1.2 | Check that your ORM has a `Bun.sql` driver; Drizzle has. |
| [SQLite](https://developerz-ai.github.io/awesome-bun/replace/sqlite/) | `better-sqlite3`, `sqlite3`, `sqlite` | [`bun:sqlite`](https://bun.com/docs/runtime/sqlite) | 1.0 |  |
| [Redis](https://developerz-ai.github.io/awesome-bun/replace/redis/) | `ioredis`, `redis` | [`Bun.redis`](https://bun.com/docs/runtime/redis) | 1.3 | No Cluster or Sentinel. BullMQ and others bring their own client. |
| [S3 files](https://developerz-ai.github.io/awesome-bun/replace/s3/) | `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`, `@aws-sdk/lib-storage` | [`Bun.s3`](https://bun.com/docs/runtime/s3) | 1.2 | Reads, writes, lists and presigns. Bucket settings still need the SDK. |
| [Hash passwords](https://developerz-ai.github.io/awesome-bun/replace/password/) | `bcrypt`, `bcryptjs`, `argon2` | [`Bun.password`](https://bun.com/docs/runtime/hashing) | 1.0 | Checks your old bcrypt and argon2 hashes too. |
| [Shell commands](https://developerz-ai.github.io/awesome-bun/replace/shell/) | `execa`, `zx`, `shelljs` | [`Bun.$`](https://bun.com/docs/runtime/shell) | 1.1 |  |

<details>
<summary><b>31 more</b>: Lint and format in one, MySQL, WebSocket server, Bundle, Type files for a library, Run scripts together, Check staged files, Patch a package, Cron, Resize images, Headless browser, Markdown, YAML, TOML, JSON5 and JSONC, JSON Lines, XML, Tar and zip, Compare text, Find files, Terminal text, Pseudo-terminal, UUIDs, HTTP requests, Cookies, CSRF tokens, System keychain, Deep equality, Escape HTML, Find a program, Match paths</summary>

| You need to | You install | Bun has | Since | Good to know |
| --- | --- | --- | --- | --- |
| Lint and format in one | `@biomejs/biome` | [`bun lint`, `bun fmt`](https://bun.com/docs/lint) | 1.5 | Bun reads ESLint, oxlint, Prettier and oxfmt settings. Move your Biome rules by hand. |
| MySQL | `mysql2`, `mysql`, `mariadb` | [`Bun.SQL`](https://bun.com/docs/runtime/sql) | 1.3 | Check that your ORM has a `Bun.SQL` driver. |
| [WebSocket server](https://developerz-ai.github.io/awesome-bun/replace/websocket/) | `ws` | [`Bun.serve`](https://bun.com/docs/runtime/http/websockets) | 1.0 | `ws` also works on Bun without changes. |
| Bundle | `esbuild`, `webpack`, `webpack-cli` | [`bun build`](https://bun.com/docs/bundler) | 1.0 | Keep Vite or webpack when a framework or plugin needs it. |
| Type files for a library | `rollup-plugin-dts`, `bun-plugin-dts`, `dts-bundle-generator` | [`bun build --dts`](https://bun.com/docs/bundler) | 1.5 |  |
| [Run scripts together](https://developerz-ai.github.io/awesome-bun/replace/parallel/) | `concurrently`, `npm-run-all`, `npm-run-all2` | [`bun run --parallel`](https://bun.com/docs/runtime) | 1.4 |  |
| Check staged files | `lint-staged`, `pretty-quick` | [`bun fmt --staged`](https://bun.com/docs/format) | 1.5 | `bun lint --staged` too. Keep lint-staged for other commands. |
| Patch a package | `patch-package`, `postinstall-postinstall` | [`bun patch`](https://bun.com/docs/pm/cli/patch) | 1.2 |  |
| [Cron](https://developerz-ai.github.io/awesome-bun/replace/cron/) | `node-cron`, `cron`, `croner` | [`Bun.cron`](https://bun.com/docs/runtime/cron) | 1.4 |  |
| [Resize images](https://developerz-ai.github.io/awesome-bun/replace/image/) | `sharp`, `jimp` | [`Bun.Image`](https://bun.com/docs/runtime/image) | 1.4 | No AVIF or HEIC on Linux. |
| Headless browser | `puppeteer`, `puppeteer-core` | [`Bun.WebView`](https://bun.com/docs/runtime/webview) | 1.4 | Experimental. Uses the Chrome you have open when its remote debugging is on; `url: false` always starts its own. |
| Markdown | `marked`, `markdown-it`, `showdown` | [`Bun.markdown`](https://bun.com/docs/runtime/markdown) | 1.4 |  |
| [YAML](https://developerz-ai.github.io/awesome-bun/replace/yaml/) | `js-yaml`, `yaml` | [`Bun.YAML`](https://bun.com/docs/runtime/yaml) | 1.3 | Keep `yaml` when you edit a file and must keep its comments. |
| TOML | `@iarna/toml`, `smol-toml`, `toml` | [`Bun.TOML`](https://bun.com/docs/runtime/toml) | 1.0 | Writing TOML came with 1.4. |
| JSON5 and JSONC | `json5`, `jsonc-parser`, `strip-json-comments` | [`Bun.JSON5`, `Bun.JSONC`](https://bun.com/docs/runtime/json5) | 1.4 |  |
| JSON Lines | `ndjson`, `split2`, `jsonlines` | [`Bun.JSONL`](https://bun.com/docs/runtime/jsonl) | 1.4 |  |
| XML | `fast-xml-parser`, `xml2js`, `xml-js` | [`Bun.XML`](https://bun.com/docs/runtime/xml) | 1.4 |  |
| Tar and zip | `tar`, `tar-stream`, `archiver` | [`Bun.Archive`](https://bun.com/docs/runtime/archive) | 1.4 | Zip came with 1.5. |
| [Compare text](https://developerz-ai.github.io/awesome-bun/replace/diff/) | `diff` | [`Bun.diff`](https://bun.com/docs/runtime/diff) | 1.5 | Same result shape as the `diff` package. |
| [Find files](https://developerz-ai.github.io/awesome-bun/replace/glob/) | `glob`, `fast-glob`, `globby` | [`Bun.Glob`](https://bun.com/docs/runtime/glob) | 1.1 |  |
| Terminal text | `string-width`, `strip-ansi`, `wrap-ansi` | [`Bun.stringWidth`, `Bun.stripANSI`](https://bun.com/docs/runtime/utils) | 1.3 |  |
| Pseudo-terminal | `node-pty`, `@lydell/node-pty` | [`Bun.Terminal`](https://bun.com/docs/runtime/child-process) | 1.4 |  |
| [UUIDs](https://developerz-ai.github.io/awesome-bun/replace/uuid/) | `uuid`, `uuidv7` | [`crypto.randomUUID`, `Bun.randomUUIDv7`](https://bun.com/docs/runtime/utils) | 1.2 |  |
| HTTP requests | `node-fetch`, `cross-fetch`, `isomorphic-fetch` | [`fetch`](https://bun.com/docs/runtime/networking/fetch) | 1.0 |  |
| Cookies | `cookie`, `cookie-parser` | [`Bun.CookieMap`](https://bun.com/docs/runtime/cookies) | 1.3 |  |
| CSRF tokens | `csurf`, `csrf`, `csrf-csrf` | [`Bun.CSRF`](https://bun.com/docs/runtime/csrf) | 1.3 |  |
| System keychain | `keytar` | [`Bun.secrets`](https://bun.com/docs/runtime/secrets) | 1.3 |  |
| Deep equality | `fast-deep-equal`, `deep-equal`, `dequal` | [`Bun.deepEquals`](https://bun.com/docs/runtime/utils) | 1.0 |  |
| Escape HTML | `escape-html`, `html-escaper` | [`Bun.escapeHTML`](https://bun.com/docs/runtime/utils) | 1.0 |  |
| Find a program | `which`, `command-exists` | [`Bun.which`](https://bun.com/docs/runtime/utils) | 1.0 |  |
| Match paths | `path-to-regexp`, `url-pattern`, `urlpattern-polyfill` | [`URLPattern`](https://bun.com/docs/runtime/web-apis) | 1.4 |  |

</details>

## Contents

[Web Frameworks](#web-frameworks) · [APIs](#apis) · [Databases and ORMs](#databases-and-orms) · [Auth](#auth) · [Jobs and Queues](#jobs-and-queues) · [Validation and Config](#validation-and-config) · [Testing](#testing) · [CLI and Terminal](#cli-and-terminal) · [Desktop and Graphics](#desktop-and-graphics) · [Build and Monorepo](#build-and-monorepo) · [Deploy](#deploy) · [Logging and Monitoring](#logging-and-monitoring) · [AI and Agents](#ai-and-agents) · [Bots and Messaging](#bots-and-messaging) · [Starters](#starters) · [Built with Bun](#built-with-bun) · [Learn](#learn)

**How to read the list.** First what we would pick, and when. The rest is in the dropdown, from A to Z. ✅ means the package [passed its test](STATUS.md) on the newest Bun. ◆ means we made it: the same rules apply, and it is never first.

## Web Frameworks

**Small and fast**

- [Hono](https://github.com/honojs/hono) - Router and middleware on web standards; the same code runs on Bun, Workers and Node.js. **Pick it when** you want to keep the door open to other runtimes. ✅
- [Elysia](https://github.com/elysiajs/elysia) - Framework made for Bun first, with types that reach from the route to the client. **Pick it when** you are on Bun to stay and want validation, types and OpenAPI from one schema. ✅

**Everything in the box**

- [TanStack Start](https://github.com/TanStack/router) - Full-stack React with a fully typed router, server functions and streaming. **Pick it when** your team writes React. ✅
- [Ultimate](https://github.com/developerz-ai/ultimate) ◆ - Rails' philosophy in TypeScript: jobs, realtime, auth, mail, storage and admin in the box, on Bun, Postgres and SolidJS. Young, first released in 2026. **Pick it when** you want the decisions made for you, or an AI agent writes most of the code. ✅

<details>
<summary><b>15 more</b>: Akan.js, BareJS, Brisa, Bunway, BurgerAPI, Carno.js, Express, Fastify, H3, Milkio, Nifra, Nitro, PrinceJS, Routup, Stacks</summary>

- [Akan.js](https://github.com/akan-team/akanjs) - One TypeScript codebase for web, mobile and desktop apps with their server. ✅
- [BareJS](https://github.com/xarhang/bareJS) - Web framework with validation, typed calls and WebSockets included; also runs on Node.js and Deno. ✅
- [Brisa](https://github.com/brisa-build/brisa) - Server components and web components with very little client code. Experimental until 1.0. ✅
- [Bunway](https://github.com/JointOps/bunway) - The Express API on top of `Bun.serve`, for moving an Express app step by step. ✅
- [BurgerAPI](https://github.com/Isfhan/burger-api) - File-based API routes with validation and OpenAPI docs. ✅
- [Carno.js](https://github.com/carnojs/carno.js) - Structure like NestJS for Bun: decorators, dependency injection, and packages for data and queues. ✅
- [Express](https://github.com/expressjs/express) - The classic; runs on Bun unchanged, which makes it the easiest way to try Bun on an old app. ✅
- [Fastify](https://github.com/fastify/fastify) - Plugin-based server with schema validation; runs on Bun unchanged. ✅
- [H3](https://github.com/h3js/h3) - Tiny HTTP layer under Nitro and Nuxt, also good alone. ✅
- [Milkio](https://github.com/akirarika/milkio) - Typed calls between frontend and backend without generated code. Its authors advise against production use before 1.0. ✅
- [Nifra](https://github.com/nifrajs/nifra) - Typed APIs and server rendering for five UI libraries; the client follows from the route. ✅
- [Nitro](https://github.com/nitrojs/nitro) - Server toolkit with a Bun preset and one build for many hosts. ✅
- [PrinceJS](https://github.com/MatthewTheCoder1218/princejs) - Very small backend framework for Bun. ✅
- [Routup](https://github.com/routup/routup) - Small routing framework that does not depend on a runtime. ✅
- [Stacks](https://github.com/stacksjs/stacks) - All-in-one toolkit for frontends, backends and cloud deploys. Expect breaking changes before 1.0. ✅

</details>

## APIs

- [oRPC](https://github.com/middleapi/orpc) - Typed procedures that are also a real OpenAPI service. **Pick it when** other teams or languages call your API too. ✅
- [tRPC](https://github.com/trpc/trpc) - Call server functions from the client with full types and no schema files. **Pick it when** both sides are TypeScript in one repo. ✅
- [GraphQL Yoga](https://github.com/graphql-hive/graphql-yoga) - GraphQL server that plugs straight into `Bun.serve`. **Pick it when** your clients ask for very different shapes of data. ✅

<details>
<summary><b>8 more</b>: Better SSE, Eden, Elysia OpenAPI, HatTip, Hitlimit, Hono Zod OpenAPI, MQTTKit, Sigflint</summary>

- [Better SSE](https://github.com/MatthewWid/better-sse) - Server-sent events with sessions, channels and no dependencies. ✅
- [Eden](https://github.com/elysiajs/eden) - Typed client for an Elysia server, without code generation. ✅
- [Elysia OpenAPI](https://github.com/elysiajs/elysia-openapi) - API docs page made from your Elysia routes. ✅
- [HatTip](https://github.com/hattipjs/hattip) - Write one request handler and run it on any JavaScript server. ✅
- [Hitlimit](https://github.com/JointOps/hitlimit-monorepo) - Rate limiting for Bun servers, in memory, SQLite or Redis. ✅
- [Hono Zod OpenAPI](https://github.com/honojs/middleware) - Validation and OpenAPI docs for Hono from one Zod schema. ✅
- [MQTTKit](https://github.com/keyp-dev/mqttkit) - Elysia-style apps for MQTT, for devices and sensors. ✅
- [Sigflint](https://github.com/bompus/sigflint) - Signs requests to any AWS service without the AWS SDK. ✅

</details>

## Databases and ORMs

- [Drizzle](https://github.com/drizzle-team/drizzle-orm) - Typed SQL with drivers for `bun:sqlite` and `Bun.sql`. **Pick it when** you like SQL and want types on top. ✅
- [Kysely](https://github.com/kysely-org/kysely) - Typed query builder and nothing more. **Pick it when** you want to write the query yourself and keep the layer thin. ✅
- [Prisma](https://github.com/prisma/orm) - Schema file, migrations, a typed client and a data browser. **Pick it when** a team needs one clear schema and ready tools around it. ✅

<details>
<summary><b>7 more</b>: AxioDB, Bundis, MikroORM, Mongoose, Orama, PGlite, ZenStack</summary>

- [AxioDB](https://github.com/nexoral/AxioDB) - Embedded document database that lives in your process. ✅
- [Bundis](https://github.com/Munsunty/bundis) - Redis-compatible server that stores in SQLite, for tests and small apps. ✅
- [MikroORM](https://github.com/mikro-orm/mikro-orm) - Data-mapper ORM with a unit of work, for rich domain models. ✅
- [Mongoose](https://github.com/Automattic/mongoose) - Schemas and models for MongoDB. ✅
- [Orama](https://github.com/oramasearch/orama) - Full-text and vector search inside your app, no server needed. ✅
- [PGlite](https://github.com/electric-sql/pglite) - Real Postgres in your process; great for tests. ✅
- [ZenStack](https://github.com/zenstackhq/zenstack) - Typed data layer with access rules written next to the schema. ✅

</details>

## Auth

- [Better Auth](https://github.com/better-auth/better-auth) - Sign-in, sessions, two-factor and organizations in your own database; takes `bun:sqlite` directly. **Pick it when** you want full accounts without a hosted service. ✅
- [jose](https://github.com/panva/jose) - Sign, verify and encrypt JWTs, with no dependencies. **Pick it when** you only need tokens. ✅

<details>
<summary><b>3 more</b>: OAuth4WebAPI, OpenAuth, OTPAuth</summary>

- [OAuth4WebAPI](https://github.com/panva/oauth4webapi) - Low-level OAuth 2 and OpenID Connect client. ✅
- [OpenAuth](https://github.com/anomalyco/openauth) - Your own OAuth server, shared by all your apps. In beta. ✅
- [OTPAuth](https://github.com/hectorm/otpauth) - Codes for authenticator apps. ✅

</details>

## Jobs and Queues

- [BullMQ](https://github.com/taskforcesh/bullmq) - Queues on Redis with retries, priorities, rate limits and flows. **Pick it when** you already run Redis. ✅
- [bunqueue](https://github.com/egeominotti/bunqueue) - Queue made for Bun on SQLite or Postgres, with cron and a dead-letter queue. **Pick it when** you have one server and do not want to run Redis. ✅
- [pg-boss](https://github.com/timgit/pg-boss) - Queue inside Postgres, so a job and your data commit together. **Pick it when** Postgres is your only database. ✅

<details>
<summary><b>3 more</b>: Graphile Worker, Inngest, Trigger.dev</summary>

- [Graphile Worker](https://github.com/graphile/worker) - Postgres jobs with very low delay, also started from SQL triggers. ✅
- [Inngest](https://github.com/inngest/inngest-js) - Workflows in steps that survive a crash; hosted or on your own server. ✅
- [Trigger.dev](https://github.com/triggerdotdev/trigger.dev) - Long-running background tasks with a dashboard. ✅

</details>

## Validation and Config

- [Zod](https://github.com/colinhacks/zod) - The schema library most others plug into. **Pick it when** you want the one everything supports. ✅
- [Valibot](https://github.com/open-circle/valibot) - Zod's idea in small pieces, so the browser loads only what you use. **Pick it when** bundle size matters. ✅
- [ArkType](https://github.com/arktypeio/arktype) - Write schemas in TypeScript's own syntax. **Pick it when** you think in types and validate a lot of data. ✅

<details>
<summary><b>4 more</b>: ArkEnv, Effect, Envalid, TypeBox</summary>

- [ArkEnv](https://github.com/yamcodes/arkenv) - Checks environment variables at start-up, with types. ✅
- [Effect](https://github.com/Effect-TS/effect) - Typed errors, retries, concurrency and schemas as one system; a big step, not a small library. ✅
- [Envalid](https://github.com/af/envalid) - Small and simple check of environment variables. ✅
- [TypeBox](https://github.com/sinclairzx81/typebox) - Schemas that are plain JSON Schema. ✅

</details>

## Testing

- [happy-dom](https://github.com/capricorn86/happy-dom) - A browser DOM without a browser. **Pick it when** you test components with `bun test`. ✅
- [Playwright](https://github.com/microsoft/playwright) - Drives real Chromium, Firefox and WebKit. **Pick it when** the test must see what a user sees. ✅
- [Testing Library](https://github.com/testing-library/react-testing-library) - Tests components the way people use them. **Pick it when** you use React. ✅

<details>
<summary><b>4 more</b>: Faker, MSW, Poku, Testcontainers</summary>

- [Faker](https://github.com/faker-js/faker) - Realistic fake names, addresses and text. ✅
- [MSW](https://github.com/mswjs/msw) - Fakes HTTP at the network level. Use version 2: version 3.0.13 does not catch `fetch` on Bun 1.5, though it does on Node.js. ✅
- [Poku](https://github.com/wellwelwel/poku) - One small test runner for Bun, Node.js and Deno. ✅
- [Testcontainers](https://github.com/testcontainers/testcontainers-node) - Starts a real database in Docker for each test run. ✅

</details>

## CLI and Terminal

- [OpenTUI](https://github.com/anomalyco/opentui) - Terminal interfaces with a native core; the OpenCode team makes it. **Pick it when** you build a full-screen terminal app. ✅
- [Ink](https://github.com/vadimdemedes/ink) - React for the terminal. **Pick it when** you know React and want its components. ✅
- [Clack](https://github.com/bombshell-dev/clack) - Good-looking prompts, spinners and menus. **Pick it when** your tool asks a few questions. ✅

<details>
<summary><b>5 more</b>: bun-pty, CAC, Citty, Commander.js, Crust</summary>

- [bun-pty](https://github.com/sursatech/bun-pty) - Runs a program in a pseudo-terminal. ✅
- [CAC](https://github.com/cacjs/cac) - Small parser for commands and flags. ✅
- [Citty](https://github.com/unjs/citty) - Typed commands and subcommands. ✅
- [Commander.js](https://github.com/tj/commander.js) - The well-known parser for commands and flags. ✅
- [Crust](https://github.com/chenxin-yan/crust) - CLI framework in modules, with typed flags. ✅

</details>

## Desktop and Graphics

- [Electrobun](https://github.com/blackboardsh/electrobun) - Small, fast desktop apps in TypeScript, with Bun as the default runtime. **Pick it when** Electron is too heavy for you. ✅

<details>
<summary><b>4 more</b>: bun-ffmpeg, Sharp, Tarve, wgpu-bun</summary>

- [bun-ffmpeg](https://github.com/KenjiGinjo/bun-ffmpeg) - Converts and streams audio through FFmpeg. ✅
- [Sharp](https://github.com/lovell/sharp) - Image processing for what `Bun.Image` does not cover, such as AVIF on Linux. ✅
- [Tarve](https://github.com/omarcosr/tarve) - Native windows from TSX, without a web view. ✅
- [wgpu-bun](https://github.com/argon-chat/wgpu) - WebGPU on the server or desktop through `bun:ffi`. ✅

</details>

## Build and Monorepo

- [Turborepo](https://github.com/vercel/turborepo) - Runs only the tasks whose inputs changed, with a cache you can share. **Pick it when** you have a few packages and want a quick win. ✅
- [tsdown](https://github.com/rolldown/tsdown) - Builds a library for npm with types, ESM and CommonJS. **Pick it when** you publish packages and `bun build --library` is not enough. ✅
- [Changesets](https://github.com/changesets/changesets) - Versions and changelogs for many packages. **Pick it when** you release several packages from one repo. ✅

<details>
<summary><b>10 more</b>: bumpp, bun-plugin-solid, bun-plugin-tailwind, bunup, Knip, Lefthook, moon, ni, publint, Syncpack</summary>

- [bumpp](https://github.com/made-in-common/bumpp) - Asks for the next version, then commits, tags and pushes. ✅
- [bun-plugin-solid](https://github.com/dsnchz/bun-plugin-solid) - Compiles SolidJS in Bun's bundler and runtime. ✅
- [bun-plugin-tailwind](https://github.com/tailwindlabs/tailwindcss) - Tailwind CSS in Bun's bundler and dev server. ✅
- [bunup](https://github.com/bunup/bunup) - Library builds on top of Bun's own bundler. ✅
- [Knip](https://github.com/webpro-nl/knip) - Finds files, exports and packages nobody uses. ✅
- [Lefthook](https://github.com/evilmartians/lefthook) - Git hooks that run in parallel, set in one file. ✅
- [moon](https://github.com/titon/moon) - Monorepo build system that also pins the tools each project uses. ✅
- [ni](https://github.com/made-in-common/ni) - One command that calls the right package manager in every repo. ✅
- [publint](https://github.com/publint/publint) - Checks that a package will work for others before you publish it. ✅
- [Syncpack](https://github.com/JamieMason/syncpack) - Keeps one version of each dependency across a monorepo. ✅

</details>

## Deploy

- [setup-bun](https://github.com/oven-sh/setup-bun) - The official GitHub Action. **Pick it when** your CI is GitHub Actions.
- [Coolify](https://github.com/coollabsio/coolify) - Your own Vercel on your own server; builds Bun apps from a Git push. **Pick it when** you want a dashboard and low cost.
- [mise](https://github.com/jdx/mise) - Pins the Bun version per project, with your other tools. **Pick it when** a repo needs more than Bun.

<details>
<summary><b>3 more</b>: bun-node, Dokploy, Railpack</summary>

- [bun-node](https://github.com/ImBIOS/bun-node) - Docker images with both Bun and Node.js.
- [Dokploy](https://github.com/Dokploy/dokploy) - Deploys apps and databases to your own servers with Docker.
- [Railpack](https://github.com/railwayapp/railpack) - Turns a repo into a container image without a Dockerfile.

</details>

## Logging and Monitoring

- [Pino](https://github.com/pinojs/pino) - Fast JSON logs. **Pick it when** a log service reads them. ✅
- [LogTape](https://github.com/dahlia/logtape) - Logging with no dependencies that is also safe inside a library. **Pick it when** you write a library, or run on several runtimes. ✅
- [Sentry](https://github.com/getsentry/sentry-javascript) - Errors and traces, with an SDK made for Bun. **Pick it when** you want to hear about a crash before your users tell you. ✅

<details>
<summary><b>1 more</b>: OpenTelemetry</summary>

- [OpenTelemetry](https://github.com/open-telemetry/opentelemetry-js) - Traces and metrics in the open standard; works since Bun 1.4. ✅

</details>

## AI and Agents

- [AI SDK](https://github.com/vercel/ai) - One API for many model providers, with streaming and tools. **Pick it when** you add AI to an app. ✅
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) - Build servers and clients for the Model Context Protocol. **Pick it when** AI agents should use your product. ✅
- [Mastra](https://github.com/mastra-ai/mastra) - Agents, workflows, memory and evals as one framework. **Pick it when** the agent is the product. ✅

<details>
<summary><b>6 more</b>: Anthropic SDK, LangGraph.js, Multi AI Router, OpenAI SDK, UI Debugger MCP, Universal LSP</summary>

- [Anthropic SDK](https://github.com/anthropics/anthropic-sdk-typescript) - Official client for Claude. ✅
- [LangGraph.js](https://github.com/langchain-ai/langgraphjs) - Agents as graphs that can stop and continue. ✅
- [Multi AI Router](https://github.com/developerz-ai/multi-ai-router) ◆ - Puts your AI subscriptions and API keys behind one address on your own server, with failover.
- [OpenAI SDK](https://github.com/openai/openai-node) - Official client for OpenAI, also used with compatible providers. ✅
- [UI Debugger MCP](https://github.com/developerz-ai/ui-debugger-mcp) ◆ - A small agent that clicks through your UI and reports what is broken. ✅
- [Universal LSP](https://github.com/developerz-ai/universal-lsp) ◆ - Shows an agent or editor who calls what in TypeScript and 50 other languages; starts with `bunx`. ✅

</details>

## Bots and Messaging

- [grammY](https://github.com/grammyjs/grammY) - Telegram bots. **Pick it when** you want typed updates and many ready plugins. ✅
- [discord.js](https://github.com/discordjs/discord.js) - Discord bots. **Pick it when** you want the library with the most examples. ✅

<details>
<summary><b>2 more</b>: Fedify, React Email</summary>

- [Fedify](https://github.com/fedify-dev/fedify) - Servers that talk to Mastodon and the rest of the fediverse. ✅
- [React Email](https://github.com/resend/react-email) - Emails as React components. ✅

</details>

## Starters

- [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack) - Choose the parts and get a typed full-stack app that runs on Bun. **Pick it when** you know what you want in your stack.
- [React Starter Kit](https://github.com/kriasoft/react-starter-kit) - SaaS base with Bun, tRPC, Postgres and Stripe for Cloudflare Workers. **Pick it when** you start a paid product.

<details>
<summary><b>2 more</b>: Extro, T4 App</summary>

- [Extro](https://github.com/turbostarter/extro) - Browser extensions with React and Bun.
- [T4 App](https://github.com/timothymiller/t4-app) - One app for iOS, Android and the web.

</details>

## Built with Bun

- [Claude Code](https://github.com/anthropics/claude-code) - Anthropic's coding agent, compiled to one file with `bun compile`.
- [OpenCode](https://github.com/anomalyco/opencode) - Open source coding agent for the terminal.
- [ConvertX](https://github.com/C4illin/ConvertX) - Converts files between more than 1,000 formats on your own server.

<details>
<summary><b>8 more</b>: Epicenter, Hivekeep, I Don't Have Spotify, Keeper.sh, oh-my-pi, Sharkord, SliDesk, ts23d</summary>

- [Epicenter](https://github.com/EpicenterHQ/epicenter) - Personal apps in TypeScript that keep code and data in one Git repository. Developer preview.
- [Hivekeep](https://github.com/MarlBurroW/hivekeep) - A team of personal AI agents on your own server.
- [I Don't Have Spotify](https://github.com/sjdonado/idonthavespotify) - Turns a music link into the same song on other services.
- [Keeper.sh](https://github.com/ridafkih/keeper.sh) - Keeps several calendars in sync.
- [oh-my-pi](https://github.com/can1357/oh-my-pi) - Coding agent with IDE features wired in.
- [Sharkord](https://github.com/Sharkord/sharkord) - Chat server with voice, video and screen sharing for small groups. In alpha.
- [SliDesk](https://github.com/slidesk/slidesk) - Presentations from Markdown files.
- [ts23d](https://github.com/developerz-ai/ts23d) ◆ - Writes game-ready 3D models from TypeScript; it made the bun at the top of this page. ✅

</details>

## Learn

- [Bun Docs](https://bun.com/docs) - Clear and complete; start here.
- [Bun Guides](https://bun.com/docs/guides) - Short answers to "how do I do X".
- [Bun 1.5](https://bun.com/1.5) - What is new, and what breaks when you upgrade.

<details>
<summary><b>3 more</b>: Bun Discord, Bun for AI Agents, Node.js Compatibility</summary>

- [Bun Discord](https://bun.com/discord) - Ask the team and other users.
- [Bun for AI Agents](https://bun.com/llms.txt) - All docs pages as one link list for your coding agent.
- [Node.js Compatibility](https://bun.com/docs/runtime/nodejs-compat) - What works and what does not, module by module. Read it before you move an app.

</details>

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
