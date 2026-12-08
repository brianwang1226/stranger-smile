// One Sentence That Makes a Stranger Smile — a stranger finds your lost smile in the supermarket and returns it.
// Setup: the smile was left behind like a lost item (aisle 4, discount bread). Twist: it still fits you perfectly.
import { writeFileSync, mkdirSync } from "node:fs";
const line = "You left your smile in aisle 4, next to the day-old discount bread; I picked it up, dusted it off on my sleeve, and it still fits you perfectly.";
// Gate guard: the entry must be 1-280 chars, one sentence (competition.yaml). Fail loudly instead of shipping an invalid entry.
const n = [...line].length;
if (n < 1 || n > 280) throw new Error(`entry is ${n} chars, outside the 1-280 gate`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
