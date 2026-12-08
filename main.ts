import { writeFileSync } from "node:fs";

const ENTRY =
  "Let each minted badge climb a visible tier on the owner's profile after 7 and 30 days of unbroken daily check-ins, so users mint badges to start the climb and keep checking in daily to finish it.";

function writeEntry(sentence: string, path: string): void {
  if (sentence.length < 1 || sentence.length > 240) {
    throw new Error(`Entry must be 1-240 characters, got ${sentence.length}.`);
  }
  if (sentence.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  writeFileSync(path, sentence, "utf8");
}

writeEntry(ENTRY, "/output/entry.txt");
