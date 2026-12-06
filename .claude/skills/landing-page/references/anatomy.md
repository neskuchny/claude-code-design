# Landing anatomy — bands and heroes

Distilled from the 134 DESIGN.md files of VoltAgent/awesome-design-md (MIT, commit `dd50aa8`).
Counts say how many of those files show a pattern; a pattern seen in one file is marked as such.
The collection describes how pages **look** — it holds no conversion data, so nothing here is a
measured effect on sign-ups. Treat it as "what well-crafted sites converge on".

## The common skeleton

Most marketing homepages in the collection reduce to the same order:

| # | Band | Job | Notes from the collection |
|---|---|---|---|
| 1 | **Nav** | where am I, how do I act | primary CTA stays visible on mobile next to the hamburger (~26 files) |
| 2 | **Hero** | the promise + one action | one filled button + one quiet one (outline, ghost, text-with-arrow) |
| 3 | **Proof strip** | "people like me use it" | monochrome customer logos at one height, straight under the hero (~25 files) |
| 4 | **Features** | what changes for the visitor | 3-up cards, or alternating text/visual rows (sides swap row by row) |
| 5 | **How it works / product depth** | lower the "is it hard?" doubt | numbered steps, a demo, a code or UI walkthrough |
| 6 | **Proof, deep** | believable evidence | numbers with source, one quote with a real name and role, analyst/award, case |
| 7 | **Pricing** | the cost doubt | densest band; one featured tier; comparison table below |
| 8 | **FAQ** | the last objections | accordion; answers in plain language |
| 9 | **Closing CTA band** | ask again | the same action as the hero, more air than any other band (~35 files) |
| 10 | **Footer** | everything else | often the inverted surface (dark under a light page) |

Cut a band you cannot fill with real material. A page of five honest bands beats ten padded ones.

**Cut or placeholder — which one.** Judge each band by what it carries:

| Band carries | Material missing | Do |
|---|---|---|
| Terms the action depends on — price, date, place, duration, requirements | any | keep the band with marked placeholders and list them as **blocking**: the page does not ship without them. Better: ask before building (Phase 1). |
| Proof the client said exists ("we have quotes", "we report numbers") | the exact text | keep **one** labelled slot per item, not a grid of invented-looking cards |
| Proof the client does not have | — | cut the band |
| Anything else (features, story, team, FAQ) | more than half of its text | cut the band |

Images are not counted: a photo slot labelled with what to shoot is fine in any kept band.

Repeating the **same** primary action in nav, hero and closing band is normal (`todoist` does all three);
introducing a *different* primary action halfway down is not. In the nav, that action is a compact
button — outlined or filled, but if filled it is the same colour as the hero button, so the first screen
never shows two *different* filled actions. The audit treats the nav as its own band.

### Feature row recipe

One recipe recurs (`gamma`, `docker`, `github`, `gitbook`, `huggingface`, `jobright`, `ghost`):
eyebrow label → two-line heading → one paragraph (≤3 lines) → up to three short bullet lines → visual
on the other side. On a phone: text first, visual below (most files; a few put the product panel
first — pick one order for the whole page).

## Hero types — choose by the asset you actually have

| Hero | Use when | Study |
|---|---|---|
| **Product composite** — real UI, layered panels, floating above a soft backdrop | there is a real product screen | `stripe`, `supabase`, `notion`, `ghost`, `raycast`, `expo`, `bitbucket`, `cal`, `linear.app` |
| **Type-led** — the headline is the hero, no image | the idea is the product, or no visual asset yet | `tailwindcss`, `x.ai`, `airtable`, `cohere`, `mckinsey`, `framer`, `figma` |
| **Full-bleed photo / video** | the thing is physical or emotional (a place, a car, people) | `tesla`, `apple`, `nike`, `squareup`, `ferrari`, `bugatti`, `deloitte` |
| **Interactive** — the product's first input is the hero (prompt, search, converter, booking form) | one action starts the value, no sign-up needed | `v0`, `perplexity`, `retool`, `replit`, `gemini`, `uber`, `wise`, `airbnb` |
| **Code / terminal** | the buyer is a developer who installs it | `ollama`, `opencode.ai`, `vite`, `nuxt`, `clickhouse`, `warp` |
| **Atmosphere** — gradient, glow or texture behind type or product | only as a backdrop for one of the above, never alone | `stripe`, `vercel`, `mintlify`, `elevenlabs`, `storybook` |

Rules that ride with the hero:

- **Show the product, not an illustration of the product** (`cal`, `claude`, `clickhouse`, `miro`,
  `notion`, `nuxt`). No stock photo in place of the product. No SVG drawing of a fake interface —
  in this workspace, a labelled placeholder until the client sends the real screen.
- A screenshot sits on a **backing plate** (pastel, tinted, or gradient panel) rather than as a bare
  rectangle (`loom`, `monday`, `miro`, `notion`, `mixpanel`, `netlify`, `bitbucket`), and is never
  cropped mid-UI (`intercom`, `linear.app`, `framer`, `figma`). It may bleed over the band's bottom edge
  (`ghost`, `langchain`).
- The **only** strong shadow on the page usually belongs to the floating hero mockup (~30 files);
  `sap`: "shadow is reserved for depicting an interface, not for building one".
- Photo heroes: text on the photo needs a scrim (30–50% darkening, `deloitte`) or a calm zone of the
  photo; re-crop 16:9 → 4:5 on phones rather than shrinking (`nike`, `nvidia`, `apple`, `bmw`).
- Headline width: cap it so it breaks into 2–3 lines on desktop (`tailwindcss` caps at 1000px for
  three lines; most heading columns are 600–760px).

## Page goals — band sequences

The collection is mostly software, finance and premium brands. The sequences below for nonprofits and
real-estate developers are **our composition** from the same parts — not observed in the collection.

**Product sign-up (SaaS, app):** nav → hero (product composite) → logos → 3 feature rows → how it works →
quote + numbers → pricing → FAQ → closing CTA → footer.

**Demo / sales call (B2B, enterprise):** nav → hero (type-led or composite, CTA "Book a demo") → logos →
problem → 3 outcomes → case study with the client's own number → security/compliance strip →
closing CTA with what happens on the call → footer. Enterprise pages run tighter section padding
(48–64px, `oracle`, `nvidia`) and fewer colours.

**Service / agency lead:** nav → hero (outcome + one form or "Discuss a project") → selected work (real
cases, one line each) → services as rows → process steps → team with real faces → quote → closing
form → footer.

**E-commerce product / object:** nav → full-bleed photo hero → key specs as 3–4 large numbers →
gallery → details rows → price + buy as a sticky bar on phones (`meta`, `airbnb`) → reviews → footer.

**Event / registration:** nav → hero (date, place, one action) → speakers/program → who it is for →
practical info (where, how much, what to bring) → closing registration → footer.

**Nonprofit — donate:** nav (with "Donate" always visible) → hero (real photo of the people or the work
if the organisation has one with consent, otherwise type-led; one sentence of what a gift does) → what
the money does, in concrete units the organisation itself reports → one story with a real person's
consent → accountability (reports, registration, where to read the annual report) → ways to help
(donate / volunteer / partner, but one filled button) → closing donate band with amount presets →
footer with legal details.

**Nonprofit — volunteer sign-up:** nav (with "Sign up for a shift" visible) → hero (what the volunteer
does, in one line; the first step is small — "one shift", "two hours") → what a shift looks like (where,
when, how long, what to bring, who can come — age, documents, health) → what happens after you sign up
(confirmation, briefing, first shift) → one voice of a volunteer or coordinator, with consent → the
organisation in two lines (registration, how long it works) → closing sign-up form (name, contact,
preferred day; consent to personal data processing as a visible checkbox with its own label) → footer
with legal details. The practical band is the one people scroll for — it goes right after the hero,
not near the end. Never "Donate" as a second filled button on this page.

**Real-estate developer — residential project:** nav (with "Choose an apartment" or "Get a
consultation") → full-bleed photo/render hero of the project (renders labelled as visualisation) →
location and what is nearby → architecture and courtyard → apartment selector or layouts with area
and price "from" (tabular figures) → construction progress (dated photos) → mortgage/payment terms →
developer's track record (completed projects) → closing consultation form → footer with legal disclosure.
Photo-first, low ornament: study `tesla`, `apple`, `squareup`, `airbnb` for photo handling and
`stripe` for numeric type.

## Mobile anatomy (what most files agree on)

- Navigation collapses below ~768px; the primary CTA stays in the bar.
- Grids drop columns (4 → 2 → 1 or 3 → 2 → 1); cards are not squeezed.
- Split heroes stack text + CTA first, visual second; multi-panel composites become one panel —
  the most actionable one.
- Code blocks, wide tables and chip rows scroll sideways inside their own container; the page never does.
- Pricing comparison becomes an accordion per tier, or a table with sticky row labels that scrolls
  sideways; the featured tier stays featured in the stack.
- Side panels (filters, booking, price) become a bottom sheet or sticky bottom bar with the price and the CTA.
- CTAs stretch to full width or stack.
- Footer columns fold into an accordion.
