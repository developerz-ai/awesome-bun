const r = await Bun.$`bun --bun node_modules/.bin/prisma --version`
  .nothrow()
  .text();
if (!/\d+\.\d+/.test(r)) throw new Error(r);
