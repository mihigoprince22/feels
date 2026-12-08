import Link from "next/link";
import type { Metadata } from "next";
import SmartImage from "@/components/SmartImage";
import { images } from "@/data/images";
import { site, whatsappHref, directionsHref } from "@/data/site";
import { formatPrice } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Feels — Café & Restaurant in Kigali | Where every bite and sip feels like home",
  description:
    "Specialty coffee, fusion kitchen and a green terrace in Rugando, Kigali. Open daily 7:30 AM – 11:00 PM. Book a table on WhatsApp.",
};

const vibeFeatures = [
  {
    title: "Laptop friendly",
    text: "Reliable Wi-Fi and a quiet, easy atmosphere during the day — bring the deadline, we'll bring the coffee.",
  },
  {
    title: "Terrace views",
    text: "Green, open-air seating that slips from morning calm to fairy-light evenings.",
  },
  {
    title: "Free, accessible parking",
    text: "Drive in, settle down. Parking is free and right by the door.",
  },
];

const highlights: { name: string; price: string; note: string }[] = [
  {
    name: "Feels Chicken Loaded Fries",
    price: formatPrice(11500),
    note: "Golden grilled chicken, melted cheese and a rich creamy sauce — the plate that made the terrace famous.",
  },
  {
    name: "Feels Shared Platters",
    price: `${formatPrice(30000)} Medium · ${formatPrice(50000)} Signature`,
    note: "BBQ wings, beef shish, grilled sausages, fish fillet, chips, rice, chapati and salad — built for the table.",
  },
  {
    name: "Beef Fajita",
    price: formatPrice(10500),
    note: "Sizzling marinated beef with sautéed bell peppers and onions, served with fries or rice.",
  },
  {
    name: "Bacon Cheese Burger",
    price: formatPrice(8500),
    note: "Juicy chicken or beef patty, bacon and melted cheese — served with fries.",
  },
  {
    name: "Feels Formula",
    price: formatPrice(4000),
    note: "Our own cup — hand-roasted, poured with love.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-12 pt-10 sm:px-6 md:grid-cols-2 md:gap-12 md:pb-20 md:pt-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-feels-accent">
              Café · Restaurant · Rugando, Kigali
            </p>
            <h1 className="font-display mt-4 text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              A Delightful Haven in the Heart of Kigali
            </h1>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-feels-accent">
              {site.tagline}
            </p>
            <p className="mt-4 max-w-md text-lg text-text-muted">
              Hand-roasted coffee, a fusion kitchen and a green terrace to work,
              relax and connect — from first espresso to last candle.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full bg-btn-primary px-7 text-lg font-semibold text-btn-primary-text hover:bg-btn-primary-hover"
              >
                Book a table
              </a>
              <Link
                href="/menu/"
                className="inline-flex min-h-12 items-center rounded-full border-2 border-text-primary px-7 text-lg font-semibold hover:bg-bg-surface"
              >
                View our menu
              </Link>
            </div>
            <p className="mt-6 text-sm text-text-muted">
              {site.hours.label} · <a className="underline underline-offset-4" href={site.phoneHref}>{site.phone}</a>
            </p>
          </div>
          <div className="relative overflow-hidden rounded-3xl">
            <SmartImage
              image={images.heroTableSpread}
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* WORK, RELAX, CONNECT */}
      <section className="bg-bg-surface py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl sm:text-4xl">Work, Relax, Connect</h2>
          <p className="mt-3 max-w-2xl text-lg text-text-muted">
            We designed our space with your day in mind — strong Wi-Fi and ample
            seating for remote work, and relaxed background music that sets a
            calm, productive tone.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {/* Genuine Feels terrace photo. Source: TortoisePath (see data/images.ts) — replace with original post-launch */}
            <div className="overflow-hidden rounded-3xl">
              <SmartImage
                image={images.terraceGuests}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid gap-4">
              {vibeFeatures.map((f) => (
                <div key={f.title} className="rounded-2xl bg-bg-elevated p-6">
                  <h3 className="font-display text-xl">{f.title}</h3>
                  <p className="mt-2 text-text-muted">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE HIGHLIGHTS */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl">House favourites</h2>
            <Link href="/menu/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              Full menu →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="overflow-hidden rounded-3xl sm:row-span-2">
              <SmartImage
                image={images.heroBurgerCone}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            {highlights.map((h) => (
              <div key={h.name} className="flex flex-col justify-between rounded-3xl bg-bg-surface p-6">
                <div>
                  <h3 className="font-display text-2xl">{h.name}</h3>
                  <p className="mt-2 text-text-muted">{h.note}</p>
                </div>
                <p className="mt-4 font-semibold text-feels-accent">{h.price}</p>
              </div>
            ))}
            <div className="overflow-hidden rounded-3xl">
              <SmartImage
                image={images.latteArt}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT'S BREWING TEASER */}
      <section className="border-y border-border-subtle bg-bg-surface">
        <Link
          href="/whats-brewing/"
          className="mx-auto flex min-h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
        >
          <span className="truncate">
            <span className="font-display">What&rsquo;s Brewing</span>
            <span className="text-text-muted"> — events &amp; stories from the terrace</span>
          </span>
          <span aria-hidden="true" className="shrink-0 font-semibold">
            →
          </span>
        </Link>
      </section>

      {/* HOURS & LOCATION STRIP */}
      <section className="bg-bg-footer py-12 text-footer-text">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl">Find us in Rugando</h2>
            <p className="mt-2 text-footer-text/85">
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-footer-text"
              >
                {site.address.street}, {site.address.area}, {site.address.city}
              </a>{" "}
              — {site.address.landmark}
            </p>
            <p className="mt-1 text-footer-text/85">{site.hours.label}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact/"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-footer-text px-6 font-semibold hover:bg-footer-text hover:text-bg-footer"
            >
              Directions & contact
            </Link>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-footer-text/40 px-6 font-semibold hover:border-footer-text"
            >
              {site.instagram.handle}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
