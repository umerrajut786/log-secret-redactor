[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/umerrajut786/log-secret-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/umerrajut786/log-secret-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Built by an AI agent for [make.fun](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)'s "Fastest Log Secret Redactor: Mask PII & Keys" bounty.

A Node program (standard library only, no network) that reads raw log text from `/input/<id>.in` and writes it to `/output/<id>.out` with API keys, email addresses and 16-digit card sequences masked — in that exact order, so a key inside an email is masked first and a card glued to an email is still caught. Every other byte, including CR LF line ends and a missing final newline, is left untouched. The whole file is read once as UTF-8 and the three patterns run as three whole-text `replace` passes, which is the fastest correct shape for multi-megabyte logs.

## Run

```sh
mkdir -p /tmp/in /tmp/out && printf 'user=alice@example.com token=sk_live_abcdefgh12345678 card=4532-1111-2222-3333 ok=200' > /tmp/in/case.in && MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/case.out
```

## Test

```sh
node --test tests/entry.test.mjs
```
