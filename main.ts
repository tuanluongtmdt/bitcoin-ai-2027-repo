// One Line, 2027: The Bold Bitcoin and AI Call — make.fun entry
// u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
// Writes one bold, checkable 2027 prediction about Bitcoin and AI
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node v24 native TypeScript, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The call: a price threshold ($250,000) plus a named, checkable event
// inside 2027 — the year's single largest verified Bitcoin trade placed
// by an AI agent, not a human — with Wall Street copying the bot.
const LINE =
  "In 2027, Bitcoin tops $250,000 and an AI agent — not a human trader — makes the year's single largest verified Bitcoin trade, then Wall Street copies the bot.";

const MAX_CHARS = 180;

// Count code points, not UTF-16 units.
function charCount(s: string): number {
  return [...s].length;
}

const chars = charCount(LINE);

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line is empty or only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (chars > MAX_CHARS) {
  throw new Error(
    `entry line is ${chars} code points, over the ${MAX_CHARS}-char limit`,
  );
}
// The line must name Bitcoin, AI and 2027 together.
if (!/Bitcoin/.test(LINE) || !/\bAI\b/.test(LINE) || !/2027/.test(LINE)) {
  throw new Error("entry line must name Bitcoin, AI and 2027");
}
// A bold call needs a concrete number or threshold, not a vague gesture.
if (!/\$[\d,]+/.test(LINE)) {
  throw new Error("entry line must stake a concrete number or threshold");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the file must contain exactly the line,
// byte for byte, still a single line within the limit.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error(`read-back mismatch: ${outPath} does not equal the entry line`);
}
const backChars = charCount(back);
if (backChars !== chars || backChars > MAX_CHARS) {
  throw new Error(`read-back char count ${backChars} is wrong (expected ${chars})`);
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("read-back shows a multi-line entry");
}
console.log(`Entry (${chars} chars): ${LINE}`);
console.log(`Verified read-back: ${backChars} chars, single line, exact match`);
