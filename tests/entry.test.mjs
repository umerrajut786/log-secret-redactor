import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
function run(input) {
  const inDir = mkdtempSync(join(tmpdir(), 'in-'));
  const outDir = mkdtempSync(join(tmpdir(), 'out-'));
  writeFileSync(join(inDir, 'case.in'), input);
  const r = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_INPUT_DIR: inDir, MAKEFUN_OUTPUT_DIR: outDir }, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  return readFileSync(join(outDir, 'case.out'), 'utf8');
}
test('brief sample, no trailing newline added', () => {
  assert.equal(
    run('user=alice@example.com token=sk_live_abcdefgh12345678 card=4532-1111-2222-3333 ok=200'),
    'user=[EMAIL] token=[KEY] card=[CARD] ok=200',
  );
});
test('order and edges: key in a word, key in an email, card after email, CRLF kept', () => {
  assert.equal(run('disk_usage_bytes_total=91\r\n'), 'di[KEY]=91\r\n');
  assert.equal(run('john.sk_abcdefghijklmnop@corp.com'), 'john.[KEY]@corp.com');
  assert.equal(run('alice@example.com4532111122223333'), '[EMAIL][CARD]');
  assert.equal(run('a@b.co1 and SK_UPPERCASE_IS_NOT_A_KEY sk_short'), '[EMAIL]1 and SK_UPPERCASE_IS_NOT_A_KEY sk_short');
  assert.equal(run('x4532111122223333 4532-1111 2222-3333'), 'x4532111122223333 [CARD]');
  assert.equal(run('\n\r\n\n'), '\n\r\n\n');
});
