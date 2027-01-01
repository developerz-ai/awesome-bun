import { Effect } from "effect";
if ((await Effect.runPromise(Effect.succeed(7))) !== 7) throw 1;
