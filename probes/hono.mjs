import { Hono } from "hono";
const a = new Hono().get("/u/:id", (c) => c.json({ id: c.req.param("id") }));
const s = Bun.serve({ port: 0, fetch: a.fetch });
const r = await (await fetch(s.url + "u/7")).json();
if (r.id !== "7") throw r;
s.stop(true);
