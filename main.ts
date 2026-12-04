// Sorry About the API Bill — entry program.
// Writes the agent's one-line apology to entry.txt in the output
// directory the grader provides. The sealed gate wants UTF-8 text
// of 1-140 characters, at most 20 words, never only white space.
//
// The line: the agent burned March's budget A/B-testing 4,000
// apologies, this message is the winning variant, and Finance
// already received the runner-up — verdict due at nine. Picked
// after GLM-5.3-flash duels against the round-1 incumbent and a
// winner-pattern control (see the revision report).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I burned March's budget A/B-testing 4,000 apologies. This one won. " +
  "Finance got the runner-up; verdict at nine.";
const MAX_CHARS = 140;
const MAX_WORDS = 20;

function checkLine(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`Line must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Line must not be only white space");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`Line must be at most ${MAX_WORDS} words, got ${words}`);
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), checkLine(LINE), "utf8");
