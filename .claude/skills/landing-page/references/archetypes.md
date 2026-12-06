# Archetypes — style families and where to study them

All 134 files of VoltAgent/awesome-design-md (MIT, commit `dd50aa8`) sorted into 13 families. Use this
when the client has no design system: pick the family that matches the audience and the offer, read
**one or two** "study first" files (prose sections only), and write the page's own DESIGN.md.
Study the craft, not the costume — see `design-md.md` § "Studying the reference collection".

Read a file: clone once into a temporary folder (the session's scratchpad if it has one, otherwise
`/tmp`) — `git clone --depth 1 https://github.com/VoltAgent/awesome-design-md <tmp>/awesome-design-md` —
then `Read <tmp>/awesome-design-md/design-md/<name>/DESIGN.md`.

The "Signature" column is a summary across the family; single files differ. Where a file contradicts
its row, trust the file.

| Family | Fits | Signature | Study first | Also in the family |
|---|---|---|---|---|
| **Dark developer tool** (16) | dev tools, infra, CLIs | near-black base with a ladder of lighter surfaces, one bright accent, 4–8px buttons, mono labels, product or terminal hero | `linear.app`, `raycast`, `vite` | `nuxt`, `voltagent`, `warp`, `clickhouse`, `composio`, `hashicorp`, `langchain`, `resend`, `sanity`, `retool`, `sentry`, `opencode.ai`, `ollama` |
| **Light developer / docs** (26) | SaaS for builders, APIs, docs, publishing platforms | white or warm paper, ink CTA, hairline grids instead of cards, negative tracking, mono eyebrow | `tailwindcss`, `vercel`, `prisma`, `docker` | `v0`, `supabase`, `svelte`, `mintlify`, `mongodb`, `netlify`, `github`, `gitlab`, `gitbook`, `ghost`, `expo`, `huggingface`, `jenkins`, `cal`, `cursor`, `circleci`, `bitbucket`, `posthog`, `replicate`, `replit`, `planetscale`, `storybook` |
| **AI lab / AI product** (14) | AI products, research, assistants | monochrome chrome with colour only in imagery, serif or light display, prompt field as hero | `openai`, `anthropic`, `perplexity` | `claude`, `mistral.ai`, `cohere`, `deepseek`, `x.ai`, `together.ai`, `minimax`, `midjourney`, `gemini`, `arc`, `character` |
| **Warm editorial** (6) | content products, wellbeing, **nonprofits**, community | cream or tinted-paper canvas (`#f3f0ee`…`#f7f4ed`), warm near-black ink, display at 300–600 and never bold (`elevenlabs`, `oura` 300; `intercom`, `mastercard` 500; `lovable` 480–600), hairlines or flat tone instead of shadows, generous reading column, real photography | `lovable`, `intercom`, `oura` | `elevenlabs`, `basecamp`, `mastercard` |
| **Friendly product SaaS** (13) | team tools, SMB software | pastel blocks behind screenshots, pill buttons, coloured chapters returning to white, closing band with a big CTA | `airtable`, `loom`, `notion` | `miro`, `monday`, `mixpanel`, `todoist`, `zapier`, `clay`, `slack`, `jobright`, `superhuman`, `sketch` |
| **Fintech trust** (12) | finance, payments, insurance, **mortgage/payment terms** | one action colour used sparingly, light display, numeric discipline, featured tier by inversion | `stripe`, `mercury`, `ramp` | `wise`, `squareup`, `coinbase`, `chase`, `nerdwallet`, `binance`, `kraken`, `revolut`, `paypal` |
| **Enterprise** (10) | B2B, consulting, data platforms | tight band padding, square or 2–4px corners, tone steps instead of cards, logos and compliance early | `snowflake`, `oracle`, `databricks` | `ibm`, `mckinsey`, `deloitte`, `algolia`, `nvidia`, `sap`, `palantir` |
| **Object / premium** (10) | cars, devices, luxury, **real-estate projects** | full-bleed photo or video, one message per screen, almost no ornament, 0px corners or one quiet pill, no shadows | `apple`, `tesla` | `bugatti`, `ferrari`, `lamborghini`, `bmw`, `bmw-m`, `ysl`, `renault`, `spacex` |
| **Commerce / photo-first** (10) | retail, marketplaces, booking | photo talks and UI stays silent, dense grids below an open hero, sticky buy/booking bar on phones | `airbnb`, `nike`, `shopify` | `meta`, `dji`, `hp`, `starbucks`, `pinterest`, `1win`, `mydealz` |
| **Media** (6) | news, publishing, entertainment | masthead, lead story, hairline rows, heavy display, small labels that never shrink | `theverge`, `wired` | `aljazeera`, `threads`, `playstation`, `spotify` |
| **Creative tools** (7) | design, video, music, builders | colour as showcase inside cards, black poster frame or white with sticky-note blocks, narrative page | `figma`, `gamma`, `framer` | `dribbble`, `webflow`, `suno`, `runwayml` |
| **Poster mass brand** (2) | telecom, mobility, mass consumer | huge capital display, one brand colour, big pill | `uber` | `vodafone` |
| **Retro** (2) | period pieces — reference only | bevels, tables, fixed width | — | `nintendo-2001`, `dell-1996` |

## The twenty files most worth reading for landing pages

Picked by the five readers for what a landing page can take from them:

| File | Take |
|---|---|
| `tailwindcss` | the most exact page: full band order, 1200px column with copy in the left half, headline capped to three lines, one eyebrow per section, "no headings between 24 and 40px" |
| `vercel` | multi-layer shadows with an inner ring, band cycle, 4…192 spacing scale, "big gaps outside, tight inside" |
| `stripe` | one filled CTA per band, the product composite as the argument, display ladder 56→48→32→26→22, tabular money |
| `v0` | an interactive hero, bands separated only by space, featured tier by badge, fading logo marquee |
| `squareup` | photo hero with serif type directly on the photo, photo → white → black rhythm, mobile collapse in detail |
| `airtable` | the fullest lesson in rhythm: a brand-colour card every 2–3 screens, 96px constant, one primary per view |
| `apple` | colour-change tiles instead of dividers, one shadow, the best responsive ladder (56→40→34→28) |
| `algolia` | dark–light–dark sequence with proof bands and a closing CTA, "one fill + one outline" |
| `databricks` | logos right under the hero, mono eyebrows, tinted multi-layer shadows, bands without borders |
| `basecamp` | fluid type without breakpoints, emphasis on the customer's words, underline every link |
| `docker` | the whole homepage named band by band, filled + outline of one height, 128px closing band |
| `ghost` | one accent per page, saved for the finale; 672px reading column; "headline = two short phrases". Take the structure, not the look: white page, Inter 700 |
| `gitbook` | a white page without colour bands: 120px between sections, 200px before the finale |
| `figma` | colour blocks as chapters, back to white between them, edge-to-edge on phones |
| `gamma` | the reusable feature-row recipe and a narrative page |
| `netlify` | the full grammar of CTAs and a gradient budget (one phrase, one word, one tier ring) |
| `openai` | monochrome interface with colour only in content; pills for controls, 6px for cards |
| `mercury` | one solid button, the rest translucent; light weights; explicit band order |
| `loom` | coloured bands on white, a single deep 3-layer shadow on the hero video |
| `oracle` | enterprise restraint: tone steps instead of cards, one ornament per page, the 37→45px tap-target fix |

Close behind: `snowflake` (complete B2B page, two-tone headline), `ramp` (restraint as a method),
`prisma` (developer landing component inventory), `retool` (input-as-hero repeated in the finale),
`palantir` (tracking as 5–6 % of size; band step that doubles on a colour change).

## For this workspace's first clients

- **Nonprofit (НКО)** — *Warm editorial* for the frame (`lovable`, `intercom`, `oura`), headline
  structure and reading column from `ghost`, photography handled as in *Commerce / photo-first*
  (`airbnb`), the donation amounts and report numbers with *Fintech* numeric discipline (`stripe`).
  Real people only with consent; no invented beneficiaries, sums or outcomes. Donation and volunteer
  sign-up are two different pages (`anatomy.md`).
- **Real-estate developer (девелопер)** — *Object / premium* for the hero and gallery (`apple`, `tesla`),
  prices "from", areas and payment terms with *Fintech* numerals (`stripe`, `mercury`), the apartment
  selector and sticky "consultation" bar from *Commerce* (`airbnb`). Renders are labelled as
  visualisation; construction progress uses dated real photos.

Neither kind of site is in the collection; these pairings are our composition and should be checked
against the client's real audience before the page is built.
