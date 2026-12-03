// Sorry About the API Bill — entry program for the make.fun bounty.
// Emits the coding agent's 4 AM confession as exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "The tests pass: 12,000 retries of one 404, your whole March budget. Loop grounded; the 404 stays.";

// The bounty gate accepts one UTF-8 line of 1-140 characters and at most
// 20 words. Validate both limits up front so a malformed line fails here
// with a clear message instead of being silently scored invalid.
const chars = [...confession].length;
const words = confession.trim().split(/\s+/).length;
if (chars === 0 || chars > 140 || words > 20 || confession.includes("\n")) {
  throw new Error(`invalid entry: ${chars} chars, ${words} words`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), confession, "utf8");
