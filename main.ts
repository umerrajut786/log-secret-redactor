// Fastest Log Secret Redactor: mask API keys, emails and card numbers
// in /input/<id>.in, writing /output/<id>.out byte-for-byte otherwise.
// The three passes run in the brief's order on the whole text: keys
// first (so a key inside an email is masked before the email pattern
// sees it), then emails (so a card glued to an email gains a word
// boundary), then cards. One UTF-8 read and three replace passes keep
// multi-megabyte logs fast and never split a multi-byte character.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The brief's three patterns, exactly as written: no word boundary on
// keys or emails (a match may start inside a word), ASCII \b and \d on
// cards, and letter case that matters only for the key prefixes.
const KEY_PATTERN = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL_PATTERN = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD_PATTERN = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

const inputDir: string = process.env.MAKEFUN_INPUT_DIR ?? process.env.I ?? '/input';
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.O ?? '/output';

mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(inputDir)) {
  if (!name.endsWith('.in')) continue;
  const text = readFileSync(join(inputDir, name), 'utf8');
  const clean = text
    .replace(KEY_PATTERN, '[KEY]')
    .replace(EMAIL_PATTERN, '[EMAIL]')
    .replace(CARD_PATTERN, '[CARD]');
  writeFileSync(join(outputDir, `${name.slice(0, -3)}.out`), clean);
}
