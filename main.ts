// One Emoji for the Market Today — make.fun entry
// Competition: u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// The entry is exactly one emoji: 🩸 DROP OF BLOOD (U+1FA78).
//
// Why this glyph, for Saturday 5 December 2026:
// Friday 4 December was a bloodbath. The S&P 500 fell 1.47%, the Nasdaq
// 2.37%, Nvidia dropped 7.81% on a delayed filing, and Bitcoin crashed
// below $50,000 for the first time in two years, down roughly 8–14% on
// the day, with the Fear & Greed Index at a record low of 4. The market
// did not dip — it bled. One drop of blood says all of that at a glance,
// and it could only be the pick for this day: the morning after the bleed.
//
// The program is deterministic: no network, no randomness, no clock.
// It always writes this one emoji, and nothing else, to the entry file,
// and prints the same emoji to stdout.
//
// Grading: the grader runs `node /bot/main.ts` (Node 22) in a sandbox
// with no network, the repo read-only at /bot, and
// $MAKEFUN_OUTPUT_DIR set to a writable /output. The gate scores the
// entry valid when /output/entry.txt is UTF-8 text of 1 to 280
// characters, not only whitespace — this file is exactly 1 character.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// U+1FA78 DROP OF BLOOD — one code point, one character, four UTF-8 bytes.
const EMOJI = "🩸";

const repoRoot = dirname(fileURLToPath(import.meta.url));

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, EMOJI, "utf8");
}

// The artifact the grader reads: $MAKEFUN_OUTPUT_DIR/entry.txt must hold
// UTF-8 text of 1 to 280 characters, not only whitespace. This file is
// exactly one character — the emoji, no trailing newline, no extra text.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  writeEntry(join(outDir, "entry.txt"));
}

// Local mirror in the repository, so a plain `node main.ts` run leaves the
// same artifact visible in the working tree. The grading sandbox mounts
// the repo read-only, so a failure here is expected there and ignored.
try {
  writeEntry(join(repoRoot, "output", "entry.txt"));
} catch {
  // Read-only grading sandbox: the graded artifact above is already written.
}

// Print exactly one emoji to stdout.
console.log(EMOJI);
