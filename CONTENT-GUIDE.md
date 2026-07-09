# CONTENT-GUIDE.md — Adding events & stories to feels-one.vercel.app

This guide is for whoever keeps the "What's Brewing" page fresh. You don't
need to be a developer — you edit one file, save, and the site updates itself
(Vercel redeploys automatically ~1–2 minutes after the change lands on GitHub).

Two golden rules:

1. **Never edit component files** — only `data/events.json` and files inside
   `content/stories/`.
2. **Images must already exist in `public/images/`** — pick any path from that
   folder. Don't hot-link external images.

---

## Adding an EVENT

Open `data/events.json`. It's a list of events between square brackets `[ ]`.
Paste a new block inside the brackets (add a comma between blocks):

```json
{
  "slug": "game-night-august",
  "title": "Game Night on the Terrace",
  "date": "2026-08-21",
  "time": "7:00 PM",
  "description": "Board games, loaded fries and lemonade under the fairy lights. Bring a friend.",
  "image": "/images/space/evening-terrace-lights.jpg",
  "cta": "https://wa.me/250791938496?text=RSVP%20Game%20Night%20-%20Name:%20",
  "status": "upcoming"
}
```

Field by field:

| Field | Required? | What it is |
|---|---|---|
| slug | yes | A short unique id, lowercase-with-dashes. Never reuse one. |
| title | yes | The event name shown on the card. |
| date | yes | `YYYY-MM-DD`. Upcoming events show soonest first. |
| time | no | Human time like `"7:00 PM"`. Shown next to the date. |
| description | yes | One or two warm sentences. |
| image | no | A path from `public/images`, e.g. `"/images/space/candlelit-dinner.jpg"`. |
| cta | no | A WhatsApp link for RSVPs — shows an "RSVP on WhatsApp" button. |
| status | yes | `"upcoming"` or `"past"`. |

**After the event happens:** change its `status` to `"past"` — it moves under
"Recent moments" automatically (RSVP button disappears).

**Empty is fine:** if the list is just `[]`, the page shows the warm
coming-soon panel — never delete the file itself.

⚠️ JSON is picky: every `"` and `,` matters. If the site build fails after
your edit, check for a missing comma between events or a stray trailing comma
after the last one. You can paste the whole file into https://jsonlint.com to
check.

---

## Publishing a STORY

Stories live in `content/stories/` — one file per story, ending in `.md`.
There's a reference file `_example-story.md` in that folder; it never appears
on the site (its `published` is `false`). Leave it there.

1. Create a new file in `content/stories/`, e.g. `new-single-origin.md`.
2. Paste this template and fill it in:

```markdown
---
title: "A new single origin lands at Feels"
date: "2026-08-01"
excerpt: "This month's beans come from the hills of Huye — here's what to taste for in your next cup."
image: "/images/drinks/latte-art.jpg"
published: true
---

Write the story itself here, in plain text.
```

- `date` is `YYYY-MM-DD` — newest stories appear first.
- `image` is optional; use any path from `public/images`.
- **`published: true` is the on/off switch.** Set it to `false` (or leave it
  out) and the story is invisible — draft safely.
- The page currently shows story **cards** (title + date + excerpt + photo).
  The text below the second `---` is stored for the full story pages planned
  in a later phase, so write it — it won't be wasted.

---

## Picking an image

Browse `public/images/` — everything in there is genuine Feels photography.
Good picks:

- Events: `/images/space/evening-terrace-lights.jpg`, `/images/space/candlelit-dinner.jpg`, `/images/space/terrace-guests.jpg`
- Coffee stories: `/images/drinks/latte-art.jpg`, `/images/space/feels-signage.jpg`
- Food stories: `/images/hero/burger-fries-cone.jpg`, `/images/food/chicken-wrap-fries.jpg`

(If you add new photos to `public/images/`, also add them to `data/images.ts`
— or ask a developer — so the site knows their size and description.)

---

## How changes go live

Save your edit → commit & push to the `main` branch on GitHub
(`mihigoprince22/feels`) → Vercel rebuilds automatically → check
https://feels-one.vercel.app/whats-brewing after ~2 minutes.
If you edit directly on github.com (pencil icon → "Commit changes"), that
counts as a push — easiest route for non-developers.
