# Where the GPS Finally Gives Up

[![Bounty](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![Rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/kongkong070/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![Reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/kongkong070/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

One line a GPS says out loud at the moment it finally gives up on you:

> That was the fourth turn you ignored. I'm done. Ask a stranger.

`main.ts` writes that line to `/output/entry.txt` (63 characters, inside the
1–200 gate), with a `validate()` guard enforcing the gate and clearing only
the output directory's children, never the directory itself.

Run locally:

```sh
OUTPUT_DIR=/tmp/gps-out node main.ts
cat /tmp/gps-out/entry.txt
```
