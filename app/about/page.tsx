import type { Metadata } from "next";
import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import { images } from "@/data/images";
import { site, whatsappHref } from "@/data/site";

export const metadata: Metadata = {
  title: "About — The Story of Feels",
  description:
    "Feels is a specialty coffee shop and fusion restaurant in Rugando, Kigali — hand-roasted coffee, a kitchen that cooks across borders, and a terrace that feels like home.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 md:pt-14">
      <div className="grid items-start gap-10 md:grid-cols-2">
        <div className="max-w-prose">
          <h1 className="font-display text-4xl sm:text-5xl">
            Where every bite and sip feels like home
          </h1>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-text-muted">
            <p>
              Feels sits on a quiet green corner of {site.address.area}, Kigali —
              part coffee studio, part kitchen, all comfort. Look for the little
              black sign in the leaves and follow the smell of coffee being
              hand-roasted with full of love.
            </p>
            <p>
              Days here start slow: single-origin espresso, African tea in the
              shade, a Rolex or a Classic Breakfast while the laptop hums along on
              reliable Wi-Fi. Our kitchen cooks across borders without fuss —
              chapati and plantains next to fajitas, bacon cheese burgers beside
              coconut fish curry — because home tastes different for everyone
              who walks in.
            </p>
            <p>
              When the light goes soft, the terrace strings on its fairy lights.
              Candles come out, glasses fill, and the Signature Platter lands in the
              middle of the table. Slip into serenity — stay for one more cup,
              one more story.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-btn-primary px-7 font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover"
            >
              Book a table
            </a>
            <Link
              href="/gallery/"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-text-primary px-7 font-semibold transition-colors hover:bg-bg-surface"
            >
              See the space
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          <div className="overflow-hidden rounded-3xl">
            <SmartImage
              image={images.feelsSignage}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-3xl">
              <SmartImage
                image={images.latteArt}
                sizes="(min-width: 768px) 25vw, 50vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-3xl">
              <SmartImage
                image={images.eveningTerrace}
                sizes="(min-width: 768px) 25vw, 50vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
