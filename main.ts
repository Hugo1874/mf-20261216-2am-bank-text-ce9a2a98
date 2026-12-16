import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.argv[2] ?? "/output";
const message =
  '2:14 A.M. — $47.83 at "Midnight Comfort Co." Your account has stopped asking if you’re okay and started looking at apartments.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, message, "utf8");
