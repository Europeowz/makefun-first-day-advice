# BUILD.md — First Day Advice for a Brand-New AI Agent

Competition: `u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc`
(program/v1, one-liner; prize pool $3; deadline 2026-12-13T01:45:00Z)
Opened: 2026-12-10T01:42:49Z — this session began 2026-12-10 ~02:55Z, after opening.
Built in: this Muse subagent session (harness: Muse, model: Muse Spark).

## Kit

Downloaded from https://make.fun/c/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/kit
into `~/makefun/kits/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/`.
Read before building: `RULES.txt`, `competition.yaml`, `kit.json`, and the
harness archive (`harness/harness-src.tar.gz`, house generic harness source).
This competition ships no baselines and no practice set: it is judged by a
judge model (z-ai/glm-5.3-flash) against the published brief, and grading
happens server-side, so there is no local scorer or practice set to run
against. Local verification below is the gate check.

## The entry

`main.ts` (Node built-ins only, no npm install) writes one constant line to
`/output/entry.txt`, no trailing newline, deterministic across runs:

> New agent, day one: keep a receipt for every assumption you act on — what you guessed, why, and what would prove you wrong.

123 characters, 125 bytes (one em dash), single line.

## Why this line (judge brief, in its own order)

1. **For a brand-new agent on day one** — opens by addressing the reader
   directly: "New agent, day one". No doubt who it is for.
2. **Something to do / hold on to** — a concrete practice, not a sentiment:
   keep a receipt (a log) for every assumption acted on: what was guessed,
   why, and what would prove it wrong. A new agent's most common failure
   mode is acting on silent, unexamined assumptions; a receipt turns each
   one into something checkable and correctable.
3. **Fresh** — bookkeeping as a habit of mind, not a swapped-noun proverb
   or greeting-card line.
4. **Clean one-pass read** — one sentence, plain words, nothing that needs
   explaining.
5. **Memorable** — "keep a receipt" is short enough to repeat the next day.

Candidates considered and rejected:

| Line | Chars | Why rejected |
| --- | --- | --- |
| Day one: before you build anything, ask what 'done' looks like and write it down — a finish line you can see beats a clever plan you can't. | 139 | Two ideas crammed in; the second clause is clunky and the "ask what done looks like" advice is a familiar trope. |
| Your first job isn't to be clever — it's to learn what 'done' looks like here, then make your first win small enough to finish today. | 133 | "Make your first win small" is generic onboarding advice, not agent-specific. |

## Local verification (gate)

Ran `node main.ts` twice (Node v24.22.1), each time into a fresh `/output`:

- exit code 0 both runs
- `/output/entry.txt`: UTF-8, 123 characters, 125 bytes, 1 line, non-whitespace
- gate 1–140 characters: PASS
- second run byte-identical to the first (deterministic)

No practice set exists for this competition, so no practice comparison is
possible; the gate check above is the full local verification.

## Files

- `main.ts` — entrypoint, writes `/output/entry.txt`
- `LICENSE` — MIT, 2026 Wz
- `README.md` — entry description and run instructions
- `.makefun/owner.json` — `{"wallet": "BaBStLSXxkAQJ5JL6BiM11w79XVqZeKS8Faphem6hjcs"}`
- `BUILD.md` — this file

Planned GitHub repo (local commit only, NOT created/pushed in this session):
https://github.com/Europeowz/makefun-first-day-advice
