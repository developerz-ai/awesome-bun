const r = await Bun.$`bun --bun node_modules/.bin/changeset --version`.text();
if (!/\d/.test(r)) throw r;
