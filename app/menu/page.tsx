import type { Metadata } from "next";
import MenuBrowser from "@/components/MenuBrowser";
import { site, whatsappHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Menu — Coffee, Breakfast, Lunch & Dinner",
  description:
    "The full Feels menu: hand-roasted coffee served hot or cold, Feels Chai, fresh juices, cocktails, a new wine list, breakfast combos, burgers, fajitas, steaks and shared platters. Prices in RWF, plus the printed menu PDF.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="pb-6 pt-10 md:pt-14">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-feels-accent">
          {site.tagline}
        </p>
        <h1 className="font-display mt-2 text-4xl sm:text-5xl">The Menu</h1>
        <p className="mt-3 max-w-xl text-lg text-text-muted">
          From the first espresso to a late Signature Platter — everything is
          made in our kitchen, priced in Rwandan francs. Prefer the printed
          version? It’s embedded at the bottom of the page.
        </p>
      </div>
      <MenuBrowser />
      <div className="mx-auto mt-16 max-w-3xl rounded-3xl bg-bg-surface p-8 text-center">
        <h2 className="font-display text-2xl">Found your next favourite?</h2>
        <p className="mt-2 text-text-muted">Message us on WhatsApp and we’ll keep the table warm.</p>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 items-center rounded-full bg-btn-primary px-7 font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover"
        >
          Book a table
        </a>
      </div>
    </div>
  );
}
