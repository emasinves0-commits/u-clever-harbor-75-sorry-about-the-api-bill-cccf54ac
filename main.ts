// Sorry About the API Bill — entry program.
// Writes the agent's one-line apology to entry.txt in the output directory.

const confession =
  "I burned March's budget retrying one typo 12,000 times. This apology is retry 12,001. Revert me at nine.";

// Self-check against the sealed gate before writing: 1–140 characters,
// at most 20 words, never blank. Fail loudly rather than ship an invalid line.
const wordCount = confession.trim().split(/\s+/).length;
if (confession.length < 1 || confession.length > 140 || wordCount > 20) {
  throw new Error(
    `confession fails gate: ${confession.length} chars, ${wordCount} words`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

await Bun.write(outPath, confession);

// Read back and confirm the file on disk is byte-identical to the confession.
const written = await Bun.file(outPath).text();
if (written !== confession) {
  throw new Error("entry.txt does not match confession after write");
}
console.log(`wrote ${confession.length} chars (${wordCount} words) to ${outPath}`);
