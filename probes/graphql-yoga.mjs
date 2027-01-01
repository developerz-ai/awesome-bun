import { createYoga, createSchema } from "graphql-yoga";
const y = createYoga({
  logging: false,
  schema: createSchema({
    typeDefs: "type Query{a:Int}",
    resolvers: { Query: { a: () => 7 } },
  }),
});
const s = Bun.serve({ port: 0, fetch: y });
const r = await (
  await fetch(s.url + "graphql", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query: "{a}" }),
  })
).json();
if (r.data.a !== 7) throw r;
s.stop(true);
