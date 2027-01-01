const r = await Bun.$`node_modules/.bin/syncpack --version`.text();
if (!/\d/.test(r)) throw r;
