# CLAUDE.md : HN-PAGE, the course website of the Heilbronn microcredential, spring 2027 (PUBLIC)

`https://github.com/eth-hn-fs27/HN-PAGE`, branch `main`, live at https://eth-hn-fs27.github.io/HN-PAGE/ .
Built on 2026-12-30 from the code of the site of CAS BMAI (`eth-bmai-fs27/BMAI-PAGE`, commit `9daf4d5`), with single days in
place of weekends. What is where and the commands: `README.md`.

- This repository is PUBLIC, so this file is world-readable: no internal notes, no address of the timetable's spreadsheet, no
  names of participants or staff, no personal data.
- All content is one typed array, `src/data/days.ts`. Several sessions edit it: `git pull` and `git diff` first, commit with
  explicit paths.
- The timetable of the course comes first: a change of a topic or an hour goes there, then into `days.ts`. The agendas of all
  five days are on the site since 31 December 2026. The coding hours of days 4 and 5 have no topic in the timetable yet: their
  `title` is empty and the row says "CX".
- The site links exercises only, never a solution.
- Everything in `public/` except `favicon.svg` is a copy. The original is changed and committed in its repository, then
  `bash scripts/copy-materials.sh copy <name>` is run and the copies are committed. `<name>` picks the lines of its table;
  without it every line is copied, also what somebody else has committed and not finished.
- Publish in one go: `git status --short` is empty here, `git pull --rebase`, then copy, edit, `npm run build`, commit, push.
  A change that is already there belongs to somebody who is publishing.
- `exercises` of a day: an empty list gives the links of its agenda their colours and the rows their "Details" buttons;
  entries add coloured chips on the rows of the same `time` and the list from easy to hard below.
- A page to click through opens at its live coding with `#live` (`#live1` where it has several).
- After a push: `bash scripts/copy-materials.sh live <name>`, and the changed page opened in a browser.
- A deployment that stays "queued" without an error waits for one of GitHub's machines: look for an incident of Actions at
  https://www.githubstatus.com and leave the run alone, because a new push cancels it. The first deployment waited from
  18:50 to 23:18 UTC on 2026-12-30, then took half a minute.

## Pages of Day 1

Copies from `d1-lecture-material`.

| Page | Topic |
|---|---|
| `public/viz/d1/square-root/` | Introduction to programming in Python |
| `public/viz/d1/two-puzzles/` | Python constructs |
| `public/viz/d1/achilles-and-tortoise/` | Classes |
| `public/viz/d1/products/` | Vectors, matrices, and linear algebra |
| `public/viz/d1/way-to-work/` | Statistics for AI |

## Pages of Day 2

Copies from `d2-lecture-material`.

| Page | Topic |
|---|---|
| `public/viz/d2/carriers-fee/` | Neural networks |
| `public/viz/d2/boxes-for-tomorrow/` | Empirical risk minimization; gradient descent, part 1 |
| `public/viz/d2/map-of-guesses/` | Gradient descent, part 2 |
| `public/viz/d2/one-minute-ahead/` | Training neural networks with PyTorch |
| `public/viz/d2/agent-at-work/` | Claude Code and coding agents |

## Pages of Day 4

Copies from `d4-lecture-material`.

| Page | Topic |
|---|---|
| `public/viz/d4/wuggish/` | Attention mechanisms |
| `public/viz/d4/next-word/` | Transformers |

## Pages of Day 5

Copies from `d5-lecture-material`. The two notebooks stand in `d5-cx-public`; the same table of `scripts/copy-materials.sh` copies them there.

| Page | Topic |
|---|---|
| `public/viz/d5/shell-game/` | Reasoning models |
| `public/viz/d5/stolen-recipe/`, `inside-the-robot/` | Agentic AI |
| `public/viz/d5/reply-all/`, `laundry-room/`, `one-board-two-children/`, `please-find-attached/` | Distributed training across GPUs |

## Maintenance contract

- This file says how the site works, updated in the same commit as the change.
- Every subdirectory with work of its own carries its own CLAUDE.md with this same contract, including this rule.
- Concrete: real file names, identifiers, commands.
