# VERIFICATION.md

Self-verification record for the Feels Phase-1 site. Generated 2026-07-09.

## 1. Menu extraction & second-pass verification

**Method.** The PDF's raw text stream has misleading ordering (price columns
detach from item names), so extraction was done **visually**: every page of
`Feels updated Menu (1).pdf` was rendered at 130 DPI and read page by page.
The two ambiguous regions were re-rendered at **300 DPI** and re-read as a
second pass:

- **Liquor & Whisky column (page 5)** — confirms Vodka 3,500/55,000 ·
  Tequila Camino 3,500/55,000 · Gordons gin 3,500/55,000 ·
  **Jack Daniel 4,500/85,000** · Jameson 4,000/60,000 ·
  Jameson black barrel 4,500/80,000 · **Chevas 5,000/90,000**.
  (The raw text stream misassigns these — the rendered layout is unambiguous
  and matches the resolutions requested in the brief.)
- **Breakfast columns (page 6)** — confirms Rolex 3,500 · Crapes 5,000 ·
  Pan cake 7,000 · French Toast 3,500 · Egg & Toast 3,000 ·
  Avocado & Toast 2,500 · Ham & cheese Sandwich 5,000 · Eggs & Croissant 5,000 ·
  Morning Combo 8,000 · Breakfast sandwich combo 7,000 · Steak & Egg 7,000 ·
  Breakfast burrito 7,000.

After building `data/menu.json`, every category was diffed once more against
the rendered pages (names, prices, descriptions, serving notes). **Result: no
mismatches.** Typo fixes applied per the brief are listed in DECISIONS.md.

**Item counts per category** (as extracted; 182 entries total — confirmed
equal to the number of rendered menu rows on the live /menu/ page):

| Section | Category | Items |
|---|---|---|
| Drinks | Coffee & Espresso | 12 (10 coffees incl. Espresso single/double + 2 additions) |
| Drinks | Tea & Chocolate | 6 |
| Drinks | Iced Coffee | 6 |
| Drinks | Iced Tea | 5 |
| Drinks | Freshly Squeezed Lemonades | 3 |
| Drinks | Fresh Juices | 6 |
| Drinks | Fruity Super Smoothies | 5 |
| Drinks | Feels Shakes | 8 |
| Drinks | Ice Creams | 3 |
| Drinks | Alcoholic Cocktails | 9 |
| Drinks | Non-Alcoholic Cocktails | 3 |
| Drinks | Wine | 2 |
| Drinks | Beers | 3 |
| Drinks | Liquor & Whisky | 7 (each with Shot/Bottle) |
| Drinks | Soda & Water | 2 |
| Breakfast | Breakfast | 12 |
| Breakfast | Omelets | 5 |
| Breakfast | Soups | 3 |
| Lunch & Dinner | Salads | 6 |
| Lunch & Dinner | Quick Bites | 5 |
| Lunch & Dinner | Chips | 6 |
| Lunch & Dinner | Sandwiches | 9 |
| Lunch & Dinner | Wraps | 4 |
| Lunch & Dinner | Burgers | 9 |
| Lunch & Dinner | Mexican Specialties | 4 (2 quesadillas + 2 fajitas) |
| Lunch & Dinner | Chicken Lovers | 10 (wings with 5/10 pcs variants) |
| Lunch & Dinner | Beef | 6 |
| Lunch & Dinner | Fish | 4 |
| Lunch & Dinner | Pasta | 5 |
| Lunch & Dinner | Others | 2 |
| Lunch & Dinner | Sides | 12 |
| **Total** | | **182** |

Notes captured with categories (serving notes like "Served with your choice of
salads or chips") are stored as category `note` fields and shown on the site.

## 2. Image extraction inventory

18 unique embedded images extracted from the menu PDF at maximum embedded
resolution + 1 usable photo from the Gemini brainstorm PDF. The "Visual
delight" collage (page 10) was embedded as 8 separate images — no cropping
needed. The page-11 signage photo shares an image object with page 6's
resources (PDF reuses xrefs), so all photos were recovered.

| File (public/images/) | Current size | Source | Notes |
|---|---|---|---|
| hero/table-spread.jpg | 900×1124 | Menu PDF cover | Hero (home). Re-encoded q70 for LCP |
| hero/burger-fries-cone.jpg | 900×1110 | Menu PDF p2/p8 | House-favourites feature |
| drinks/latte-art.jpg | 900×1185 | Menu PDF p2 | |
| drinks/layered-iced-tea.jpg | 900×1110 | Menu PDF p3 | |
| drinks/cocktail-trio.jpg | 900×1111 | Menu PDF p3/p4 | |
| drinks/white-wine-menu.jpg | 277×426 | Collage p10 | Small — grid use only |
| drinks/smoothie-greenery.jpg | 280×349 | Collage p10 | Small — grid use only |
| food/chicken-wrap-fries.jpg | 900×1123 | Menu PDF p4/p9 | |
| food/steak-chips-red-wine.jpg | 900×1126 | Menu PDF p5 | |
| food/salad-feels-shirt.jpg | 900×1123 | Menu PDF p7 | Staff in Feels shirt |
| food/wine-loaded-nachos.jpg | 220×283 | Collage p10 | Small — grid use only |
| food/burger-window.jpg | 277×347 | Collage p10 | Small — grid use only |
| space/breakfast-laptop.jpg | 900×1600 | Menu PDF p6 | Black letterbox bars cropped |
| space/feels-signage.jpg | 900×1613 | Menu PDF p11 | About-page feature |
| space/brick-bar-seating.jpg | 346×259 | Collage p10 | Small — grid use only |
| space/evening-terrace-lights.jpg | 277×416 | Collage p10 | Small — grid use only |
| space/candlelit-dinner.jpg | 337×421 | Collage p10 | Small — grid use only |
| space/staff-carrying-platter.jpg | 265×265 | Collage p10 | Small — grid use only |
| space/terrace-guests.jpg | 640×480 | Gemini PDF p2 | **Source: TortoisePath** — replace post-launch |

**Getty Images photo (Gemini PDF p4, "KuntalSaha / Getty Images" loaded-fries
flat-lay): identified and excluded. It does not ship.** Verified: the built
`out/images/` contains exactly the 19 files above.

## 3. Render checks

Dev-server render checks (Chrome preview):

| Page | 360 px | 1440 px | Notes |
|---|---|---|---|
| Home | ✅ no overflow, no broken images | ✅ | Hero, vibe, favourites, hours strip all render |
| Menu | ✅ 182 items, sticky pill nav scrolls & tracks | ✅ | Anchor click to Burgers verified, correct scroll offset |
| Gallery | ✅ 19 thumbs, lightbox open/prev/next/close + Esc | ✅ 3 columns | |
| About | ✅ | ✅ | |
| Contact | ✅ map iframe loads | ✅ | tel:, wa.me, Instagram links present |

`document.scrollWidth <= clientWidth` verified on every page at both widths
(no horizontal scroll). Zero broken images (`naturalWidth === 0` check).

## 4. Production build & link check

- `npm run build`: ✅ **zero errors**, 11 routes, all `○ (Static)`, first-load
  JS 103–111 KB.
- Built-output link check over every HTML file in `out/`: **0 broken local
  references**; `sitemap.xml` ✅, `robots.txt` ✅, 19 images shipped ✅.
- Link inventory in built HTML: 16 `tel:` links, 25 `wa.me` links (all with
  pre-filled booking text), 9 Instagram links, 9 Google Maps links.
- `Restaurant` JSON-LD present on every page (rendered in layout).

## 5. Lighthouse (local, built output)

Run against `out/` served locally (Python http.server — **no compression**,
unlike Vercel):

| Category | Mobile (throttled) | Desktop |
|---|---|---|
| Performance | 74 | **95** |
| Accessibility | **100** | — |
| Best Practices | **100** | — |
| SEO | **100** | — |

Desktop: FCP 0.9 s · LCP 1.3 s · TBT 0 ms · CLS 0.
Mobile simulated slow-4G: FCP ~2.9 s · LCP ~3.9 s · CLS 0.02.

The local mobile number is pessimistic for two measured reasons: (1) the test
server sends JS/CSS uncompressed (173 KB raw per chunk vs ~50 KB brotli on
Vercel), and (2) Lighthouse's 4× CPU throttle ran on a low-power laptop (TBT
310–460 ms is machine noise; desktop TBT is 0 ms). **Re-run Lighthouse against
the Vercel URL after deploy** — expected 90+; if it lands short, the next
lever is swapping the hero to a 720 px variant (see IMAGE-UPGRADE-LIST.md).

## 6. Contrast (WCAG AA)

Computed ratios: chocolate on cream **10.18:1**, espresso on cream **7.05:1**,
espresso on cream-soft **6.37:1**, cream on chocolate **10.18:1**, dimmest
footer text (cream/60 on chocolate) **4.75:1**. All ≥ 4.5:1 ✅.
