import { Elysia, t } from "elysia";
const a = new Elysia()
  .get("/u/:id", ({ params }) => params.id, {
    params: t.Object({ id: t.Number() }),
  })
  .listen(0);
const r = await fetch("http://localhost:" + a.server.port + "/u/7");
if ((await r.text()) !== "7") throw 1;
await a.stop(true);
