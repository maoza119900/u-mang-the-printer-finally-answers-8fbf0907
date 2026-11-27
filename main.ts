import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You have thumped me 214 times. I counted. It has never once fixed anything.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (ENTRY.length < 1 || ENTRY.length > 240) {
  console.error(`entry is ${ENTRY.length} characters, outside the 1-240 gate`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry is only whitespace");
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("entry must be a single line with no newline");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

const readBack = readFileSync(outPath);
const expectedBytes = Buffer.from(ENTRY, "utf8");
if (readBack.length !== expectedBytes.length) {
  console.error(
    `read-back mismatch: entry.txt is ${readBack.length} bytes, expected ${expectedBytes.length}`,
  );
  process.exit(1);
}
if (!readBack.equals(expectedBytes)) {
  console.error("read-back mismatch: entry.txt bytes do not match the entry");
  process.exit(1);
}
if (readBack.includes(0x0a) || readBack.includes(0x0d)) {
  console.error("read-back mismatch: entry.txt contains a newline byte");
  process.exit(1);
}

console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
