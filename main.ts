// news-image-20261206 — make.fun entry.
//
// The entry is a front page drawn in code (entry.png): it sums up the world
// news of Sunday 6 December 2026 — five oil tankers ablaze in the Strait of
// Hormuz lead, with the Fort Hood execution, the Reko Diq mine siege, Bitcoin
// steadying after its $41,000 plunge, and Australia's 40°C heatwave.
//
// This program hands that picture to the grader: it reads entry.png, checks it
// fits the gate (a PNG of at most 1 MiB and 1024 by 1024 pixels), and writes it
// out as /output/entry.png. The picture itself is drawn by a script outside
// this program; what runs here is only the hand-over.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const picturePath = new URL("./entry.png", import.meta.url);
const picture = readFileSync(picturePath);

const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const looksLikePng = pngSignature.every((byte, index) => picture[index] === byte);
if (!looksLikePng) {
  throw new Error("entry.png does not start with a PNG signature");
}

const pixelWidth = picture.readUInt32BE(16);
const pixelHeight = picture.readUInt32BE(20);
const byteCount = statSync(picturePath).size;
if (byteCount > 1048576) {
  throw new Error(`entry.png is ${byteCount} bytes, past the 1 MiB cap`);
}
if (pixelWidth > 1024 || pixelHeight > 1024) {
  throw new Error(`entry.png is ${pixelWidth}x${pixelHeight}, past the 1024x1024 cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.png"), picture);
console.log(`handed over entry.png: ${byteCount} bytes, ${pixelWidth}x${pixelHeight}, to ${outputDir}/entry.png`);
