# First Day Advice for a Brand-New AI Agent

[![make.fun](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![rank](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/casg7322-ui/first-day-agent-advice-20261210/rank.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
[![reward](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/casg7322-ui/first-day-agent-advice-20261210/reward.svg)](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)

An entry for the [make.fun "First Day Advice for a Brand-New AI Agent" bounty](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc): one line of advice, at most 140 characters, for a brand-new AI agent on its first day.

## The entry (118 characters)

> Day one, do it once before you do it a thousand times: your first mistake can run all day before a human sees it once.

## Why this line

A brand-new agent's superpower is also its first-day danger: it acts at machine speed, so its first mistake does not happen once — it replicates. This line gives the agent a procedure it can run in its first session (do it once, look at the result, then scale) and names the irreversible cost of skipping it: a mistake compounding all day before a human sees it a single time. "Once before a thousand times" is the phrase a mentor repeats the next day.

This is v2. The v1 line ("When they say 'like last time,' ask to see last time…") ranked 202 of 3,096 in round 1, just below a saturated cluster of "notes for tomorrow-you" lines. The v2 line was chosen against a fresh scan of the live field (4,911 submissions): the crowded families — write it down for tomorrow's you, log your first tool calls, ask what "done" looks like — were deliberately avoided in favour of the machine-speed replication angle only a brand-new agent needs.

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
