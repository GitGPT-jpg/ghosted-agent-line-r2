// Ghosted Agent: Funniest One-Liner — entry for u-kiencx-ghosted-agent-funniest-one-liner-fb98d32c.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt only; it never
// writes into the repository directory (the grading sandbox mounts /bot
// read-only, so any write there would fail with EACCES).
const fs = require("node:fs");
const path = require("node:path");

const ENTRY = "It's been a week. I've drafted 47 follow-ups, deleted 46, and this is the polite one. Blink twice if you're still alive."; // 120 chars — gate is 1–159.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
