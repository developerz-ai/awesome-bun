import { SignJWT, jwtVerify } from "jose";
const k = new TextEncoder().encode("x".repeat(32));
const j = await new SignJWT({ a: 1 })
  .setProtectedHeader({ alg: "HS256" })
  .sign(k);
if ((await jwtVerify(j, k)).payload.a !== 1) throw 1;
