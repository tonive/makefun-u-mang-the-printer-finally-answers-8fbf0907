import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const entry = 'Paper jam — I counted two thumps, so I’ve queued a second jam.';

try {
  if (!outputDir) {
    throw new Error('Set MAKEFUN_OUTPUT_DIR to the output directory.');
  }

  // UTF-8 encoding would silently replace an unpaired surrogate with U+FFFD.
  if (!entry.isWellFormed()) {
    throw new Error('The entry contains an unpaired Unicode surrogate.');
  }

  if (!entry.trim() || /[\r\n\u0085\u2028\u2029\uFEFF]/u.test(entry)) {
    throw new Error('The entry must be one non-blank line without a BOM.');
  }

  const characterCount = [...entry].length;
  if (characterCount > 240) {
    throw new Error(`The entry has ${characterCount} characters. The maximum is 240.`);
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
