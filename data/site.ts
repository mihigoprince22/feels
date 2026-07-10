/**
 * Single source of truth for business facts and links.
 * Anything marked TODO_ or "unverified" is listed in DECISIONS.md —
 * update here and the whole site follows.
 */

export const site = {
  name: "Feels",
  legalName: "Feels Coffee & Studio",
  tagline: "Where every bite and sip feels like home",
  headline: "A Delightful Haven in the Heart of Kigali",

  // UNVERIFIED — confirm before sharing publicly (see DECISIONS.md)
  address: {
    street: "KG 628 St",
    area: "Rugando",
    city: "Kigali",
    country: "Rwanda",
    landmark: "Opposite the Court Boutique",
  },

  // CONFIRMED by owner (2026-07-09)
  hours: {
    label: "Open Daily · 7:30 AM – 11:00 PM",
    opens: "07:30",
    closes: "23:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },

  phone: "+250 791 938 496",
  phoneHref: "tel:+250791938496",

  whatsapp: {
    number: "250791938496",
    bookingMessage:
      "Hello Feels! I'd like to book a table. Name: ___ · Date: ___ · Time: ___ · Guests: ___",
  },

  instagram: {
    handle: "@feels_coffeexstudio",
    url: "https://instagram.com/feels_coffeexstudio",
  },

  // Google Maps place link — CONFIRMED by owner (2026-07-09)
  mapsLink: "https://share.google/d4pcBiAdSgdPb6r8L",
  // Keyless embed pinned to the business listing (verified to resolve to Feels Coffee)
  mapsEmbed:
    "https://www.google.com/maps?q=Feels+Coffee,+KG+628+St,+Kigali,+Rwanda&z=16&output=embed",

  // Live Vercel deployment — update if a custom domain is added later
  url: "https://feels-one.vercel.app",

  // TODO_FACEBOOK_URL / TODO_X_URL — add if Feels has these profiles
} as const;

export function whatsappHref(message: string = site.whatsapp.bookingMessage): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function directionsHref(): string {
  return site.mapsLink;
}
