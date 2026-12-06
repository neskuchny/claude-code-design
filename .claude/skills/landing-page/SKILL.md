---
name: landing-page
description: Build a responsive marketing landing page or homepage (hero, proof, features, how-it-works, pricing, final CTA, footer) as one HTML file, driven by a DESIGN.md contract and checked by a landing audit at desktop and phone width. Use for "landing", "landing page", "homepage", "marketing page", "product page", "лендинг", "посадочная страница", "главная страница сайта".
argument-hint: <offer + audience, or a brief file>
allowed-tools: Read Write Edit Glob Grep Bash(cp:*) Bash(mkdir:*) Bash(ls:*) Bash(git clone:*) Bash(npx:*) Bash(node:*) mcp__chrome-devtools__*
---

# Landing Page

A landing page has one job: get one kind of visitor to take one action. Everything on the page either
moves the visitor toward that action or removes a doubt about it. Build it as a single self-contained
HTML file whose CSS variables come from a DESIGN.md written first.

References (read on demand, not all at once):
- `references/anatomy.md` — band sequences and hero types that work, by page goal
- `references/craft-rules.md` — rules that recur across well-designed marketing sites, with numbers
- `references/archetypes.md` — style families and which reference DESIGN.md files to study for each
- `references/design-md.md` — the DESIGN.md format, linting, and how to use the reference collection
- `landing-audit.js` — the programmatic check for Phase 5
- `run-audit.cjs` — runs that check in headless Chromium when Chrome DevTools MCP is not available

## Phase 0 — Context pre-flight (silent, ONE question max)

1. `Read DESIGN.md` at the project root and `.claude/design-tokens.json` if they exist.
2. `Bash(ls ~/.claude/design-systems/ 2>/dev/null)` — a folder named like the brand in the brief → load it
   (`DESIGN.md` there wins over `tokens.json`).
3. `Glob` codebase tokens: `**/tailwind.config.*`, `**/theme.{ts,js,json}`, `**/tokens.{css,scss}`, `**/_variables.*`.
4. Brief scan: github URL → `Skill: ingest-github`; Figma URL → `Skill: ingest-figma`; image → `Skill: ingest-screenshot`;
   `.md`/`.pdf` → `Read`. An existing site URL of the client → screenshot it via Chrome DevTools and treat as the brand.
   When sampling colours from a live site, ignore cookie banners, consent dialogs and chat widgets:
   their colours belong to a vendor, not to the brand (several reference files were misled this way).

Nothing found → one `AskUserQuestion`: design system from registry / codebase / screenshot / Figma / none
(pick an archetype from `references/archetypes.md`) / decide for me.

## Phase 1 — Ambiguity gate

The brief must answer four things. Check it before asking:

| Must know | Why |
|---|---|
| **Audience** — who lands here, from where (ad, search, email, referral) | sets vocabulary, density, proof type |
| **The one action** — sign up, book a call, buy, download, apply, donate | every band is judged against it |
| **Terms of the action** — price, and for anything that happens offline (event, shift, visit, viewing): where, when, how long, what to bring, who can come | the visitor will not act on a promise without them |
| **Real proof available** — customer logos, quotes, numbers, cases, press | proof is never invented |

≥3 present → at most 2 questions, then start. Fewer → `AskUserQuestion` with audience, action, terms,
proof, tone/style, sections wanted, language(s), variations (one page or 2–3 hero options).

Before building, list what the page would have to leave as placeholders. If the **terms** are among
them, ask for those first — a page whose place, time or price is a placeholder cannot ship, and
building it hides the gap behind good typography.

**Never invent proof.** No made-up customer logos, testimonials, ratings, user counts or percentages.
Missing proof → a clearly marked placeholder (`[customer quote — from client]`) only if the client
said it exists; otherwise cut the band (the table in `references/anatomy.md` decides). Every
placeholder goes into the summary as a list of what the client has to supply.

## Phase 2 — Choose the shape

1. Pick the page goal in `references/anatomy.md` (product sign-up, demo request, e-commerce product,
   service/agency lead, event/registration, nonprofit donation/volunteer, app download) and take its band
   sequence. Keep, placeholder or cut each band by the table "Cut or placeholder" in the same file.
2. Pick the hero type that matches the asset you actually have (real product UI → composite; strong photo
   → full-bleed; nothing visual → type-led hero). The asset you have wins over the sequence's suggestion:
   "real photo" in a sequence means "if the client has one". Do not draw fake product UI with SVG; use a
   placeholder box with the label of the screenshot the client must provide.
3. Pick an archetype in `references/archetypes.md` if there is no brand system. Read **one or two** of the
   reference DESIGN.md files it names (prose sections) to calibrate tracking, spacing and depth. Where the
   file and the archetype line disagree, the file is the observation — follow it and say so.

## Phase 3 — Write the page's DESIGN.md

`artifacts/<slug>/DESIGN.md` per `references/design-md.md`: tokens in front matter, the eight sections in
order, Do's and Don'ts that are checkable. Take tokens from the loaded brand system; derive only what is
missing, in harmony with it (`oklch()` steps of the existing hues, converted to hex). Phone sizes,
font fallbacks and border colours have no field of their own — `references/design-md.md` says where
they go.

Run `npx @google/design.md@0.4.0 lint artifacts/<slug>/DESIGN.md` if Node is available. Errors (broken
references) block the build; contrast warnings get fixed in the tokens, not ignored. If the linter cannot
run, say so in the summary.

## Phase 4 — Build `artifacts/<slug>/index.html`

- One file, no build step. Tokens become CSS custom properties on `:root`, named as in the DESIGN.md.
  React is not needed for a landing page; add it only for a real interactive demo, under the React+Babel
  contract in CLAUDE.md.
- Every full-width band is an element with `data-band="<name>"` (`nav`, `hero`, `proof`, `features`, …).
  The audit reads these.
- Exactly one `<h1>` (the hero promise). Section titles are `<h2>`.
- Mobile-first: the page must work at 390px with no horizontal scroll; set display sizes per breakpoint
  as the DESIGN.md says (stair-steps in `references/craft-rules.md`).
- Body copy capped at ~65ch; buttons and links at ≥44px tall on touch screens.
- Images: real assets from the client, or labelled placeholders with an aspect ratio. Every `<img>` has
  `alt` (`alt=""` for decoration). Text, prices and logos are HTML, never baked into an image.
- Copy: the hero says the outcome for the visitor in their words, not the product category. Buttons say
  the action ("Book a 20-minute call"), not "Submit" or "Learn more".
- The h1 breaks into at most 3 lines at 1440 and at most 4 at 390 (the audit warns above that). On
  phones that usually means 28–40px for long Russian headlines; the "no headings between 24 and 40px"
  rule from `tailwindcss` is a desktop rule and does not apply to phone sizes.
- Multilingual (ru/en): Cyrillic runs ~15–20% longer — pick a face with a real Cyrillic design, and
  give every `font-family` a second named face with Cyrillic before the generic family: if the web font
  fails, the generic `sans-serif` is often Inter or Arial.
- Nav CTA: the same action as the hero. Outlined, or filled in the same colour — never a second,
  different filled action on the first screen.
- Forms: errors appear on submit or while typing, and their space is reserved (`min-height` on the
  message slot), so nothing below jumps when an error comes or goes. Checkboxes (consent, terms) are
  visible controls with a label whose hit area is ≥44px tall; a custom checkbox keeps the real `<input>`
  focusable and inside its `<label>`.
- If the hero has no photo and no proof, the "hint of proof" under the CTA is one checkable fact from the
  client (registration number, years of work, a date) — or nothing. Never a placeholder styled as proof.

## Phase 5 — Verify

1. `/done artifacts/<slug>/index.html` (pure HTML works over `file://`).
2. Run the audit at both widths: paste the function from `landing-audit.js` into
   `mcp__chrome-devtools__evaluate_script` at 1440×900, then emulate 390×844 and run it again.
   No Chrome DevTools MCP → `node .claude/skills/landing-page/run-audit.cjs artifacts/<slug>/index.html`
   (Playwright or Puppeteer; prints both verdicts and saves screenshots to `.claude/landing-audit/`;
   add `--offline` once to see the page when web fonts and CDNs fail).
   - `FAIL` (horizontal scroll, not exactly one h1, broken image, unreachable checkbox) → fix before
     anything else.
   - `WARN` → fix, or keep with a one-line reason in the summary (e.g. a deliberate second filled button
     in a pricing table).
   - `INFO contrast-unknown` → text on a photo/gradient: check it by eye in the screenshot.
3. If the page has a form, walk it at 390 by hand (DevTools `fill` / `click`, or the runner's
   screenshots): submit empty, read the errors, fix one field, then tap the consent checkbox — the tap
   must land, and nothing may jump. The audit cannot see layout shifts.
4. `Skill: verify-artifact` for the vision pass — look especially at the first screen at 1440 and at 390:
   are the promise and the action visible without scrolling, and does the hero carry one real fact?
5. Summary to the user: screenshot path (`.claude/last-preview.png`), audit verdicts at both widths, the
   list of placeholders the client must fill (blocking ones first), and whether the DESIGN.md linted.

## Phase 6 — Next steps to offer

- 2–3 hero variants side by side → `/wireframe` (greyscale) or copy the hero band into `index v2.html`
- Live knobs (accent colour, display size, density) → `/make-tweakable`
- One file to send → `/export-standalone`; PDF for approval → `/export-pdf`
- Save the page's DESIGN.md to `~/.claude/design-systems/<client>/` for the next page
