import type { Metadata } from "next";
import { site, whatsappHref, directionsHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Find Us — Rugando, Kigali",
  description:
    "Feels café & restaurant: KG 628 St, Rugando, Kigali (opposite the Court Boutique). Open daily 7:30 AM – 11:00 PM. Call, WhatsApp or get directions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 md:pt-14">
      <h1 className="font-display text-4xl sm:text-5xl">Find Us</h1>
      <p className="mt-3 max-w-xl text-lg text-text-muted">
        We’re on the green side of {site.address.area} — come for breakfast,
        stay until the candles come out.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-2xl">Address</h2>
            <address className="mt-2 not-italic text-lg text-text-muted">
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-text-primary"
              >
                {site.address.street}, {site.address.area}, {site.address.city},{" "}
                {site.address.country}
              </a>
              <br />
              <span className="text-base">{site.address.landmark}</span>
            </address>
            <a
              href={directionsHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-12 items-center rounded-full border-2 border-text-primary px-6 font-semibold transition-colors hover:bg-bg-surface"
            >
              Get directions
            </a>
          </div>

          <div>
            <h2 className="font-display text-2xl">Hours</h2>
            <p className="mt-2 text-lg text-text-muted">{site.hours.label}</p>
          </div>

          <div>
            <h2 className="font-display text-2xl">Book a table</h2>
            <p className="mt-2 text-text-muted">
              Message us on WhatsApp with your name, date, time and number of
              guests — we’ll confirm right away.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full bg-btn-primary px-7 font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover"
              >
                WhatsApp us
              </a>
              <a
                href={site.phoneHref}
                className="inline-flex min-h-12 items-center rounded-full border-2 border-text-primary px-7 font-semibold transition-colors hover:bg-bg-surface"
              >
                {site.phone}
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl">Follow along</h2>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center text-lg underline underline-offset-4"
            >
              Instagram {site.instagram.handle}
            </a>
          </div>
        </div>

        <div>
          <div className="overflow-hidden rounded-3xl border border-border-subtle">
            <iframe
              src={site.mapsEmbed}
              title="Map of Feels Coffee, KG 628 St, Rugando, Kigali"
              width="600"
              height="480"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full border-0 md:h-[520px]"
            />
          </div>
          <p className="mt-2 text-sm text-text-muted">
            <a
              href={directionsHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              Open in Google Maps ↗
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
