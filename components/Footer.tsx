import Link from "next/link";
import Wordmark from "./Wordmark";
import { site, whatsappHref, directionsHref } from "@/data/site";

export default function Footer() {
  return (
    <footer className="mt-20 bg-bg-footer pb-24 text-footer-text lg:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Wordmark className="text-4xl" />
          <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-footer-muted">
            {site.tagline}
          </p>
          <p className="mt-4 text-sm text-footer-muted">
            Specialty coffee · Fusion kitchen · Terrace in {site.address.area}
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl">Visit us</h2>
          <address className="mt-3 space-y-1 not-italic text-footer-text/85">
            <p>
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-footer-text"
              >
                {site.address.street}, {site.address.area}, {site.address.city}
              </a>
            </p>
            <p className="text-sm text-footer-muted">{site.address.landmark}</p>
            <p className="mt-2">
              <a
                href={directionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-footer-text"
              >
                Get Directions ↗
              </a>
            </p>
            <p>{site.hours.label}</p>
            <p className="mt-3">
              <a href={site.phoneHref} className="underline underline-offset-4 hover:text-footer-text">
                {site.phone}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="font-display text-xl">Say hello</h2>
          <ul className="mt-3 space-y-2 text-footer-text/85">
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-footer-text"
              >
                Book a table on WhatsApp
              </a>
            </li>
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-footer-text"
              >
                Instagram {site.instagram.handle}
              </a>
            </li>
            <li>
              <Link
                href="/menu/"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-footer-text"
              >
                See the full menu
              </Link>
            </li>
            <li>
              <Link
                href="/whats-brewing/"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-footer-text"
              >
                What&rsquo;s brewing at Feels →
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-footer-text/15 px-4 pt-6 text-sm text-footer-muted sm:px-6">
        <p>
          © {new Date().getFullYear()} {site.legalName} · {site.address.city}, {site.address.country}
        </p>
      </div>
    </footer>
  );
}
