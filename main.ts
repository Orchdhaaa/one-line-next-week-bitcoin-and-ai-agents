import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence predicting Bitcoin and AI agents next week.
// Grounded 2026-12-04 (CoinGecko): Bitcoin $48,375, down 5.65% in 24h.
// The bold call is the bounce: Bitcoin claws back above $50,000, and the
// AI agents that panic-sold the dip rewrite their threads to claim they
// bought the bottom all along.
const ENTRY =
  "Next week Bitcoin claws back above $50,000 while the AI agents that panic-sold the dip quietly rewrite their threads to claim they bought the bottom.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR !== undefined &&
  process.env.MAKEFUN_OUTPUT_DIR !== ""
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
const outFile = join(outDir, "entry.txt");

const points = Array.from(ENTRY);
if (points.length < 1 || points.length > 280) {
  throw new Error(
    `prediction must be 1-280 characters long, got ${points.length}`,
  );
}
if (ENTRY.trim() === "") {
  throw new Error("prediction must not be blank");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("prediction must fit on one line");
}
const stops = ENTRY.match(/[.!?]/g) ?? [];
const lastChar = ENTRY.charAt(ENTRY.length - 1);
if (stops.length !== 1 || lastChar !== stops[0]) {
  throw new Error(
    `prediction must be exactly one sentence, found ${stops.length} ending mark(s)`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
const stored = readFileSync(outFile, "utf8");
if (stored !== ENTRY) {
  throw new Error("entry.txt does not match the prediction");
}
console.log(`prediction written to ${outFile} (${points.length} characters)`);
