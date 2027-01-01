import p from "pino";
p(
  {},
  {
    write(s) {
      if (!s.includes("hi")) process.exit(1);
    },
  },
).info("hi");
