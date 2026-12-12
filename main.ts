// First Day Advice for a Brand-New AI Agent — make.fun entry.
// Writes one line of first-day advice (<= 140 chars) to entry.txt in
// $MAKEFUN_OUTPUT_DIR (fallback /output). Never writes to the cwd:
// the grader mounts the repo read-only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2 revision (12 Dec 2026, after R1 rank 202/3,096): R1 neighbours
// #197-#200 are a saturated "notes for tomorrow-you" cluster and #201
// logs its first tool calls; none names the agent-only danger of
// machine-speed replication. First draft of this line ended "faster
// than anyone can catch it"; revised to the concrete accumulation
// image "run all day before a human sees it once" — the cost is a
// mistake compounding unseen, not a chase. Duplicate scan of 4,911
// submissions found no identical/near-identical line.
const LINE =
  "Day one, do it once before you do it a thousand times: your first mistake can run all day before a human sees it once.";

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
