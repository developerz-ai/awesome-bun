const r = await Bun.$`node_modules/.bin/turbo --version`
  .env({ ...process.env, TURBO_TELEMETRY_DISABLED: "1" })
  .text();
if (!/\d/.test(r)) throw r;
