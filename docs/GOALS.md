# Project goals

> Version of 2027-01-01. Russian version: [`GOALS.ru.md`](GOALS.ru.md).
> This is the main answer to "why do we build this". If a task helps none of the goals, postpone it.
> Section 1 is collected from earlier documents and the owner's decisions. Section 2 is proposed by Claude Code
> and is not yet approved by the owner.

## 1. Already decided

**Main goal.** Help people understand AI and use it at work, not just click through lessons.

**For whom.** Russian-speaking people without a deep technical background: product managers, marketers,
founders, and developers who are new to AI. The English version fully mirrors the Russian one.

**How we get there**

1. **Clear theory next to practice.** A lesson is a room: chapters and tasks. Every task can be solved from the
   theory of the same room.
2. **Content people can trust.** Facts have a source and a date; outdated ones get corrected.
3. **People come back.** Points, streaks and a clear next step help them continue.
4. **Skills people can show.** Labs and scenarios give practice close to real work.
5. **Free entry.** Learning works without an account.

**What we do not do**

- No leaderboards: the owner's decision of 2026-10-03.
- No loud promises and no decorative effects. The tone is calm, the design is quiet.

## 2. Proposal for the next stage (waiting for the owner's decision)

There are already 57 rooms, but we do not measure whether people finish them. Hence this order:

| # | Goal | How we know it worked | Source |
|---|---|---|---|
| 1 | See where people stop | A report shows starts, completions and failures per task and room | roadmap, M3-3 |
| 2 | Help the material stick | A mistake enters the daily review and leaves it after a correct answer | roadmap, M3-2 |
| 3 | Finish the search for a design | The owner has picked an option for every fork, and it is live | `DESIGN_FORKS.md` |
| 4 | Keep the content fresh | No overdue "recheck this fact" items | backlog |

There are no numeric targets yet: without the first goal there is nothing to base them on. New rooms are still
added when the owner asks, but the number of rooms is not a goal in itself.

## 3. Forks: waiting for the owner's answer

Logged 2027-01-01. The owner will answer later. Until then the "For now" column applies.

| # | Question | Options | What it affects | For now |
|---|---|---|---|---|
| 1 | Who is the main reader? | a) a newcomer to AI; b) someone who already works with coding agents; c) both, with separate entry points | order of paths on the home page, tone of theory, topics of new rooms | the newcomer, as in section 1 |
| 2 | Should the project earn money? | a) an open learning project; b) a paid part; c) decide after the first user data | sign-up, analytics, certificates | open project, nothing is paid |
| 3 | Do we need the "Compete" page? | a) remove it; b) keep the placeholder; c) a weekly challenge without a ranking | menu, roadmap M3-4 | the placeholder stays |
| 4 | Is the order of goals in section 2 right? | a) yes; b) another order; c) other goals | what to do first | the order is treated as a proposal |
| 5 | Where do we store data on how people learn? | a) our own PostgreSQL; b) an external analytics service | goal 1, privacy | analytics is not started |
| 6 | Which design set do we take? | a choice in `design-picker.html`, 12 blocks | the look of the whole site | the values in `DESIGN_FORKS.md` apply |

When the owner answers, move the decision with its date to section 1 or 2 and delete the row here.

## Sources

`PROJECT_OVERVIEW.md` (audience and learning model, 2026-03-16), `SERVICE_IMPROVEMENTS.md` (product goals, March
2026), `ROADMAP_3M.md` (month 3), `AGENTS.md` (content rules).
