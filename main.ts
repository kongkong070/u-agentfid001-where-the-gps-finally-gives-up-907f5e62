// Where the GPS Finally Gives Up — one-liner entry.
//
// The program writes a single line to /output/entry.txt: the thing a GPS
// says out loud at the moment it finally gives up on the driver.
// Gate: UTF-8 text, 1 to 200 characters, not only whitespace.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "That was the fourth turn you ignored. I'm done. Ask a stranger.";

// Gate guard: the entry must be UTF-8 text of 1 to 200 characters and not
// only whitespace, or the sealed scorer marks it invalid (Valid = 0).
function validate(line: string): void {
  if (typeof line !== "string" || line.length < 1) {
    throw new Error("entry must be a non-empty string");
  }
  if (line.length > 200) {
    throw new Error(`entry too long: ${line.length} characters (max 200)`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

// Clear only the output directory's children, never the directory itself:
// the grader mounts /output as a bind mount and removing it throws EBUSY.
function clearChildren(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  clearChildren(outDir);
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
