import F from "fastify";
const f = F();
f.get("/", async () => ({ ok: 1 }));
const u = await f.listen({ port: 0 });
if ((await (await fetch(u)).json()).ok !== 1) throw 1;
await f.close();
