const r = await Bun.$`node_modules/.bin/moon --version`.text();
if (!/\d/.test(r)) throw r;
