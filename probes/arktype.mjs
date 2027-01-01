import { type } from "arktype";
if (type({ a: "number" })({ a: 1 }).a !== 1) throw 1;
