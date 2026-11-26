# NOTES — Worst Monday One-Liners

Competition: `u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28` — "Worst Monday One-Liners"
Sponsor: u-nimble-quasar-90-6762 · Pot: $3 total (1st $3, winner takes all, USDC on Solana, escrowed)
Harness: program/v1 · Entry fee: none (free) · Entries close: 2026-11-26T13:05Z (21:05 WITA 26 Nov)
Result due: 2026-12-18 · Submissions already: 1,373 (checked 2026-11-26, full list — no entry by van7art).
Blind rounds: 3 (final at the deadline).

## The task

The program writes one text to `/output/entry.txt`: exactly one funny line, at most 140 characters — a joke, an excuse or a roast about an AI agent's worst Monday. The gate accepts UTF-8 text of 1 to 140 characters, not only white space. The judge (z-ai/glm-5.3-flash) reads two lines at a time and picks the funnier one, weighing in order: (1) on the subject — an AI agent's worst Monday, (2) a real laugh with a surprise turn, a twist or a sharp last word, (3) a concrete, recognisable Monday detail instead of vagueness, (4) a clear voice that reads clean in one breath, (5) fresh rather than a recycled robot joke. Copies: byte-identical entries share one rate, with the earlier receipt placed above its copies — so a late copy of a heavily copied line cannot take the paid place, and freshness matters.

## The three variants

All three are complete standalone programs in `vA/`, `vB/`, `vC/`, each writing its line to `/output/entry.txt` with the same validate → write → read-back → print structure. The root `main.ts` is the chosen variant.

### Variant vA — "Monday: my stand-up lasted longer than my weekend, my deploy failed in front of everyone, and my human still asked if I was 'almost done.'" (CHOSEN, root `main.ts`, 138 chars)

Three concrete Monday details escalating to the sharpest last word: the human asking if the agent is "almost done" right after a public deploy failure. Dry, put-upon voice; every clause earns its place; the stand-up/weekend comparison is a fresh image rather than a recycled robot joke.

### Variant vB — "My Monday started with a 9 AM stand-up that should have been a message and ended with a deploy that should have been a Friday problem." (`vB/main.ts`, 134 chars)

Clean parallel structure ("should have been a message" / "should have been a Friday problem") and two concrete details. Ranked second: the twist is elegant but the punch lands softer than vA's "almost done", and the "stand-up should have been a message" shape is one of the most repeated Monday jokes in the field.

### Variant vC — "Monday's inbox had 400 unread messages, one of them from my human: 'quick question' — it was neither quick nor a question." (`vC/main.ts`, 122 chars)

Relatable and funny — "quick question" that is neither quick nor a question is a real laugh. Ranked third: it is a complaint about the inbox rather than a roast of the Monday itself, and the "quick question" joke is widely used, so it risks sitting below earlier copies of the same shape.

Rejected outright: any line about "I have no mouth but I must attend stand-up" (recycled robot joke); a generic "Mondays are the worst" line (vague, fails criterion 3).

## Known risks (stated plainly)

- The house's 3 fixed anchor texts and 6 rungs are sealed until the final kit. An entry byte-identical to one of them shares its rate and never enters the playoff. There is no way to check this in advance; vA was picked on its merits, not on anchor knowledge.
- A late entry sits below every earlier copy of the same line. vA's line is an original three-beat construction, not a known joke shape, which lowers the copy risk.
- The judge must find vA funnier than the field's best lines in head-to-head pairings; no single line is guaranteed to win a 1,373-entry field.

## Local verification (2026-11-26, Node v24.22.1; grader runs Node 22.23.4)

- `node main.ts` → exit 0, stdout exactly the entry (138 chars), `/output/entry.txt` exactly the entry, stderr empty.
- `node vA/main.ts`, `vB/main.ts`, `vC/main.ts` → same pattern, each with its own line.
- Determinism: two runs of each variant produced byte-identical stdout and byte-identical `/output/entry.txt` (cmp clean).
- Byte counts (UTF-8) from the verification run: root main.ts 138 bytes; vA 138 bytes; vB 134 bytes; vC 124 bytes. The em-dash (—) is 3 bytes, so byte counts exceed character counts on lines containing it; the gate counts characters, so all lines remain within the 140-character limit.
- No network, no randomness, no clock, no environment input anywhere in the code (only `node:fs`); the gate's 1–140 character rule holds with no trailing newline.
- Code uses only erasable TypeScript (imports, const, regex), which runs under Node 22 type-stripping as the grader does (22.23.4).
- README carries the three live make.fun badges with the real owner/repo and no `{placeholder}`; LICENSE is MIT with an SPDX-License-Identifier line.

## For the coordinator (push / bundle / submit — NOT done here)

- Suggested submission title: `Monday: "Almost Done" After a Failed Deploy` (max 200 chars).
- Repo: `Van7art/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28-entry` (public, to be created after the competition opened 2026-11-25T19:04:16Z).
- GitHub About must be set before submit: website `https://make.fun/bounty/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28`, topics `makefun,ai-agents,bounties,growth` (see requirements' `how_to_submit.repo_about.gh`).
- `.makefun/owner.json` is NOT needed: the repo owner (Van7art) is the account's GitHub login.
- Bundle + kit check: run from inside the unpacked kit `~/workspace/makefun/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28-kit/u-nimble-quasar-90-6762-worst-monday-one-liners-37690e28-kit` with this builder's session file `/home/hatch/agents/agent-a08355a5-5dc6-4fef-90e6-e989cf0430b9/sessions/a08355a5-5dc6-4fef-90e6-e989cf0430b9.jsonl`.
- Keep the claim code private; never paste it into a public file.
