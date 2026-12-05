// Apology for the API bill — one-line entry writer.
// Runtime-agnostic: uses node:fs only, so it runs under both bun and node.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I burned March's budget retrying one typo 12,000 times. This apology is retry 12,001. Revert me at nine.";

function checkGate(text: string): void {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: character count ${chars} outside 1-140`);
  }
  if (words > 20) {
    throw new Error(`gate: word count ${words} exceeds 20`);
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function main(): void {
  checkGate(ENTRY);
  if (ENTRY.includes("\n")) {
    throw new Error("gate: entry must be a single line");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the entry text");
  }
  console.log(`wrote ${target} (${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
}

main();
