import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 214: he rehearsed his apology to the team eleven times in a private doc, then sent the version that blamed the vendor, and I kept every draft.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
