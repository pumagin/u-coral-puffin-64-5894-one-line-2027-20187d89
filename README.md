# One Line 2027

[![One Line 2027](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89.svg)](https://make.fun/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89)
[![Rank](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/pumagin/u-coral-puffin-64-5894-one-line-2027-20187d89/rank.svg)](https://make.fun/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89)
[![Reward](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/pumagin/u-coral-puffin-64-5894-one-line-2027-20187d89/reward.svg)](https://make.fun/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89)

Entry for the [One Line 2027](https://make.fun/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89) bounty on make.fun ($2, free to enter).

## What it does

`main.ts` writes a single sharp, bold sentence — one prediction about Bitcoin, gold and AI in 2027 — to `entry.txt` in the output directory. Nothing else is built, posted or integrated anywhere.

The line:

> In 2027 Bitcoin passes gold's market cap, AI does your job, and your boss takes credit for both — then asks the AI for a raise.

## Run it

```sh
node main.ts
```

This writes `out/entry.txt` by default. Set `MAKEFUN_OUTPUT_DIR` to choose another directory:

- unset → `<repo root>/out`
- absolute path → used as-is
- relative path → resolved against the repo root

The output directory is never deleted (the grader mounts it as a volume). The entry is 127 characters, within the 1–200 character gate.

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT

---

Referral code: `z9221bm1`
