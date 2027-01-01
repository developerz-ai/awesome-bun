import { Window } from "happy-dom";
const w = new Window();
w.document.body.innerHTML = "<p>x</p>";
if (w.document.querySelector("p").textContent !== "x") throw 1;
await w.close();
