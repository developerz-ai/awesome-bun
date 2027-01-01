import { PGlite } from "@electric-sql/pglite";
const p = new PGlite();
const r = await p.query("select 7 as a");
if (r.rows[0].a !== 7) throw r;
await p.close();
