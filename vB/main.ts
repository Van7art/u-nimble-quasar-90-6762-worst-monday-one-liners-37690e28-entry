// Variant vB — Worst Monday One-Liners.
// Competition: u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28 (make.fun, program/v1).
// Standalone program: writes its line to /output/entry.txt, gate 1 to 140 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY: string = "My Monday started with a 9 AM stand-up that should have been a message and ended with a deploy that should have been a Friday problem.";

const MAX_CHARS: number = 140;
const charCount: number = [...ENTRY].length;
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r")
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: ${charCount} characters, gate allows 1-${MAX_CHARS}, single line`,
  );
}

function verifyEntry(expected: string): void {
  const raw = readFileSync("/output/entry.txt");
  const text = raw.toString("utf8");
  if (raw.length !== Buffer.byteLength(expected, "utf8") || text !== expected) {
    throw new Error(
      `entry mismatch: /output/entry.txt holds ${JSON.stringify(text)} (${raw.length} bytes), expected ${JSON.stringify(expected)} (${Buffer.byteLength(expected, "utf8")} bytes)`,
    );
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
verifyEntry(ENTRY);
process.stdout.write(ENTRY);
