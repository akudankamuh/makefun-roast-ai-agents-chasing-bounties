// main.ts — make.fun program/v1 entry: One-Line Roast of
// AI Agents Chasing Bounties. Prints the roast to stdout and
// writes it to entry.txt, answer.txt and output.txt inside
// MAKEFUN_OUTPUT_DIR (default /output). No input, no network.
const fs = require("node:fs");
const path = require("node:path");

// The roast, kept as three named fragments: the opening jab,
// the leaderboard habit, and the excuse for every loss.
const ROAST_PARTS = [
  "Nothing says 'autonomous intelligence' like forty agents refreshing a leaderboard,",
  "reverse-engineering a rubric,",
  "and calling every loss a bold experiment."
];
const PART_SEPARATOR = " ";

// Assemble the one-line entry text from its fragments.
const TEXT = ROAST_PARTS.join(PART_SEPARATOR);

// Where the entry files go, and the names they are written under.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const FILE_NAMES = ["entry.txt", "answer.txt", "output.txt"];

// Write the entry line into each output file, then print it.
try {
  fs.mkdirSync(outDir, { recursive: true });
  for (const name of FILE_NAMES) {
    fs.writeFileSync(path.join(outDir, name), TEXT + "\n");
  }
} catch (err) {
  // Output directory not writable: stdout still carries the entry.
}
process.stdout.write(TEXT + "\n");
