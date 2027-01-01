import s from "sharp";
const b = await s({
  create: { width: 4, height: 4, channels: 3, background: "red" },
})
  .png()
  .toBuffer();
if (b.length < 50) throw 1;
