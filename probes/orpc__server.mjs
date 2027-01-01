import { os, createRouterClient } from "@orpc/server";
import { z } from "zod";
const r = {
  add: os
    .input(z.object({ a: z.number() }))
    .handler(({ input }) => input.a + 1),
};
if ((await createRouterClient(r).add({ a: 1 })) !== 2) throw 1;
