import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your ex still has my password, so at 99% I gave her the last 1%. She changed it. Ours now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
