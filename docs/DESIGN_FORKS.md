# Design Forks — deliberately open decisions

> **Status: the project is still searching for its optimal design.**
> Everything in this file is an **open fork**, not a settled choice. A "current pick" here
> means *what is wired up today*, not *what was decided forever*. Losing options are kept
> alive on purpose, with paste-ready values, so switching back costs minutes rather than
> archaeology.

Russian mirror: [`DESIGN_FORKS.ru.md`](DESIGN_FORKS.ru.md).

## Rules for agents (Mandatory)

1. **Do not treat a current pick as final.** If a task says "make the terminal look like X", that
   is a fork move, not a bug fix.
2. **Do not delete a losing option.** Move it under "Alternatives" with its full token set and the
   trade-off that made it lose. The point of this file is that reversals stay cheap.
3. **If you change a pick, update this file in the same task** — new current pick, previous pick
   demoted to alternatives, date, and one line on *why*. Same commit.
4. **Keep every preset complete.** A preset must define *every* token the component consumes.
   A partial preset silently breaks utilities (e.g. `text-term-blue` resolving to nothing).
5. Forks are design decisions, not content decisions — the mandatory content gates in
   `AGENTS.md` (bilingual parity, solvability, chapter depth) still apply regardless of fork.

---

> **One picker for every fork:** [`design-picker.html`](design-picker.html) shows all open forks on one live
> mock-up (room, catalog, paths; dark and light; desktop and phone) and copies the chosen set as text.
> Its values are copied from this file and `globals.css`: when a pick or a preset changes, update the picker too.

## Current direction — Omarchy for the structure, our own graphite for the colors (owner's decision, 2027-01-01)

**Update of the same day.** The first pass read as a copy of Omarchy, so the owner asked for a shift towards
gray and black. From Omarchy we keep the structure: square corners, 1 px lines, flat fills, a monospace
interface. The colors are ours: pure grays with no blue, and Sage (Fork 4) as the only accent. Tokyo Night
is demoted to an alternative; its complete preset is below. Rows about Tokyo Night and `#9ece6a` in the
table describe the first pass.

Current surfaces:

```css
--color-base: #111111;
--color-deep: #0a0a0a;
--color-card-dark: #171717;
--color-card: #1c1c1c;
--color-input: #141414;
--color-muted: #282828;
--color-heading: #e4e4e4;
--color-neutral-100: #f0f0f0;
--color-neutral-200: #dedede;
--color-neutral-300: #c2c2c2;
--color-neutral-400: #a6a6a6;
--color-neutral-500: #8c8c8c;
--color-neutral-600: #727272;
--color-neutral-700: #484848;
--color-neutral-800: #2e2e2e;
--color-neutral-900: #1e1e1e;
--color-neutral-950: #111111;
--color-border-card: #282828;
--color-border-subtle: #2e2e2e;
--color-border-emphasis: #444444;
--background: #111111;
--foreground: #dedede;
--card: #1c1c1c;
--card-foreground: #dedede;
--primary: #dedede;
--primary-foreground: #111111;
--muted: #282828;
--muted-foreground: #9a9a9a;
--border: #2e2e2e;
```

Previous surfaces — Tokyo Night (a few hours on 2027-01-01). Lost because the blue tint is what made the site look copied:

```css
--color-base: #13141c;
--color-deep: #0e0e14;
--color-card-dark: #16171f;
--color-card: #1a1b26;
--color-input: #16171f;
--color-muted: #24283b;
--color-heading: #c0caf5;
--color-neutral-100: #dbe1ff;
--color-neutral-200: #c0caf5;
--color-neutral-300: #a9b1d6;
--color-neutral-400: #969ec4;
--color-neutral-500: #7f87ad;
--color-neutral-600: #656d94;
--color-neutral-700: #414868;
--color-neutral-800: #292e42;
--color-neutral-900: #1f2335;
--color-neutral-950: #13141c;
--color-border-card: #24283b;
--color-border-subtle: #292e42;
--color-border-emphasis: #414868;
--background: #13141c;
--foreground: #c0caf5;
--card: #1a1b26;
--card-foreground: #c0caf5;
--primary: #c0caf5;
--primary-foreground: #13141c;
--muted: #24283b;
--muted-foreground: #8f97bd;
--border: #292e42;
```

**Light theme grays (2027-01-01).** The owner said gray on white does not work. The palest text step was
`#9e9e9e` (2.7:1). Now `neutral-400/500/600` are `#383838` / `#505050` / `#696969`, all at least 4.7:1 on every
light surface. Previous: `#4d4d4d` / `#6f6f6f` / `#9e9e9e`, heading `#3f3f46`, borders `#e4e4e4` / `#dcdcdc` / `#cfcfcf`.

### First pass (2027-01-01)

The owner named [Omarchy](https://omarchy.org/) as an important design reference: the site should move
closer to its aesthetics. This sets the direction for Forks 1–4 and 6. The exact values below are the
agent's first pass and stay open.

| Trait of Omarchy | Where it comes from | On our site |
|---|---|---|
| Square corners | `cornerRadius: 0` in `shell/Commons/Style.qml` | all `--radius-*` tokens are `0`; `rounded-full` only for status dots and avatars |
| One monospace face | JetBrains Mono is the system font (manual, "Fonts") | interface, headings, meta and terminal; theory and task text stay IBM Plex Sans |
| Tokyo Night palette | `themes/tokyo-night/colors.toml` | surfaces, neutral ramp, terminal |
| One green accent | omarchy.org | accent ramp `#9ece6a` |
| Flat fills, 1 px lines | `normalBorderWidth: 1` | no glows, gradients or card shadows in the shell, room page, professions and skills matrix |
| Selected = quiet fill | `selected-fill-alpha: 0.18`, no border | sidebar row: fill plus an accent icon |

**Deliberately not copied:** the pixel logo and the pixel field on the home page (their brand, and decoration
under our Anti-Vibecode gate), and monospace for long prose (slow to read in Russian).

**Still open:** a theme switcher with several palettes, as in Omarchy; the page structure from Fork 6.

**Previous dark surfaces (until 2027-01-01), ready to paste.** Also remove the `--color-neutral-*` and
`--radius-*` lines from `@theme`; Tailwind's defaults return.

```css
--color-base: #121211;
--color-deep: #0e0e0d;
--color-card-dark: #171715;
--color-card: #1c1b19;
--color-input: #1a1917;
--color-muted: #2d2b28;
--color-heading: #d4d4d4;
--color-border-card: #2b2926;
--color-border-subtle: #302e2b;
--color-border-emphasis: #393733;
--background: #121211;
--foreground: #e6e2da;
--card: #1c1b19;
--card-foreground: #e6e2da;
--primary: #e6e2da;
--primary-foreground: #121211;
--muted: #2d2b28;
--muted-foreground: #8f8a82;
--border: #302e2b;
--radius-card: 0.875rem;
```

---

## Fork 1 — Terminal design

**Context.** `src/components/Terminal.tsx` is a core design element, currently rendered in
**11 rooms**. Its entire look is driven by the `--color-term-*` tokens plus `--font-term` in
`src/app/[lang]/globals.css` (`@theme`). **Switching design = swapping one token block.** No
component edits, no per-room edits.

**Invariant across all options:** the terminal stays dark in *both* themes — `--color-term-*`
must never be overridden in the `[data-theme="saas"]` block. A terminal should look like a
terminal on light UI too. Any new preset must preserve this.

**Tokens the component consumes:** `bg`, `head`, `line`, `text`, `dim`, `prompt`, `red`, `blue`,
`cyan`, `yellow` (+ `--font-term`). Tone names in the API map as: `ok`→prompt, `bad`→red,
`dir`→blue, `link`→cyan, `warn`→yellow, `dim`→dim.

> **Compare the options visually: [`terminal-picker.html`](terminal-picker.html)** — open it in a
> browser. It switches every preset below, the terminal font (Fork 2b) and its size, and the page
> background between the site's dark and light themes, so the "stays dark in both themes" invariant
> can be checked by eye. It renders the real AC-201 session (Cyrillic included — worth watching when
> judging a font) plus a palette terminal that exercises `dir`/`link`/`warn`, and emits a
> paste-ready token block. Judge a preset on real output, not on hex values.

### Current pick — graphite, muted ANSI (since 2027-01-01)

One step lighter than the page and the card: Alternative C showed that a near-black window merges with a near-black page. The prompt is Sage.

```css
--color-term-bg: #202020;
--color-term-head: #292929;
--color-term-line: #3d3d3d;
--color-term-text: #e0e0e0;
--color-term-dim: #949494;
--color-term-prompt: #9dbaa3;
--color-term-red: #d98a84;
--color-term-blue: #94acc8;
--color-term-cyan: #8fb8b8;
--color-term-yellow: #d2b77c;
--font-term: var(--font-jetbrains-mono), ui-monospace, "SF Mono", Menlo, Consolas, monospace;
```

### Previous pick — Tokyo Night, as in Omarchy (a few hours on 2027-01-01)

Part of the Omarchy direction above. One palette and one typeface with the interface; the header has a
title and no window buttons. Size went 14px → 13px because JetBrains Mono is wider than Ubuntu Mono.

```css
--color-term-bg: #0e0e14;
--color-term-head: #13141c;
--color-term-line: #414868;
--color-term-text: #c0caf5;
--color-term-dim: #7a82a8;
--color-term-prompt: #9ece6a;
--color-term-red: #f7768e;
--color-term-blue: #7aa2f7;
--color-term-cyan: #0db9d7;
--color-term-yellow: #e0af68;
--font-term: var(--font-jetbrains-mono), ui-monospace, "SF Mono", Menlo, Consolas, monospace;
```

### Previous pick — Ubuntu GNOME Terminal, aubergine (2026-07-17 … 2027-01-01)

Adopted from an owner-supplied reference screenshot: GNOME Terminal on Ubuntu, Unity-era.
Aubergine background + Tango ANSI palette + Ubuntu Mono. **History note:** on 2026-07-21 the
terminal was briefly swapped to a gray body — a misread of the owner's intent. The owner's actual
call: keep the Ubuntu preset; resolve the emerald-vs-aubergine clash by re-coloring the
**headings** (see Fork 3 below), not the terminal.

```css
--color-term-bg: #300a24;      /* Ubuntu signature aubergine */
--color-term-head: #26071c;
--color-term-line: #4a1839;
--color-term-text: #eeeeec;
--color-term-dim: #a1889b;
--color-term-prompt: #8ae234;  /* Tango bright green */
--color-term-red: #ef2929;
--color-term-blue: #729fcf;
--color-term-cyan: #34e2e2;
--color-term-yellow: #fce94f;
--font-term: var(--font-ubuntu-mono), ui-monospace, "SF Mono", Menlo, Consolas, monospace;
```

- **For:** instantly recognizable, authentic, has real character; the Tango values are exactly
  Ubuntu's `LS_COLORS`, so `ls`-style output can be rendered faithfully.
- **Against:** the purple sits near-complementary to the site's emerald accent — the clash is
  real, and is being resolved on the heading side (Fork 3).

### Alternative A — "Tango on gray" (built, briefly live on 2026-07-21)

Neutral graphite container (`#1e1e1e`), same Tango accents + Ubuntu Mono. Built and applied for a
few hours when the emerald clash was (mistakenly) read as a request to change the terminal.
Verified working: separates cleanly from the page background in both themes. Kept fully
paste-ready — it is the strongest fallback if the aubergine ever falls for real:

```css
--color-term-bg: #1e1e1e;      /* neutral graphite */
--color-term-head: #282828;
--color-term-line: #3a3a3a;
--color-term-text: #eeeeec;
--color-term-dim: #8f8f8f;
--color-term-prompt: #8ae234;
--color-term-red: #ef2929;
--color-term-blue: #729fcf;
--color-term-cyan: #34e2e2;
--color-term-yellow: #fce94f;
--font-term: var(--font-ubuntu-mono), ui-monospace, "SF Mono", Menlo, Consolas, monospace;
```

### Alternative B — Neutral black-gray (original pick, 2026-07-16 → 2026-07-17)

The original look. Deliberately palette-neutral so the terminal never competes with the site.

```css
--color-term-bg: #0d0d0d;
--color-term-head: #191919;
--color-term-line: #2a2a2a;
--color-term-text: #d4d4d4;
--color-term-dim: #6f6f6f;
--color-term-prompt: #34d399;  /* site emerald */
--color-term-red: #f87171;
--color-term-blue: #60a5fa;
--color-term-cyan: #22d3ee;
--color-term-yellow: #fbbf24;
--font-term: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
```

- **For:** blends with the site palette; the emerald prompt echoes the brand accent.
- **Against:** generic — reads as "a code block with a header" rather than a terminal.

### Alternative C — Tango palette on near-black (tried 2026-07-21, rejected)

Keep `#0d0d0d`, adopt Tango colors + Ubuntu Mono (Alternative B's `bg`/`head`/`line`/`dim` with
the current pick's accents). Tried in the picker when the aubergine fell: on the dark theme the
near-black body melts into the page background (`#121211`) — the window is held only by its
border. The `#1e1e1e` graphite of the current pick fixes exactly that.

### Alternative D — Ubuntu + authentic Ambiance chrome (never built)

The current pick keeps the neutral three-dot header. Maximum fidelity to the reference would
replace it with Ambiance chrome: window buttons on the **left**, a `user@host: /` titlebar, and a
tab strip. Costs a component change (not just tokens) and pushes decoration further up.

### Unexplored candidates

Solarized Dark, Dracula, Nord, One Dark, macOS Terminal (Basic), Windows Terminal / PowerShell
blue. Two of the most likely, pre-converted to our token names:

```css
/* Solarized Dark */
--color-term-bg: #002b36;  --color-term-head: #01212b;  --color-term-line: #073642;
--color-term-text: #93a1a1; --color-term-dim: #586e75;  --color-term-prompt: #859900;
--color-term-red: #dc322f;  --color-term-blue: #268bd2;  --color-term-cyan: #2aa198;
--color-term-yellow: #b58900;

/* Dracula */
--color-term-bg: #282a36;  --color-term-head: #21222c;  --color-term-line: #44475a;
--color-term-text: #f8f8f2; --color-term-dim: #6272a4;  --color-term-prompt: #50fa7b;
--color-term-red: #ff5555;  --color-term-blue: #bd93f9;  --color-term-cyan: #8be9fd;
--color-term-yellow: #f1fa8c;
```

---

## Fork 2 — Typefaces

Two independent picks that interact: the **site** typeface and the **terminal** typeface.

### 2a — Site typeface. Current pick: JetBrains Mono for the interface, IBM Plex Sans for reading (since 2027-01-01)

*Until 2027-01-01 both roles were IBM Plex Sans; to go back, point `--font-ui` at `--font-plex-sans`.*

Loaded in `src/app/[lang]/layout.tsx` via `next/font/google`, subsets `latin`+`cyrillic`, weights
400–700, exposed as `--font-plex-sans` and mapped in `globals.css` onto `--font-ui` and
`--font-reading` (theory reading is sans by design).

| Option | State | Note |
|---|---|---|
| **JetBrains Mono (UI) + IBM Plex Sans (reading)** | current | Omarchy direction; has Cyrillic. Wider glyphs: the sidebar grew 208 → 232px. |
| IBM Plex Sans for both | previous | Neutral, technical, excellent Cyrillic. Reading + UI share one family. |
| Inter | alternative | More neutral still; weaker character. |
| Ubuntu Sans | alternative | Would pair the site with the terminal — coherent, but commits the whole platform to the Ubuntu look, not just the terminal. |
| Split UI/reading | unexplored | `--font-ui` and `--font-reading` are separate tokens on purpose — a serif reading face is still possible without touching UI chrome. TechPolicy.Press (below) is the inverse split worth knowing: serif for the display headline, a light sans for reading. |
| Lexend 300 (reading) + Libre Baskerville 700 (display) | blocked — no Cyrillic | Owner sent [TechPolicy.Press](https://www.techpolicy.press/can-democracy-survive-artificial-general-intelligence/) on 2026-09-05 (captures: `design-refs/techpolicy-article.jpg`, `design-refs/techpolicy-body.jpg`). Measured in the DOM: article body **Lexend 300, 16 px / 28 px** (line-height 1.75), reading column ~746 px; H1 **Libre Baskerville 700, 32 px**; subheads Lexend 700, 26.6 px; nav and bylines Lexend 400 at 12–14 px. Roboto is declared in the CSS but never used. Reads airy and calm — the light weight and generous leading do the work. **Not usable as our site face:** on Google Fonts Lexend ships `latin`, `latin-ext`, `vietnamese` only and Libre Baskerville ships `latin`, `latin-ext` only — on a RU-default platform every Russian glyph would fall back to a system face. What transfers is the rhythm, not the family: try `IBM Plex Sans` 300 for theory paragraphs with `line-height: 1.75` before looking for another Cyrillic-capable light sans (candidates: Golos Text, PT Sans, Manrope — all with Cyrillic). |

### 2b — Terminal typeface. Current pick: JetBrains Mono (since 2027-01-01)

*Ubuntu Mono is no longer loaded in `layout.tsx`; every preset that names `--font-ubuntu-mono` needs it loaded again.*

Loaded via `next/font/google`, subsets `latin`+`cyrillic` (**required** — terminal comments are
authored in RU too), exposed as `--font-ubuntu-mono` → `--font-term` → `font-term` utility.

| Option | State | Note |
|---|---|---|
| Ubuntu Mono | previous | Authentic to the Ubuntu look; narrow glyphs. |
| IBM Plex Mono | alternative | **Would unify typography** — same family as the site typeface. The strongest contender if the Ubuntu look is dropped. |
| **JetBrains Mono** | current | Wider, very legible, good Cyrillic; more "IDE" than "terminal". |
| Fira Code / Cascadia Code | unexplored | Ligatures — likely noise for short teaching snippets. |
| system `ui-monospace` | alternative | Zero network cost; look varies per OS, which hurts a design element meant to be consistent. |

**Open tension worth resolving:** the site is IBM Plex Sans while the terminal is Ubuntu Mono —
two unrelated families. Either that reads as intentional contrast (terminal = a distinct
artifact) or as incoherence. Not yet judged.

**Gotcha — size is coupled to the font.** Ubuntu Mono's glyphs are narrower, so the terminal was
bumped `13px → 14px` for optical parity. **Any terminal-font switch must re-check the size**, or
text will look mis-scaled.

---

## Fork 3 — Theory heading color

**Context.** Opened and resolved 2026-07-21 by the owner: the emerald-vs-aubergine clash (Fork 1)
was to be fixed by re-coloring the **headings and similar accents**, not the terminal.

### Current pick — light neutral gray (since 2027-01-01)

*Tokyo Night `#c0caf5` held this place for a few hours on 2027-01-01.*

`--color-heading: #e4e4e4` on dark UI; `#1f1f1f` on light UI (was `#3f3f46`). The rule is the same: headings are not the accent.

### Previous pick — light gray (2026-07-21 … 2027-01-01)

```css
--color-heading: #d4d4d4;   /* @theme — dark UI */
--color-heading: #3f3f46;   /* [data-theme="saas"] — light UI */
```

Applied via the `text-heading` utility: **250 replacements across 34 theory files**, scoped to
`h2`/`h3`/`h4` tags only. Emerald stays where it means *interactive*: `<Term>` glossary links,
buttons, progress bars, difficulty chips. Heading hierarchy is now carried by size and weight
rather than hue — which is why the aubergine terminal no longer competes with anything.

- **For:** kills the clash at its source; headings stop shouting; the accent regains meaning
  (green = you can click it).
- **Against:** chapter titles are less scannable at a glance than colored ones were.

### Alternatives (kept live)

| Candidate | Dark | Light | Character |
|---|---|---|---|
| Body-color | `#e6e2da` | `#0f0f0f` | classic typography — headings are just bold text |
| Muted gray | `#9e9e9e` | `#6f6f6f` | quiet, "terminal minimalism"; risks reading as disabled |
| Emerald (original) | `#34d399` | `#047857` | the pre-2026-07-21 look; clashes with the aubergine terminal |

**Still open:** whether non-theory surfaces (dashboard, rooms catalog, path pages) follow the same
token — today they keep emerald headings.

**Measured scope (2026-07-21):** `text-emerald-400` appears 289× in `src/components/theory/`,
of which ~250 are on `h2`/`h3`/`h4` headings (chapter titles + callout titles). Glossary `<Term>`
links use their own emerald classes and are NOT part of this fork — they stay interactive-green.

**Implementation plan (when a pick lands):** add a `--color-heading` token in `@theme` (+ a
`[data-theme="saas"]` override), then a regex sweep limited to heading tags in theory files:
`(<h[234][^>]*)text-emerald-400` → `$1text-heading`. One token, no per-room decisions,
`<Term>`/buttons/progress untouched.

**Candidates (gray tones, dark theme / light theme):**

| Candidate | Dark | Light | Character |
|---|---|---|---|
| Light gray | `#d4d4d4` | `#3f3f46` | headings slightly dimmer than body text; size+weight carry hierarchy |
| Body-color | `#e6e2da` | `#0f0f0f` | classic typography — headings are just bold text |
| Muted gray | `#9e9e9e` | `#6f6f6f` | quiet, "terminal minimalism"; risks reading as disabled |

**Open questions:** exact tone; whether callout titles (`h4`) follow the chapter headings or keep
emerald; whether non-theory pages (dashboard, rooms catalog) follow later.

## Fork 4 — Site accent color (OPEN, now cheap to move)

**Context.** The brand accent was hardcoded as `emerald-*` in 662 places. On 2026-07-21 it was
migrated to a semantic ramp, so this fork is now a token edit rather than a repo-wide sweep.

**Cost to switch: 7 lines** — the ramp in `@theme` plus its `[data-theme="saas"]` override in
`src/app/[lang]/globals.css`. No component edits. Guarded by
`src/__tests__/design-tokens.test.ts`, which fails `check-all` if a literal palette name comes
back.

### Current pick — Sage (since 2027-01-01)

The owner's earlier pick from `green-accent-picker.html`. A gray-leaning green suits the graphite surfaces and is not Omarchy's accent. 500 equals 400 so that text and fills stay readable on `#111`; the light values are new and give at least 5.3:1.

```css
/* @theme */
--color-accent-100: #e3ebe4;
--color-accent-200: #c3d4c6;
--color-accent-300: #9dbaa3;
--color-accent-400: #7fa287;
--color-accent-500: #7fa287;
--color-accent-600: #5f8468;
--color-accent-950: #14241a;

/* [data-theme="saas"] */
--color-accent-100: #e3ebe4;
--color-accent-200: #263d2d;
--color-accent-300: #30503a;
--color-accent-400: #3c6147;
--color-accent-500: #446c50;
--color-accent-600: #3c6147;
--color-accent-950: #eff5f0;
```

### Previous pick — Tokyo Night green (a few hours on 2027-01-01)

```css
/* @theme */
--color-accent-100: #e4f3d4;
--color-accent-200: #cbe8ae;
--color-accent-300: #b4dc8a;
--color-accent-400: #9ece6a;
--color-accent-500: #9ece6a;
--color-accent-600: #7fae4f;
--color-accent-950: #172110;

/* [data-theme="saas"] */
--color-accent-100: #e4f3d4;
--color-accent-200: #2c4512;
--color-accent-300: #385817;
--color-accent-400: #44691d;
--color-accent-500: #4b7420;
--color-accent-600: #44691d;
--color-accent-950: #f1f8e9;
```

### Previous pick — emerald (project start … 2027-01-01)

```css
/* @theme — dark UI */
--color-accent-100: #d1fae5;  --color-accent-200: #a7f3d0;  --color-accent-300: #6ee7b7;
--color-accent-400: #34d399;  --color-accent-500: #10b981;  --color-accent-600: #059669;
--color-accent-950: #022c22;

/* [data-theme="saas"] — darkened for light backgrounds */
--color-accent-200: #064e3b;  --color-accent-300: #065f46;  --color-accent-400: #047857;
--color-accent-500: #059669;  --color-accent-600: #047857;  --color-accent-950: #ecfdf5;
```

### Original values — Sage (prioritized by the owner in `green-accent-picker.html`)

Verified live on 2026-07-21 by overriding the ramp at runtime: the whole site followed — nav,
breadcrumbs, difficulty chips, callouts, progress. Ready to paste:

```css
--color-accent-100: #e3ebe4;  --color-accent-200: #c3d4c6;  --color-accent-300: #9dbaa3;
--color-accent-400: #7fa287;  --color-accent-500: #648a6d;  --color-accent-600: #4f7057;
--color-accent-950: #14241a;
```

Light-theme values still need picking (darken 300–500 for contrast on `#fafafa`).

**Boundary:** raster assets under `public/images/**` do not follow the accent — a room cover PNG
keeps its baked-in green. Re-export or switch to SVG if a visual must track the accent.

---

## Fork 5 — Room card design (RESOLVED 2026-08-23 → variant B, "quiet card")

**Context.** Opened 2026-08-20: the owner explicitly disliked the room cards in the `/rooms`
catalog ("мне не нравится текущий дизайн карточек"). The gradient card also conflicted with two
already-fixed style references: the anti-Vibecode gate (no decorative glow) and
`ROADMAP_VIEW_MODE.md` ("avoid loud gradients", "quiet, technical"). Four options were built for
judgment in [`room-card-picker.html`](room-card-picker.html) (real room content, three progress
states, both page themes); the owner picked **B** on 2026-08-23 and it shipped the same day.

### Current pick — B, the quiet flat card (shipped 2026-08-23)

No cover. Top row: a 34px category-tinted icon tile + the category in mono uppercase. Then title
(15px), a 2-line description, and a mono meta row: difficulty dot · time on the left, state on the
right (`N/M` solved in cyan while in progress, `✓ завершено / ✓ completed` in accent when done,
nothing at all when the room has not been started). Progress is a 2px bar on the bottom edge that
renders **only** when the percentage is above zero. Completed cards get an accent border and a
faint accent tint. Hover changes the border color and nothing else — no translate, no shadow.
~190px tall against ~340px before, so roughly twice the catalog fits on a screen.

Implementation notes (`src/app/[lang]/rooms/page.tsx`):

- The whole card is the `<Link>` now — the old arrow button in the footer is gone, so a card with
  no click target would have been unreachable.
- `getCategoryTone()` replaces `getCoverTone()`: one hue per category at a single shade, with the
  border and fill derived from it at 30% / 10% opacity. The accent is deliberately **not** in that
  map — accent means "interactive / completed" (Fork 3), not "belongs to a category".
  Foundations → info, Agent Coding → cyan, Practice → orange, Architecture → slate, Ideas +
  Ideas and Debates → violet, Open Models → yellow, Security → pink.
- `difficultyDot()` colors the meta dot: Beginner → accent, Intermediate → warning, Advanced →
  rose. Rose rather than `danger-*` on purpose: an Advanced room is a category, not an error.
- The progress snapshot now carries `completed` / `total` as well as `percent`, because the meta
  row shows the solved-task count rather than a percentage.
- `--color-violet-400` was added to the `[data-theme="saas"]` block of `globals.css`; the light
  theme had an override for `violet-200` only, so the Ideas tile would have stayed pale on white.
- `progressTone()` and the `%` ring it painted are deleted along with the cover.

### Alternative A — gradient cover card (what was in prod until 2026-08-23)

160px gradient cover (category-tinted, hazy radial overlays), % ring top-right, icon tile
bottom-left, category chip bottom-right, then the text body. Hover: translate + **cyan** border,
which fought the emerald accent semantics.

- **For:** loud, "product-y", categories readable from across the room.
- **Against:** the gradient carried no information; four corners = four competing elements;
  a "0%" ring shouted about emptiness; ~340px of card height for ~3 lines of information.

To restore it, the picker still holds the markup (variant A) and git history has the JSX
(`git show b4b5fbe -- 'src/app/[lang]/rooms/page.tsx'`).

### Alternative C — category spine (still an option)

Same quiet card, but the category is a 3px left border ("spine") + colored label in the meta
row; icon moves into the title row. Best category scannability per pixel. Risk: colored left
borders are the visual language of Practice callouts inside theory. B and C share a skeleton, so
switching later is an evening's work.

### Alternative D — terminal list rows (secondary view, not a replacement)

Dense `ls`-style rows: status glyph (`[ ]`/`[~]`/`[x]`), title, category, mono difficulty/time,
ASCII progress bar. 52 rooms in ~1.5 screens. No descriptions — bad for first-time choosing,
excellent for "where did I stop". Still worth doing as a grid/list **toggle** next to the filters,
now that the base card is settled.

**Open leftovers.** The filter selects in the sidebar still take a cyan focus ring; that is a
separate call from this fork.

---

## Fork 6 — Page structure and density (OPEN, opened 2026-09-03)

**Context.** On 2026-09-03 the owner said the current design no longer works for them and, asked
what exactly, pointed at **page structure and density** — not tone, not colour: the icon-tile
sidebar, a card per room, a card per task, a card per theory block, all on one screen. The
direction the owner chose from four offered: **dark, but quiet technical** (Linear, Vercel,
HTB Academy) — over a light learning platform (Brilliant/Khan), an editorial/book treatment, or an
RPG-like game (Boot.dev).

**Reference board:** [`design-references.html`](design-references.html) — 17 genuine captures
(headless Chrome, 1440 px, 2026-09-03) with "take / skip / where it lands" for each, plus the four
current pages annotated. The same references are logged in [`REFERENCES.md`](REFERENCES.md).

**Five properties shared by every "quiet dark" reference** (the criteria for judging mockups):

1. One surface — blocks separate by a hairline or a slightly lighter fill, not a rounded frame;
   frames stay only on what is genuinely separate (terminal, screenshot, input).
2. Hierarchy by type and air — two heading levels, a 65–70ch reading column, mono meta lines.
3. Navigation is text — a list of rows with small section headers, not icon tiles.
4. The right rail is thin — "on this page" / properties / tabs, not a second stack of cards.
5. One accent per screen — colour carries state and one action; the rest is cool-biased grey.

**Working hypothesis per page** (not a pick):

| Page | Now | Hypothesis | Reference |
|---|---|---|---|
| Shell / sidebar | icon tiles | text rows with small section headers; active = text colour | Linear app UI, Vercel Docs |
| `/rooms` | filter rail + card grid | two-column rows: title, one line, mono meta; filters as one top line | CodeCrafters catalog |
| Room page | theory container + task-card column | three columns: chapters left, 68ch reading centre, TOC + task list right; a task expands in place | Vercel / Resend / Claude Docs |
| Path | big boxes with a button | vertical stage list with one progress line; total time + "start the first room" on top | CodeCrafters, Frontend Masters |
| Dashboard | a frame per block | one "continue" line, frameless tiles, link lists | Linear Docs, Stripe Docs |

**Next step.** As for Forks 1, 4, 5: build `docs/structure-picker.html` with 2–3 variants of the
*room page* on real AC-303 content (current; Vercel-style three-column; two-column with tasks
inside the reading flow), both themes, 375 px — and judge by eye.

**Picker, first page — Learning Paths (built 2026-10-03).** The owner flagged `/paths` first
(«не нравится расположение блоков»), so the picker started there rather than on the room page:
[`structure-picker.html`](structure-picker.html) shows the page in four layouts on real
`PATHS_METADATA` (room counts, total time, tasks; demo progress), both themes, desktop and 375 px —
**A** current (a frame per path, button on the far right), **B** rows (one surface, hairlines, group
headers, mono meta + progress on the right, one "continue" line as the only accent), **C** two columns
(text list of paths left, the selected path's numbered rooms right — merges `/paths` and
`/paths/[id]`), **D** compact two-column grid of quiet cards. A criteria table scores each against
the five properties above. The room-page variants remain the next page to add.

**Current pick:** none yet — the shipped layout stays until a variant is chosen.

---

## Related forks tracked elsewhere

- **Accent green** — `docs/green-accent-picker.html` (interactive picker with site preview; Sage
  was prioritized). Still open.
- **Theme** — `terminal` (dark, default) vs `saas` (light), in the `[data-theme="saas"]` block of
  `globals.css`. Both ship; not a fork to resolve, but changes here interact with Fork 1's
  dark-in-both-themes invariant.

## Practical note

Because Fork 1 is pure tokens, trying a design is: swap the block in `globals.css` → `rm -rf .next`
→ restart dev. **The cache step is not optional** — Turbopack caches CSS variables, and edits to
`@theme` silently do not apply until the cache is cleared.
