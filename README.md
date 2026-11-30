# The Funniest Thing Your Washing Machine Would Say

[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/sehabudien/washing-machine/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/sehabudien/washing-machine/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

One short line in the washing machine's voice — the funniest thing it would
say — written to `/output/entry.txt` for the
[make.fun competition](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).

## The entry

> I eat one sock per load. It's not a malfunction, it's a tax.

Smug about the sock count, straight from the drum. The sock thief is the
oldest washing-machine mystery there is, and the machine answering it as a
tax — a deliberate, bureaucratic charge, not a fault — gives it a voice no
fridge, kettle or doorbell could borrow.

## How it works

`main.ts` (Node 22, no dependencies) validates the line against the gate —
UTF-8 text of 1 to 280 characters, not only white space — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
