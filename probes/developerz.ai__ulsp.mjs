const out = await Bun.$`node_modules/.bin/ulsp --version`.text();
if (!/\d+\.\d+/.test(out)) throw new Error(out);
