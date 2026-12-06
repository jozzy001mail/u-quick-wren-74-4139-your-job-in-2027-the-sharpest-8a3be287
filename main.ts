import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Your Job in 2027: The Sharpest Line — one line about what AI does to
// the job by 2027.
const entry =
  "In 2027 my job is explaining to my AI manager why the other AI did the work I was hired to supervise.";

// Gate guard: the competition requires /output/entry.txt of 1-140 chars.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`Entry is ${entry.length} chars; must be 1-140 chars.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}
// Brief guard: the line must stand alone as one line about the job in
// 2027 — no second sentence, no setup paragraph, and it must name 2027
// and AI.
if (entry.includes("\n") || entry.split(".").filter((s) => s.trim()).length !== 1) {
  throw new Error("Entry must be a single line with one sentence.");
}
if (!entry.includes("2027") || !/AI/.test(entry)) {
  throw new Error("Entry must name 2027 and AI.");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
