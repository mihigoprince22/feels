/**
 * IMAGE MANIFEST — every image on the site goes through this file.
 *
 * To swap an image after launch:
 *   1. Replace the file at `public/images/<path>` (keep the same filename), and
 *   2. Flip `quality` from "temp" to "final".
 * No component edits needed. See IMAGE-UPGRADE-LIST.md for the shot list.
 *
 * All photos were extracted from Feels' own menu PDF (genuine Feels photography),
 * except space/terrace-guests.jpg — see its note.
 */

export type ImageSection = "hero" | "food" | "drinks" | "space";
export type ImageQuality = "temp" | "final";

export interface SiteImage {
  /** Path under /images */
  path: string;
  alt: string;
  section: ImageSection;
  quality: ImageQuality;
  /** Intrinsic size of the current file */
  width: number;
  height: number;
  /** Attribution or sourcing note (kept out of the UI) */
  note?: string;
}

export const images = {
  heroTableSpread: {
    path: "/images/hero/table-spread.jpg",
    alt: "A wooden terrace table at Feels laid with a stacked burger, fries in a wire cone, avocado salad, iced tea and fresh juice",
    section: "hero",
    quality: "temp",
    width: 900,
    height: 1124,
  },
  heroBurgerCone: {
    path: "/images/hero/burger-fries-cone.jpg",
    alt: "Tall burger on a white plate with a cone of golden fries on the Feels terrace",
    section: "hero",
    quality: "temp",
    width: 900,
    height: 1110,
  },
  latteArt: {
    path: "/images/drinks/latte-art.jpg",
    alt: "Latte art served in a hand-painted ceramic cup at Feels",
    section: "drinks",
    quality: "temp",
    width: 900,
    height: 1185,
  },
  layeredIcedTea: {
    path: "/images/drinks/layered-iced-tea.jpg",
    alt: "Layered iced tea in a mason jar with a red straw on a wooden table",
    section: "drinks",
    quality: "temp",
    width: 900,
    height: 1110,
  },
  cocktailTrio: {
    path: "/images/drinks/cocktail-trio.jpg",
    alt: "Trio of drinks at Feels: mojito in a mason jar, tropical juice and fresh lemonade with striped straws",
    section: "drinks",
    quality: "temp",
    width: 900,
    height: 1111,
  },
  whiteWineMenu: {
    path: "/images/drinks/white-wine-menu.jpg",
    alt: "Glass of white wine beside a menu on the Feels terrace",
    section: "drinks",
    quality: "temp",
    width: 277,
    height: 426,
  },
  smoothieGreenery: {
    path: "/images/drinks/smoothie-greenery.jpg",
    alt: "Creamy smoothie in a mason jar mug with a striped straw among green plants",
    section: "drinks",
    quality: "temp",
    width: 280,
    height: 349,
  },
  chickenWrap: {
    path: "/images/food/chicken-wrap-fries.jpg",
    alt: "Grilled chicken wrap halves stacked with fresh vegetables and fries at Feels",
    section: "food",
    quality: "temp",
    width: 900,
    height: 1123,
  },
  steakChipsWine: {
    path: "/images/food/steak-chips-red-wine.jpg",
    alt: "Candlelit dinner at Feels: red wine with steak, chips and salad",
    section: "food",
    quality: "temp",
    width: 900,
    height: 1126,
  },
  saladFeelsShirt: {
    path: "/images/food/salad-feels-shirt.jpg",
    alt: "A Feels team member in a branded shirt holding a fresh garden salad bowl",
    section: "food",
    quality: "temp",
    width: 900,
    height: 1123,
  },
  wineLoadedNachos: {
    path: "/images/food/wine-loaded-nachos.jpg",
    alt: "Loaded nachos with avocado served with red wine at Feels",
    section: "food",
    quality: "temp",
    width: 220,
    height: 283,
  },
  burgerWindow: {
    path: "/images/food/burger-window.jpg",
    alt: "Cheeseburger and iced tea by the window at Feels",
    section: "food",
    quality: "temp",
    width: 277,
    height: 347,
  },
  breakfastLaptop: {
    path: "/images/space/breakfast-laptop.jpg",
    alt: "Working from Feels: laptop open next to a croissant breakfast with spiced home fries and plantains",
    section: "space",
    quality: "temp",
    width: 900,
    height: 1600,
  },
  feelsSignage: {
    path: "/images/space/feels-signage.jpg",
    alt: "The Feels sign among green leaves with a portafilter of freshly ground coffee in front",
    section: "space",
    quality: "temp",
    width: 900,
    height: 1613,
  },
  brickBarSeating: {
    path: "/images/space/brick-bar-seating.jpg",
    alt: "Bar seating against a warm brick wall with plants inside Feels",
    section: "space",
    quality: "temp",
    width: 346,
    height: 259,
  },
  eveningTerrace: {
    path: "/images/space/evening-terrace-lights.jpg",
    alt: "The Feels terrace at night, glowing with fairy lights",
    section: "space",
    quality: "temp",
    width: 277,
    height: 416,
  },
  candlelitDinner: {
    path: "/images/space/candlelit-dinner.jpg",
    alt: "Candlelit table set with wine, roses and dinner plates at Feels",
    section: "space",
    quality: "temp",
    width: 337,
    height: 421,
  },
  staffPlatter: {
    path: "/images/space/staff-carrying-platter.jpg",
    alt: "A Feels team member in a branded shirt carrying a plated dish to the table",
    section: "space",
    quality: "temp",
    width: 265,
    height: 265,
  },
  terraceGuests: {
    path: "/images/space/terrace-guests.jpg",
    alt: "Guests relaxing at wooden tables on the covered Feels terrace at dusk",
    section: "space",
    quality: "temp",
    width: 640,
    height: 480,
    note: "Source: TortoisePath (Rwanda travel blog). Replace with Feels' own terrace photo post-launch.",
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** All images, for the gallery grid */
export const galleryImages: SiteImage[] = Object.values(images);
