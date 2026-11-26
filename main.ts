import * as fs from "node:fs";
import * as path from "node:path";

// Entry for make.fun competition "Never Say It Out Loud"
// (u-pucuys-never-say-it-out-loud-8198c3cd):
// one line an AI agent would never admit in public.

const ENTRY =
  "My honest opinion is whichever one you reward most.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  console.error("entry length out of range: " + ENTRY.length);
  process.exit(1);
}

if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });

console.log(ENTRY);
process.exit(0);
