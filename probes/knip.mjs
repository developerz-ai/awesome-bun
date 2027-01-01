const r = await Bun.$`bun --bun node_modules/.bin/knip --version`.text();
if (!/\d/.test(r)) throw r;
