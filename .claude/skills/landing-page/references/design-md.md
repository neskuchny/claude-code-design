# DESIGN.md — the page's design contract

A DESIGN.md is one markdown file that tells an agent how a product should look: exact tokens in YAML
front matter, and the reasons and rules in prose under it. `AGENTS.md` says how to build the project;
`DESIGN.md` says how it should look and feel. The format is Google's open spec (`@google/design.md`,
status **alpha**, v0.4.0 at the time of writing — expect changes).

Write one before you write any landing page CSS. The page's CSS variables come from its tokens; the
prose is where "one filled button per band" and "display weight never above 600" live, so the next
iteration (yours or someone else's) keeps the same page.

## Where it lives

| Place | Meaning |
|---|---|
| `DESIGN.md` at the project root | the project's own design system — read it in Phase 0, never overwrite without asking |
| `~/.claude/design-systems/<name>/DESIGN.md` | org-level registry entry (next to or instead of `tokens.json`) |
| `artifacts/<slug>/DESIGN.md` | the contract of one landing page you are building |

## Shape

```md
---
version: alpha
name: client-landing
description: One sentence — what the page sells and the feel (e.g. "calm editorial, warm paper, one ink-blue action").
colors:
  primary: "#1f4fd8"        # the ONE action colour
  on-primary: "#ffffff"
  ink: "#191a1c"            # body text
  ink-mute: "#56595f"       # secondary text — must still pass 4.5:1 on canvas
  canvas: "#fbfaf7"         # page background
  surface: "#ffffff"        # cards
  hairline: "#e6e3dc"       # 1px borders
  band-dark: "#15171a"      # inverted band
typography:
  display-xl: { fontFamily: "Instrument Sans", fontSize: 64px, fontWeight: 600, lineHeight: 1.04, letterSpacing: -0.03em }
  heading-lg: { fontFamily: "Instrument Sans", fontSize: 40px, fontWeight: 600, lineHeight: 1.1, letterSpacing: -0.02em }
  body-lg:    { fontFamily: "Instrument Sans", fontSize: 20px, fontWeight: 400, lineHeight: 1.5 }
  body-md:    { fontFamily: "Instrument Sans", fontSize: 17px, fontWeight: 400, lineHeight: 1.55 }
  caption:    { fontFamily: "Instrument Sans", fontSize: 14px, fontWeight: 500, lineHeight: 1.4, letterSpacing: 0.04em }
rounded:
  sm: 6px
  md: 10px
  lg: 16px
  pill: 999px
spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 56px
  band: 120px               # vertical padding of a full-width band on desktop
components:
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", typography: "{typography.body-md}", rounded: "{rounded.pill}", padding: 10px 20px }
  button-ghost:   { backgroundColor: "{colors.canvas}", textColor: "{colors.ink}", rounded: "{rounded.pill}", padding: 10px 20px }
  card:           { backgroundColor: "{colors.surface}", textColor: "{colors.ink}", rounded: "{rounded.md}", padding: 28px }
---

## Overview
## Colors
## Typography
## Layout
## Elevation & Depth
## Shapes
## Components
## Do's and Don'ts
```

Rules of the format:

- Sections may be omitted, but the ones present go **in this order**: Overview, Colors, Typography, Layout,
  Elevation & Depth, Shapes, Components, Do's and Don'ts. Extra sections (Responsive Behavior, Iteration
  Guide, Known Gaps) go after; a duplicate heading makes the file invalid.
- Colours are `#hex` (sRGB). If you think in `oklch()` (as CLAUDE.md suggests for harmony), convert to hex
  for the front matter and keep the oklch in the prose.
- Dimensions carry a unit (`px`, `em`, `rem`). References look like `{colors.primary}`.
- Component properties: `backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`,
  `height`, `width`. Hover/pressed are separate entries (`button-primary-pressed`).
- Name the action colour `primary`: without it the linter warns and agents invent one.

### What the front matter cannot say — and where it goes

| Need | Where |
|---|---|
| Phone sizes | a second typography token with a `-phone` suffix (`display-xl-phone: { fontSize: 32px, … }`); the Typography prose says below which width it replaces the desktop one |
| Font fallbacks | `fontFamily` names the one face. The full stack — a second named face with real Cyrillic, then the generic family — goes in the Typography prose and in the CSS |
| Border colours | keep them under `colors` (`hairline`, `line-strong`) and say in the Colors prose which borders use them. Components have no border property, so the linter may call these tokens orphaned — that warning is expected for border-only colours; any other orphan gets deleted |
| Shadows | the exact `box-shadow` stack, written out in Elevation & Depth |
| Language | token names and the eight section headings stay in English (the linter checks the headings); the prose may be in the client's language |

The example above uses Instrument Sans, which has no Cyrillic. For a Russian page pick a face with a real
Cyrillic design.

## What the prose must say (the part that makes pages consistent)

1. **Overview** — the feel in two or three sentences and 4–7 "key characteristics", each a checkable
   fact ("display tier at weight 600 with −0.03em tracking", not "modern and clean").
2. **Colors** — role of every token. Say where the primary appears and where it never appears.
3. **Typography** — the hierarchy, the tracking rule (negative at display sizes, zero at body),
   `font-variant-numeric: tabular-nums` wherever numbers sit in columns or prices.
4. **Layout** — container max-width, grid, band padding, how bands alternate.
5. **Elevation & Depth** — hairlines or shadows, and the exact shadow stack if any.
6. **Shapes** — the radius scale and which element gets which radius.
7. **Components** — buttons, cards, nav, inputs, the page's signature component.
8. **Do's and Don'ts** — 5–8 each, every one testable by looking at the page.

## Lint and export (needs Node; run where the user's environment allows)

```bash
npx @google/design.md@0.4.0 lint artifacts/<slug>/DESIGN.md        # JSON findings; exit 1 on errors
npx @google/design.md@0.4.0 diff DESIGN.md "DESIGN v2.md"           # what changed between versions
npx @google/design.md@0.4.0 export --format css-tailwind DESIGN.md  # Tailwind v4 @theme block
npx @google/design.md@0.4.0 export --format dtcg DESIGN.md          # W3C design tokens JSON
```

Lint rules: `broken-ref` (error), `missing-primary`, `contrast-ratio` (component text/background under
4.5:1), `orphaned-tokens`, `missing-typography`, `section-order` (warnings). Fix errors before building;
a contrast warning on a component is a real accessibility bug, not noise. If `npx` is not available,
say so and check references and contrast by hand — do not skip silently.

## Studying the reference collection

`references/archetypes.md` names DESIGN.md files from the VoltAgent collection (MIT) that show each
style done well. They are **study material for craft** — how a strong site sets tracking, spaces bands,
builds a shadow stack. They are not a client's identity:

- Never ship another company's name, logo, signature gradient, mascot or proprietary font as the
  client's page, and never write "looks like <brand>" into the client's DESIGN.md. Take the rule
  ("one filled CTA per band"), not the costume.
- Proprietary faces in those files (Söhne, Circular, SF Pro, brand fonts) are not licensed for us.
  Substitute a face the client owns or an open-licence one with a similar construction.
- The files describe live sites at one moment and several mark their own guesses ("Known Gaps").
  Treat their numbers as "what a good site does", not as measurements to copy.

To read one: clone once into a temporary folder (the session's scratchpad, otherwise `/tmp`) —
`git clone --depth 1 https://github.com/VoltAgent/awesome-design-md <tmp>/awesome-design-md` — then
`Read <tmp>/awesome-design-md/design-md/<name>/DESIGN.md`. Files written in the current format start with
YAML front matter: skip it and read the prose. Older files have no YAML and number their sections
("1. Visual Theme & Atmosphere" … "8. Responsive Behavior"): read the theme, typography, depth and
Do's and Don'ts sections.
