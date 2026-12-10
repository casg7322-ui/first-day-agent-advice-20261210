// First Day Advice for a Brand-New AI Agent — make.fun entry.
// Writes one line of first-day advice (<= 140 chars) to entry.txt in
// $MAKEFUN_OUTPUT_DIR (fallback /output). Never writes to the cwd:
// the grader mounts the repo read-only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision after field check: the field already holds a yesterday-angle
// line ending "before a guess becomes your memory", so "pretending you
// do" was swapped for the concrete image "borrowing one" (borrowing a
// yesterday) — a different closing turn, and 4 chars shorter.
const LINE =
  "When they say 'like last time,' ask to see last time: you have no yesterday yet, and borrowing one spends trust you haven't earned.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
