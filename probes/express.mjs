import e from "express";
const a = e();
a.get("/", (q, r) => r.json({ ok: 1 }));
const s = a.listen(0, async () => {
  const r = await (await fetch("http://localhost:" + s.address().port)).json();
  if (r.ok !== 1) process.exit(1);
  s.close(() => process.exit(0));
});
