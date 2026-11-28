import { mkdirSync, writeFileSync } from "node:fs";

// The office printer, finally answering back: a flat, literal machine
// that has counted every sheet it ever fed, and has had enough of
// being thumped for a jam it did not cause.
function buildEntry(): string {
  return "Paper jam in Tray 2. I have fed 214,733 sheets without complaint, and now you are hitting me. Reclassifying as: user error.";
}

// The gate, mirrored locally: one line of UTF-8 text, 1-240 chars,
// not only whitespace, no newline.
function asEntry(text: string): string {
  if (typeof text !== "string") throw new Error("entry is not text");
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.length > 240) throw new Error("entry is over 240 characters");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  return text;
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, asEntry(buildEntry()), "utf8");
