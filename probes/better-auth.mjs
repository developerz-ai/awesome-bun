import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";
import { Database } from "bun:sqlite";
const o = {
  database: new Database(":memory:"),
  secret: "x".repeat(40),
  baseURL: "http://localhost",
  emailAndPassword: { enabled: true },
};
await (await getMigrations(o)).runMigrations();
const r = await betterAuth(o).api.signUpEmail({
  body: { email: "a@b.co", password: "password1", name: "a" },
});
if (!r.user.id) throw r;
