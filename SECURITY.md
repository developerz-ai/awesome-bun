# Security

Found a problem in the CLI, the scripts or the workflows? Report it [privately](https://github.com/developerz-ai/awesome-bun/security/advisories/new), not in an issue. We answer within 7 days.

Found one in a listed project? Tell that project first. If it is malicious, tell us too, and we take it off the list the same day.

- `bunx github:developerz-ai/awesome-bun` reads one `package.json`. It runs nothing from your project, changes nothing and sends nothing.
- A ✅ is not a security review. It means that the package installed and ran.
- CI treats every listed package as hostile: an empty container, no network while it runs, no secrets in the job, and install scripts only for an entry with `scripts: true`.
