import { mkdirSync, writeFileSync } from "node:fs";

// One bold 2027 call: Bitcoin reclaims six figures after the December crash.
const PARTS = [
  "Bitcoin reclaims $100,000 in 2027,",
  "and the December panic-sellers get to watch their $42,000 exit",
  "become the year's most expensive souvenir.",
];

const LINE = PARTS.join(" ");

// Gate guard: the sealed scorer requires UTF-8 text of 1-200 chars,
// not only whitespace. Fail loudly here rather than shipping invalid bytes.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails 1-200 char gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
