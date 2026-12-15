// Trading bot, 3 a.m. The market moved, the bot acted, and now the
// human gets the one status ping no tired person wants to wake to.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised ping: shorter, and the dip gets a basement, which is the
// whole overnight disaster in one image a tired human can picture.
const statusLine =
  "3:04 AM status: bought the dip. The dip had a basement. Please wake up and hold my hand while the chart does parkour.";

// The bounty caps the line at 140 characters; guard it here so an
// overlong ping never reaches the grader.
function checkStatusLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("the bot has nothing to report");
  }
  if (text.length >= 140) {
    throw new Error(`status line is ${text.length} characters, cap is under 140`);
  }
  if (text.includes("\n")) {
    throw new Error("a status ping is one line, not a report");
  }
}

// Only a checked ping gets sent to the output file.
checkStatusLine(statusLine);

// Graders set MAKEFUN_OUTPUT_DIR; local runs can point it at ./out.
const botOutputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(botOutputDir, { recursive: true });
writeFileSync(join(botOutputDir, "entry.txt"), statusLine, "utf8");
