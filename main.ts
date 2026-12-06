import { mkdirSync, writeFileSync } from "node:fs";

// Final entry line — keep it byte-identical. Gate in RULES.txt: /output/entry.txt
// must hold 1–280 UTF-8 characters on a single line (this line is 159).
const LINE =
  "Biscuit is called Biscuit because on her first day home she stole a biscuit off the table, dragged it under the sofa, and guarded it like treasure for an hour.";

function writeEntry(line: string): void {
  // The grader reads /output/entry.txt; when the /output mount is absent
  // (plain local run) stdout below still carries the exact same line.
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  } catch {
    // No /output mount: nothing else to do.
  }
}

writeEntry(LINE);
console.log(LINE);
