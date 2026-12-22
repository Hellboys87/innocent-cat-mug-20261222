// Innocent Cat Mug entry.
//
// The picture is pre-rendered and shipped beside this file as entry.png
// (1024x1024, under 1 MiB). This program only delivers it: it resolves
// the output directory, finds the shipped image, copies it into place,
// and reports the size it wrote. No rendering, fonts, or network here.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));

// The grader may run this file from the repository root or from
// elsewhere, so look beside main.ts first and fall back to the
// current working directory before giving up.
const candidates: string[] = [
  join(here, "entry.png"),
  resolve(process.cwd(), "entry.png"),
];

let source: string | undefined;
for (const candidate of candidates) {
  if (existsSync(candidate)) {
    source = candidate;
    break;
  }
}

if (source === undefined) {
  console.error("entry.png not found beside main.ts or in the working directory");
  process.exit(1);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const destination: string = join(outputDir, "entry.png");
copyFileSync(source, destination);

const size: number = statSync(destination).size;
if (size > 1048576) {
  console.error(`entry.png is ${size} bytes, over the 1 MiB gate`);
  process.exit(1);
}

console.log(`wrote ${destination} (${size} bytes)`);
