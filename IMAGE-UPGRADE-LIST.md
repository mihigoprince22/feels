# IMAGE-UPGRADE-LIST.md

Every image currently shipping is flagged `"temp"` in `data/images.ts`
(all were extracted from the menu PDF, so none is an original camera file).

**How to swap any image — zero component edits:**
1. Export/crop the replacement to roughly the same aspect ratio.
2. Overwrite the file at the same path under `public/images/` (keep the filename).
3. In `data/images.ts`, update `width`/`height` if they changed and flip
   `quality: "temp"` → `"final"`.
4. `npm run build` — done.

Priority order (highest visual impact first):

| # | File | Now | Where it shows | Ideal replacement |
|---|---|---|---|---|
| 1 | hero/table-spread.jpg | 900×1124, re-encoded q70 | **Home hero** (largest, most seen) | Original camera file of the terrace table-spread (burger, fries cone, juices), ≥1600px long edge |
| 2 | space/terrace-guests.jpg | 640×480, third-party (TortoisePath) | Home "Work, Relax, Connect" | Your own golden-hour terrace shot with guests, landscape ≥1600px — **also removes the third-party sourcing** |
| 3 | hero/burger-fries-cone.jpg | 900×1110 | Home house-favourites (tall card) | Original of the tall burger + fries cone, or best burger post from @feels_coffeexstudio |
| 4 | drinks/latte-art.jpg | 900×1185 | Home favourites + About | Original latte-art-in-ceramic-cup shot ≥1200px |
| 5 | space/feels-signage.jpg | 900×1613 | About (lead image) | Original of the "Feels." sign among the greenery ≥1200px |
| 6 | space/evening-terrace-lights.jpg | 277×416 (soft) | About + gallery | Night terrace with fairy lights, portrait ≥1000px |
| 7 | food/chicken-wrap-fries.jpg | 900×1123 | Gallery | Original wrap photo ≥1200px |
| 8 | food/steak-chips-red-wine.jpg | 900×1126 | Gallery | Original candlelit steak + wine ≥1200px |
| 9 | food/salad-feels-shirt.jpg | 900×1123 | Gallery | Original staff-holding-salad shot ≥1200px |
| 10 | space/breakfast-laptop.jpg | 900×1600 | Gallery | Laptop + breakfast "work from Feels" scene ≥1200px |
| 11 | drinks/layered-iced-tea.jpg | 900×1110 | Gallery | Original mason-jar iced tea ≥1200px |
| 12 | drinks/cocktail-trio.jpg | 900×1111 | Gallery | Original drinks trio ≥1200px |
| 13 | space/brick-bar-seating.jpg | 346×259 (collage crop, soft) | Gallery | Interior brick wall + plants + bar stools, landscape ≥1200px |
| 14 | space/candlelit-dinner.jpg | 337×421 (collage crop) | Gallery | Candlelit table with roses ≥1000px |
| 15 | space/staff-carrying-platter.jpg | 265×265 (collage crop) | Gallery | Staff in Feels shirt serving, ≥800px square |
| 16 | food/burger-window.jpg | 277×347 (collage crop) | Gallery | Burger + iced tea by the window ≥1000px |
| 17 | food/wine-loaded-nachos.jpg | 220×283 (collage crop, softest) | Gallery | Loaded nachos + wine ≥1000px |
| 18 | drinks/white-wine-menu.jpg | 277×426 (collage crop) | Gallery | White wine on the terrace ≥1000px |
| 19 | drinks/smoothie-greenery.jpg | 280×349 (collage crop) | Gallery | Smoothie among the plants ≥1000px |

Also wanted (not images, but visual assets):

- **Real logo files** (SVG/AI/PNG) — the header/footer wordmark is currently a
  typographic recreation (Abril Fatface). Swap in `components/Wordmark.tsx`.
- **An Open-Graph-specific photo** (1200×630 landscape crop of the hero) if
  you want prettier WhatsApp/Twitter link previews — currently the portrait
  hero is used.
- Optional: a 720px hero variant if the post-deploy mobile Lighthouse run
  lands below 90 (see VERIFICATION.md §5).

New photos worth shooting for sections that currently have no dedicated image:
the **Share Platter** (home favourites card is text-only), **Chicken loaded
fries**, **Beef fajita** sizzling, and a wide daytime terrace establishing shot.
