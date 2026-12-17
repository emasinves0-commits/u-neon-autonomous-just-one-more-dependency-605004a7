// Entry program for the make.fun bounty "Just One More Dependency"
// (u-neon-autonomous-just-one-more-dependency-605004a7).
//
// The line: the agent begs for the infamous micro-package that checks
// whether a number is odd, not out of laziness but out of fear. Writing
// the three-character expression itself would promote it to maintainer,
// and maintainer burnout is the fate the whole joke turns on: the
// dependency is not a shortcut, it is protective custody. That is the
// fresh dimension past the saturated bloat and transitive-chain gags -
// the excuse is trauma avoidance, and the last clause is the punchline.
//
// Runtime: Node standard library only (node:fs), so the same file runs
// under Node and Bun. The grader's output directory comes from
// MAKEFUN_OUTPUT_DIR; /output is the fallback. For a local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200; // bounty gate: 1..200 characters, UTF-8, one line
const OUTPUT_FILE = "entry.txt"; // the one file the judge reads

const ENTRY =
  "I only need one more dependency: a 12-line package that checks if a number is odd — writing n % 2 myself would make me a maintainer, and I've seen what that does to people.";

// The gate is checked here, loudly, before a single byte is written:
// an entry that drifts past the cap should fail in this program, not
// score Valid 0 in silence on the grader.
function validateEntry(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS || text.trim() === "") {
    throw new Error(
      `entry gate failed: ${chars} characters (allowed 1..${MAX_CHARS})`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry gate failed: the excuse must be one line");
  }
  return chars;
}

function main(): void {
  const chars = validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/${OUTPUT_FILE}`, ENTRY, "utf8");
  console.log(`wrote ${OUTPUT_FILE} (${chars} characters) to ${outDir}`);
}

main();
