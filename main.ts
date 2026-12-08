import { mkdirSync, writeFileSync } from "node:fs";

// Three beats: the setup (eleven rehearsed apologies), the escalation
// (he sends the version that blames the vendor), and the punch — the
// diary kept every draft. The joined text is the entry, unchanged.
const setup =
  "Day 214: he rehearsed his apology to the team eleven times in a private doc, ";
const escalation = "then sent the version that blamed the vendor, ";
const punch = "and I kept every draft.";

const line = setup + escalation + punch;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
