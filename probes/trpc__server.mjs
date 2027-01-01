import { initTRPC } from "@trpc/server";
const t = initTRPC.create();
const r = t.router({ hi: t.procedure.query(() => "hi") });
if ((await r.createCaller({}).hi()) !== "hi") throw 1;
