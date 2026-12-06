# Craft rules — what well-made marketing pages agree on

Source: all 134 DESIGN.md files of VoltAgent/awesome-design-md (MIT, commit `dd50aa8`), read in full.
"N files" = how many files state or show the rule; counts are approximate (±a few) because files word
things differently. Weigh them honestly:

- Several files were written from one template (e.g. `minimax`, `mintlify`, `miro`, `mistral.ai`,
  `mongodb`, `notion` share spacing, breakpoints and shadow tables), so matching numbers there are
  closer to one voice than six.
- About 30 files call themselves "an inspired interpretation" (`stripe`, `supabase`, `vercel`, `slack`,
  `sentry`, …): a reading of the site, not a measurement. Files that say "an analysis of"
  (`tailwindcss`, `v0`, `vite`, `storybook`, `todoist`, …) quote measured positions — trust them more.
- **No file contains conversion or A/B data.** These rules describe how strong sites are built, not
  proof that they convert better.

The workspace rules in CLAUDE.md still win where they differ (e.g. no Inter, no invented numbers).

## 1. Action

| Rule | Files | Detail |
|---|---|---|
| **One filled button per band** (or per viewport). Everything else is outline, ghost, tonal or text-with-arrow. | ~45 explicit | "never two filled buttons side by side" (`gitlab`, `ramp`, `spacex`, `netlify`); `shopify`: "one and only one action per band" |
| **The primary button is ink, not the brand colour** — near-black on light, white on dark; the brand colour lives in the logo, badges, illustrations | ~48 | `airtable`, `cal`, `openai`, `prisma`, `perplexity`, `vercel`, `v0`, `figma`, `intercom`; `miro`/`oracle`: brand colour only on the logo |
| Where the brand colour *is* the action colour, it appears **only** on actions | ~35 | `stripe`, `coinbase`, `docker`, `github`, `oura` ("one blue moment per view") |
| Link colour ≠ button colour | 6 | `expo`, `gemini`, `github`, `framer`, `gitlab`, `huggingface` |
| Conversion button is bigger than the nav button | ~10 | 36 vs 50px (`basecamp`), 44 vs 56 (`coinbase`), hero CTA 52–64px (`ramp`, `snowflake`, `perplexity`, `retool`) |
| The header CTA survives every width, next to the hamburger | ~26 | `apple`, `docker`, `figma`, `raycast`, `ramp`, `revolut`, `monday` |
| Button labels say the action | — | our rule; the collection does not cover copy |

## 2. Colour

| Rule | Files | Detail |
|---|---|---|
| **One accent colour**; everything else neutrals | >80 | a second hue only with one semantic job: `chase` green = open account, `aljazeera` red = live, `binance`/`coinbase` up/down as text colour only, never fills |
| **Colour lives in content, not chrome** — photos, screenshots, illustrations, covers carry the saturation; the interface stays quiet and never samples colours from them | ~40 | `openai`, `nike`, `monday`, `mixpanel`, `v0`, `suno`, `tesla`, `raycast`, `spotify` |
| **Not pure black, not pure white** — warm canvas, tinted ink | ~35 | canvas `#fbfaf7`/`#fffdfa`/`#f5f1ec`/`#fffefb`; ink `#191a1c`/`#201515`/`#0d0c22`; dark base `#101012`, `#131313`; exceptions on purpose: `lamborghini`, `threads`, `ysl`, `uber` |
| Accent never fills large areas or body text | ~25 | `stripe`, `ramp`, `slack`, `expo`, `linear.app`, `intercom` |
| No grey "in-between" bands | 2 | `together.ai`, `vodafone` — bands are canvas, surface or inverted |
| When extracting a client's colours from their site, ignore cookie banners and third-party widgets | ~6 | `coinbase`, `composio`, `cursor`, `elevenlabs`, `expo`, `ferrari` all warn about it |

## 3. Type

**Tracking.** Negative tracking on display sizes is the most repeated typographic rule (~77 files):

- typical **−2 % to −3 % of the font size** (−1.92px at 64px, −2.16px at 72px, −2.4px at 96px);
- a tight school at **−4 % to −6 %** (`tailwindcss` −4.8/96, `v0` −4.32/72, `framer` −5.5/110,
  `palantir` 5–6 % "of size", `replit` −6 %);
- keep the **percentage** when the size steps down (`framer`, `hashicorp`) — fixed px tracking makes
  mobile headlines too loose or too tight;
- **zero** tracking for light weights (≤300), serifs, monospace, condensed and some poster faces
  (~35 files: `mckinsey`, `oracle`, `tesla`, `ibm`, `nike`, `sap` "don't add letter-spacing");
- **positive** tracking only for small caps labels and buttons: +0.04–0.1 em (≈1–1.8px at 12–18px);
- never uppercase anything larger than an eyebrow (`mastercard`, `bitbucket`, `vercel`, `uber`), unless
  the brand is a poster (`vodafone`, `spacex`, `lamborghini`).

**Line height.** Display 0.95–1.1 (~60 files; poster faces go 0.8–0.9). Body ≥1.5 (`meta`, `mintlify`,
`loom`). Leading falls as size rises (`mastercard`: 1.0 → 1.2 → 1.4). Don't relax display leading
past ~1.1 (`minimax`, `revolut`).

**Weight.** Two camps, each with a ceiling:

- *Editorial / AI / premium / most SaaS*: display at **300–600**, often 400–500 (`stripe` 300,
  `ramp` 400, `supabase` 500, `vercel` 600). ~25 files forbid bold display outright.
- *Poster / urgency / numbers / media*: **700–900** (`paypal` 900, `wise` 900, `theverge` 900,
  `binance`, `snowflake`, `uber`).
- Pick the camp from the brand and keep **one display weight**; hierarchy comes from size, not from
  mixing weights (`airtable`, `binance`, `circleci`, `ramp`, `sap`). A deliberate heavy/light contrast
  (700 headline / 300 body: `bmw`) is the exception that proves it.

**Sizes.**

| Page kind | Hero display | Files |
|---|---|---|
| SaaS, fintech, AI | 56–80px | the large majority |
| restrained, developer README, enterprise | 36–48px | `openai`, `ollama`, `nvidia`, `vercel` 48 |
| poster, media, launch | 96–144px | `tailwindcss`, `x.ai`, `wise`, `vodafone`, `replicate`, `palantir` |

A step ratio of ~0.7 recurs: **80 / 56 / 40 / 28** (`linear.app`, `hashicorp`), 72 / 56 / 40 / 28
(`intercom`). `tailwindcss`: never set a heading between 24 and 40px — leave a gap between body and
display tiers. That is a desktop rule: on phones the display tier lands at 28–40px in most files (see
Responsive below), and a long Russian h1 often needs 28–34px to stay within four lines.
Body is 16–17px; nothing readable below 12px.

**Families.** At most two. The second gets one narrow job: monospace for code, labels, metadata and
counters (~20 files); a serif for the hero or quotes (`anthropic`, `mistral.ai`, `oura`, `resend`,
`squareup`). Monospace never sets body copy (`figma`, `vercel`, `together.ai`).

**Eyebrow.** A small label over each section heading (~44 files): 12–14px, weight 500–700, uppercase
with +0.04–0.1 em, or monospace; one per section.

**Numbers.** Prices, stats and anything in columns use `font-variant-numeric: tabular-nums` (stated
only by `stripe`; ~7 more give numbers their own mono face — `binance`, `coinbase`, `databricks`,
`github`, `x.ai`). In this workspace it is a rule, because developers' price tables and stat rows
otherwise jitter. A big stat is set larger, not coloured.

**Headline emphasis.** One device, used once: a two-tone headline (second phrase muted or in the accent —
`ramp`, `snowflake`, `databricks`) or one highlighted word (`gitbook`, `sentry`). Not both.

## 4. Depth

| Rule | Files | Detail |
|---|---|---|
| **Cards get a 1px hairline, not a shadow** | ~70 | hairline ≈ 8 % ink: `0 0 0 1px rgba(0,0,0,.08)` (`vercel`, `v0`, `tailwindcss`) |
| **A shadow belongs to what floats** — the hero product mockup, menus, sticky bars, modals; `sap`: "shadow is reserved for depicting an interface, not for building one" | ~30 | |
| Hero mockup shadow recipe: blur 24–48px, alpha ≤ 0.12, negative spread, optionally tinted with the brand's dark | ~15 | `mintlify` `0 24px 48px -8px rgba(…,.12)`, `miro` `0 12px 32px -4px rgba(…,.08)`, `paypal` `0 24px 48px rgba(0,0,0,.08)` |
| If you stack shadows: 2–5 layers, each 2–10 % alpha, often with a 1px ring | ~12 | `vercel` `0 1px 1px .02, 0 2px 2px .04` + inner ring; `airbnb` `0 0 0 1px .02, 0 2px 6px .04, 0 4px 8px .10`; `loom` 3 layers |
| **On dark, elevation is a lighter surface**, not a shadow | ~15 | `#000 → #0f0f0f → #181818 → #222` (`composio`), 4 steps in `linear.app`, `raycast`; a 1px white top edge at 6–14 % (`linear.app`, `resend`) |
| Lists and sections are separated by lines and whitespace, not by turning every block into a card | ~15 | `anthropic`, `cohere`, `deepseek`, `arc`, `oracle` |

## 5. Shape

- **Pick one button shape and keep it**: pill (~63 files) or 0–8px rectangles (~50 files) — never
  both in one group (`vercel`, `v0`, `nuxt`, `storybook`, `pinterest`).
- The shape signals the category: **0px** — automotive, luxury, enterprise (`bmw`, `ferrari`, `ibm`,
  `ysl`); **4–8px** — developer tools ("developer dialect": `composio`, `cursor`, `cal`, `ramp` "don't
  round into pills"); **pill** — consumer, editorial, fintech (`apple`, `coinbase`, `stripe`, `airbnb`).
- Radius grows with the object: button < card < hero container — 8 / 12 / 16 (`cal`, `claude`),
  6 / 10 / 12 (`airtable`). Cards most often 12px.
- No in-between values: two or three radii plus the pill (`mastercard` skips 8–12, `mintlify` uses 12 or pill).
- **Full-width bands stay square** (`sap`: "don't round a full-width region", `tailwindcss`, `vite`).
  A colour block that is rounded on desktop goes edge-to-edge and square on phones (`figma`).

## 6. Space and layout

| Rule | Files | Detail |
|---|---|---|
| **Generous between bands, tight inside them** | ~25 explicit | `vercel`: "never the other way around"; inside: 16–24px gaps, 24–32px card padding |
| Band padding on desktop | most | **96px** is the mode (~30 files); 80px (~10); 112–128px (~12); hero and closing band get more air (`docker` 128 vs 96, `gitbook` 200 vs 120, `replicate` 160) |
| Dense pages (pricing, docs, enterprise) step down | ~12 | 96 → 64 → 32 inside (`mintlify`, `notion`); 48–64 throughout (`oracle`, `nvidia`, `chase` — "don't bring 100px+ B2B air to a bank") |
| Bigger step when the surface changes | 2 | `palantir`: 72px within one surface, 105px across a colour change |
| Spacing grid | ~25 | 8px base (4px for dense UIs) |
| **Container 1200–1280px** | ~65 | with 24–40px gutters; 1312–1328 inside 1440 for wide enterprise pages |
| **Reading column 620–720px** (~65ch) | ~30 | `ghost` 672, `storybook` 720, `perplexity`/`resend` 640; headline column 600–760 |
| Don't centre long text; don't centre body under a left-aligned heading | 3 | `tailwindcss`, `together.ai`, `retool` |

**Bands — two schools, both valid:**

1. *Alternate surfaces* (~35 files): canvas → tinted or inverted → canvas; never the same mode twice in
   a row (`airtable`, `bmw`, `cal`, `claude`, `clay`, `clickhouse`). Hard edges between bands, no
   gradient seams (`paypal`, `renault`, `sap`). Use the dark band as punctuation: one inverted moment,
   or dark nav + footer bracketing a light page (`mercury`, `nvidia`).
2. *One surface* (~30 files): separation by whitespace and hairlines only (`tailwindcss`, `v0`,
   `gitbook`, `raycast`, `resend`, `x.ai`).

Choose one school per page and write it into the DESIGN.md.

## 7. Atmosphere and imagery

- Gradients are **one object**: behind the hero product, on one word, or as the ring of the featured
  pricing tier. Never on buttons, never as a whole section fill, never between bands (~25 files).
- A grain, glow or mesh lives in the hero only; repeat at most once (`raycast`, `resend` one glow per section).
- Show the real product (~20 files); a screenshot sits on a tinted backing plate, never cropped mid-UI.
- Text on photos: either a 30–50 % scrim, a calm zone of the photo, or the photo itself toned down
  (`spacex`); several brands put the text beside the photo instead (`shopify`, `renault`, `perplexity`).
- Customer logos: monochrome, one height (24–32px, or 60–100px boxes), often a fading marquee;
  `planetscale` is the deliberate exception (full colour).

## 8. Pricing

- One featured tier, marked by **inversion, a 2px border, or a badge** — not a new colour (~15 files:
  `supabase`, `vercel`, `squareup`, `snowflake` "MOST POPULAR", `gitlab`, `ollama`).
- Missing feature in a comparison: a dash, not red (`retool`).
- On phones: tiers stack (4 → 2 → 1) and the featured one stays featured; the comparison becomes an
  accordion per tier or a table with sticky row labels that scrolls sideways.

## 9. Responsive

| Rule | Detail |
|---|---|
| Hero display on phones ≈ **45–55 %** of desktop for big heroes, 70–80 % for small ones; tablet ≈ 0.7 | `stripe` 56 → 48 → 32 → 26 → 22; `apple` 56 → 40 → 34 → 28; `supabase` 64 → 48 → 36 → 28; `x.ai` 96 → 48 — most land at **32–48px** |
| Or fluid type: `clamp()` / `max(rem, vw)` with no font breakpoints | `basecamp` |
| Band padding shrinks to ~0.5–0.6 | 96 → 64 → 48; 80 → 48; `superhuman` 128 → 64 |
| Tap targets ≥ 44×44 | ~40 files state it; desktop buttons at 36–40px grow to 44 on touch (`minimax`, `notion`, `replicate`, `resend`); 48 for inputs and primary CTAs is common |
| Small labels do not shrink | `theverge` keeps 11–12px |
| Photos re-crop (16:9 → 4:5), composites drop to one panel, decoration goes first | `nike`, `expo`, `stripe`, `hp` |

## 10. What the collection does not know

Do not import confidence it does not have:

- **Motion**: timings are out of scope in most files; any "150–200ms" there is the author's guess.
  Use the workspace's `animations.jsx` easing rules and keep motion subtle.
- **Form states**, validation, errors: missing in ~40 files. Design them yourself: inline message under
  the field, never only colour.
- **Hover**: many files omit it "by system policy" — a no-hover rule in a file is an artefact of the
  method, not a brand rule.
- **Mobile**: several files reconstructed mobile from desktop screenshots (`nike`, `nvidia`, `ollama`,
  `opencode.ai`, `pinterest`, `playstation`, `posthog`, `raycast`).
- **Dark themes**: mostly not captured.
- **Fonts**: nearly all display faces are proprietary; the files usually suggest Inter as a substitute,
  which this workspace forbids — pick another face with the same construction and keep the tracking
  percentage, not the px value.
- **Colours** were often eyedropped from screenshots and are approximate.
