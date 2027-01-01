import { z } from "zod";
if (z.object({ a: z.number() }).parse({ a: 1 }).a !== 1) throw 1;
