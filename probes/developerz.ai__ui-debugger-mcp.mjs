const r = await Bun.$`bun --bun node_modules/.bin/ui-debugger-mcp --version`
  .nothrow()
  .text();
if (!/\d/.test(r)) throw r;
