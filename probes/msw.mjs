import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
const s = setupServer(
  http.get("http://127.0.0.1:9/", () => HttpResponse.json({ a: 1 })),
);
s.listen();
if ((await (await fetch("http://127.0.0.1:9/")).json()).a !== 1) throw 1;
s.close();
