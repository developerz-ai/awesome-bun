const r = await Bun.$`node_modules/.bin/lefthook version`.text();
if (!/\d/.test(r)) throw r;
