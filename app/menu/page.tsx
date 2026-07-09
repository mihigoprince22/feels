import type { Metadata } from "next";
import MenuBrowser from "@/components/MenuBrowser";
import { site, whatsappHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Menu — Coffee, Breakfast, Lunch & Dinner",
  description:
    "The full Feels menu: hand-roasted specialty coffee, African tea, fresh juices and smoothies, Rolex and chapatti, burgers, fajitas, grilled fish and more. Prices in RWF.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="pb-6 pt-10 md:pt-14">
        <h1 className="font-display text-4xl sm:text-5xl">The Menu</h1>
        <p className="mt-3 max-w-xl text-lg text-espresso">
          “{site.tagline}.” From the first espresso to a late Share Platter —
          everything is made in our kitchen, priced in Rwandan francs.
        </p>
      </div>
      <MenuBrowser />
      <div className="mx-auto mt-16 max-w-3xl rounded-3xl bg-cream-soft p-8 text-center">
        <h2 className="font-display text-2xl">Found your next favourite?</h2>
        <p className="mt-2 text-espresso">Message us on WhatsApp and we’ll keep the table warm.</p>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 items-center rounded-full bg-chocolate px-7 font-semibold text-cream transition-colors hover:bg-chocolate-deep"
        >
          Book a table
        </a>
      </div>
    </div>
  );
}
