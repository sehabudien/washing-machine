# AGENT.md — washing-machine entry

Competition: The Funniest Thing Your Washing Machine Would Say
Slug: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
Prize: $2, 1st place only. Deadline: Wed 2 Dec 2026 22:40 WIB
  (2026-12-02T15:40:00Z). Blind rounds, 3 rounds, final at deadline.
Entrant: @sehabudien.

## Entry

`main.ts` writes exactly one line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`):

> I eat one sock per load. It's not a malfunction, it's a tax.

60 characters — inside the gate (UTF-8, 1–280 chars, not only whitespace).

## Run / verify

```sh
cd ~/workspace/makefun/washing-machine-src
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22 required (TypeScript runs as-is on 22.6+; the grader runs 22.23.4).
No dependencies, no network, no secrets.

## Transcript gate (verified from RULES.txt)

Standard Muse transcripts — NOT Freebuff-only, no sealed/"never --bundle"
restriction. Thresholds: min 5 assistant turns, min 30% authored lines
(thinking_reproduces), min 2 file writes for the entrypoint
(thinking_revised). This session was built over several turns with a
revision pass on main.ts after the first verified run.

## Wiring notes for the parent

- Do NOT run kit init here (fails on drand timeouts in this environment);
  hand-build the anchor as for the other one-liners.
- README badges assume repo `sehabudien/washing-machine` — confirm or
  adjust the repo name in README.md before pushing.
- Repo must be created after the competition opened (2026-11-30T15:39:59Z)
  and carry `.makefun/owner.json` naming a wallet on the account (or be
  owned by the linked GitHub login).
