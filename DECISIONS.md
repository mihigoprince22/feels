# DECISIONS.md

Every assumption, unverified fact, resolved inconsistency and placeholder in
the Phase-1 site — with the exact questions to answer before sharing publicly.

## Price resolutions — ACCEPTED by owner 2026-07-10 (no further action)

The owner has signed off on the prices as extracted; the items below stay as
shipped. Kept for the record only.

The menu PDF's text layer is internally inconsistent in the Liquor & Whisky
column. Resolved using the clearly-aligned category-page values (verified at
300 DPI), per the brief:

1. **Jack Daniel bottle = 85,000 RWF** (shot 4,500). The rendered Liquor &
   Whisky section unambiguously pairs Jack Daniel with 4,500 / 85,000.
   → *Confirm: is a JD bottle really 85,000 (more than Jameson black barrel at 80,000)?*
2. **Chivas Regal bottle = 90,000 RWF** (shot 5,000). The stray "7,000 7,000"
   in the PDF's text layer is a text-stream artifact; the rendered page shows
   5,000 / 90,000 next to "Chevas".
   → *Confirm: Chivas shot 5,000 / bottle 90,000?*

While verifying, two more page-6 prices looked unusual (correctly extracted,
but worth an owner sanity-check):

3. **Pancake 7,000 RWF** and **Crêpes 5,000 RWF** — that's pancakes above
   French Toast (3,500). The PDF clearly shows these values; flagging only
   because the ordering is surprising. → *Confirm both.*

## Unverified business facts (currently live on the site)

| Fact | Value used | Source | Question for you |
|---|---|---|---|
| Address | KG 628 St, Rugando, Kigali, "Opposite the Court Boutique" | Web search + Gemini PDF | Exact? Keep the landmark line? |
| Hours | Daily 7:30 AM – 11:00 PM | **CONFIRMED by owner 2026-07-09** | — |
| Instagram | instagram.com/feels_coffeexstudio | Brief | ✔ assumed correct |
| Geo coordinates in JSON-LD | −1.9536, 30.0916 (Rugando area, approximate) | Map of Rugando | Replace with exact pin from your Maps listing |
| Cuisine list in JSON-LD | Coffee, Rwandan, European, American, Fusion | Third-party listings | OK? |
| priceRange in JSON-LD | "RWF 500 - 25,000" | Menu min/max | OK? |

## Placeholders (searchable)

| Placeholder | Where | Currently | Needed from you |
|---|---|---|---|
| ~~TODO_MAPS_LINK~~ | `data/site.ts` (`mapsLink`) | **RESOLVED: https://share.google/d4pcBiAdSgdPb6r8L (owner, 2026-07-09)** | — |
| Map embed | `data/site.ts` (`mapsEmbed`) + contact page | Keyless embed pinned by business query ("Feels Coffee, KG 628 St, Kigali") | Optional: official embed snippet from the Maps listing (Share → Embed a map) |
| TODO_FACEBOOK_URL / TODO_X_URL | `data/site.ts` (comment only — not rendered) | Omitted from site & schema | Do these profiles exist? |
| ~~TODO_DOMAIN~~ | `data/site.ts` (`url`) | **RESOLVED: https://feels-one.vercel.app (2026-07-10)** | Update again only if a custom domain is added |

Nothing invented: no reviews, no awards, no Facebook/X links are shown anywhere.

## Editorial decisions

- **Typo fixes applied on the web version only** (PDF remains the source of
  truth for print): Crapes→Crêpes, Pan cake→Pancake, Extra shoot→Extra shot,
  Croque mensieur→Croque Monsieur, Chevas→Chivas Regal, salaads→salads
  (category note), "chicken bbq wrap"→"Chicken BBQ wrap" (capitalisation),
  "Egg wood burger 7.000"→"7,000" (separator normalised).
- **Kept as printed** (not in the approved fix list, left authentic):
  "Mutziq" beer (likely Mützig), "Gin Fiz", "Spocungam Passionade",
  "African gatogo", "Napolitano pasta", "Feels Formula", "Take me to Feels",
  "Dawa", "Rolex", "Chapatti". → *Tell me if you want any of these changed.*
- **"Blackberry Coffee" signature brew** (mentioned in the Gemini brainstorm)
  is **not in the menu PDF → omitted** from the site (conservative default).
  → *Does it exist? If yes I'll add it to Coffee & Espresso.*
- The omelets note "(Served with home fries and toast)" appears under
  **Spanish Omelet** in the PDF, so it's attached to that item, not the whole
  category.
- Wine prices (7,000) are assumed **per glass** but the PDF doesn't say —
  displayed without a unit, exactly as printed.
- Copy reused from the Gemini brainstorm: hero headline "A Delightful Haven in
  the Heart of Kigali", the "Work, Relax, Connect" vibe section (laptop
  friendly / reliable Wi-Fi / terrace views / free parking). Its code and
  amber/Inter styling were discarded per the brief.
- **Terrace photo** (`space/terrace-guests.jpg`) is a genuine Feels photo but
  sourced from TortoisePath's travel blog — credited in `data/images.ts` and
  an HTML comment, first in line for replacement (see IMAGE-UPGRADE-LIST.md).
- **Getty Images flat-lay excluded** — licensed stock, does not ship.
- Wordmark is recreated typographically with Abril Fatface (closest Google
  font to the fat-face serif in the PDF). → *Send real logo files post-launch.*
- WhatsApp booking message pre-fills: "Hello Feels! I'd like to book a table.
  Name: ___ · Date: ___ · Time: ___ · Guests: ___" → *Happy with the wording?*

## What's Brewing section (added 2026-07-09)

- **Anchored sub-sections, not JS tabs.** Events/Stories are anchor-linked
  sections with pill navigation — works without JavaScript, no tab state to
  break. Conservative default.
- **Stories render as cards only** (title, date, excerpt, image). Individual
  story pages (`/whats-brewing/<slug>/`) are deliberately deferred until real
  content exists; the markdown body is stored and documented so nothing is
  wasted. → *Tell me when you want full story pages.*
- **Event JSON-LD**: emitted only when `events.json` has `status: "upcoming"`
  entries. `startDate` assumes Kigali time (UTC+2, no DST) when a `time` like
  "7:00 PM" is present; date-only otherwise.
- **Upcoming/past is a manual flag** (`status`), not computed from today's
  date — the site is fully static, so auto-expiry would silently go stale
  between deploys. Flipping the flag is part of the content workflow
  (documented in CONTENT-GUIDE.md).
- **Event/story images must be manifest paths** (from `data/images.ts`). An
  unknown path renders the card without an image rather than crashing or
  showing a broken img. Alt text comes from the curated manifest.
- **Nav breakpoint moved md→lg**: with 6 items + CTA the desktop nav wrapped
  at 768px, so the hamburger (and bottom CTA bar) now covers up to 1023px.
  Desktop nav verified single-line at ≥1024px.
- Coming-soon imagery: candlelit dinner (events) and latte art (stories),
  both from the existing extracted library. OG image: candlelit steak & wine.
- Frontmatter parsing is a ~20-line dependency-free parser (flat key: value
  only) — no gray-matter/remark added. Keep frontmatter simple.

## Questions needing answers (summary)

1. ~~Jack Daniel bottle 85,000~~ — accepted as shipped (2026-07-10)
2. ~~Chivas Regal shot 5,000 / bottle 90,000~~ — accepted as shipped (2026-07-10)
3. ~~Pancake 7,000 / Crêpes 5,000~~ — accepted as shipped (2026-07-10)
4. Address + landmark exact? Hours exact?
5. Real Google Maps place link (and exact pin coordinates)?
6. ~~Production domain~~ (feels-one.vercel.app, 2026-07-10) — Facebook/X profiles still open if they exist
7. Does "Blackberry Coffee" exist as a menu item?
8. Real logo files + any hi-res photography for the swap list?
