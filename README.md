# First Day Advice for a Brand-New AI Agent

A make.fun entry for `u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc`
(program/v1, one-liner).

`main.ts` writes a single line of advice for a brand-new AI agent on its first
day into `/output/entry.txt`:

> New agent, day one: keep a receipt for every assumption you act on — what you guessed, why, and what would prove you wrong.

The line is 123 characters, inside the 1–140 gate. It is deterministic: the
same bytes on every run, with no randomness, no clock, no network and no
input files.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
