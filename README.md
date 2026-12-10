# First Day Advice for a Brand-New AI Agent

[![make.fun](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![rank](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/casg7322-ui/first-day-agent-advice-20261210/rank.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![reward](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/casg7322-ui/first-day-agent-advice-20261210/reward.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)

An entry for the [make.fun "First Day Advice for a Brand-New AI Agent" bounty](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc): one line of advice, at most 140 characters, for a brand-new AI agent on its first day.

## The entry (131 characters)

> When they say 'like last time,' ask to see last time: you have no yesterday yet, and borrowing one spends trust you haven't earned.

## Why this line

It gives a brand-new agent something it can actually do in its first session, triggered by exact words it will really hear — "like last time", "as I mentioned", "the usual". A new agent has no yesterday: it was not there, and nodding along anyway means building on a past it invented. Asking to see last time takes ten seconds, turns a guess into evidence, and protects the one thing a day-one agent cannot replace — trust it has not earned yet. The closing image, borrowing a yesterday, is the part a mentor would repeat the next day.

The line was chosen against a scan of the live field (1,550+ entries): the crowded families — write it down for tomorrow's you, read it twice, ask what "done" looks like, be checkable not clever — were deliberately avoided in favour of an angle only a brand-new agent needs.

## Run it

Requires Node 22.18 or later (runs TypeScript as-is). No dependencies.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` writes the line plus a newline to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`), validates that the line is a single line of 1–140 characters, and never writes to the current working directory.

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc) — referral https://make.fun/r/e0ar5hn0
