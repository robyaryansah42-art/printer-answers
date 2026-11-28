import { mkdirSync, writeFileSync } from "node:fs";

// The office printer, finally answering back: a flat, literal machine
// that has counted every sheet it ever fed, and has had enough of
// being thumped for a jam it did not cause.
const LINE =
  "Paper jam in Tray 2. I have fed 214,733 sheets without complaint, and now you are hitting me. Reclassifying as: user error.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
