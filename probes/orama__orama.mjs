import { create, insert, search } from "@orama/orama";
const d = create({ schema: { t: "string" } });
await insert(d, { t: "steamed bun" });
if ((await search(d, { term: "bun" })).count !== 1) throw 1;
