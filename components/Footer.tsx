import Link from "next/link";
import Wordmark from "./Wordmark";
import { site, whatsappHref, directionsHref } from "@/data/site";

export default function Footer() {
  return (
    <footer className="mt-20 bg-chocolate pb-24 text-cream lg:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Wordmark className="text-4xl" />
          <p className="mt-3 max-w-xs text-cream/85">“{site.tagline}”</p>
          <p className="mt-4 text-sm text-cream/70">
            Specialty coffee · Fusion kitchen · Terrace in {site.address.area}
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl">Visit us</h2>
          <address className="mt-3 space-y-1 not-italic text-cream/85">
            <p>
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-cream"
              >
                {site.address.street}, {site.address.area}, {site.address.city}
              </a>
            </p>
            <p className="text-sm text-cream/70">{site.address.landmark}</p>
            <p className="mt-2">
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-cream"
              >
                Get Directions ↗
              </a>
            </p>
            <p>{site.hours.label}</p>
            <p className="mt-3">
              <a href={site.phoneHref} className="underline underline-offset-4 hover:text-cream">
                {site.phone}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="font-display text-xl">Say hello</h2>
          <ul className="mt-3 space-y-2 text-cream/85">
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-cream"
              >
                Book a table on WhatsApp
              </a>
            </li>
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-cream"
              >
                Instagram {site.instagram.handle}
              </a>
            </li>
            <li>
              <Link
                href="/menu/"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-cream"
              >
                See the full menu
              </Link>
            </li>
            <li>
              <Link
                href="/whats-brewing/"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-cream"
              >
                What&rsquo;s brewing at Feels →
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-cream/15 px-4 pt-6 text-sm text-cream/60 sm:px-6">
        <p>
          © {new Date().getFullYear()} {site.legalName} · {site.address.city}, {site.address.country}
        </p>
      </div>
    </footer>
  );
}
