import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const entry = 'Paper jam — I counted two thumps, so I’ve queued a second jam.';

try {
  if (!outputDir) {
    throw new Error('Set MAKEFUN_OUTPUT_DIR to the output directory.');
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
