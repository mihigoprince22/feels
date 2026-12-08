import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SmartImage from "@/components/SmartImage";
import { images, galleryImages, type SiteImage } from "@/data/images";
import { site, whatsappHref } from "@/data/site";
import {
  getUpcomingEvents,
  getPastEvents,
  formatEventDate,
  eventStartDateIso,
  type FeelsEvent,
} from "@/lib/events";
import { getPublishedStories, formatStoryDate, type Story } from "@/lib/stories";

export const metadata: Metadata = {
  title: { absolute: "What's Brewing — Events & Stories at Feels" },
  description:
    "Game nights, live music, tastings and community evenings at Feels in Rugando, Kigali — plus stories from behind the bar. See what's warming up.",
  openGraph: {
    title: "What's Brewing — Events & Stories at Feels",
    description:
      "Events, evenings and stories from our corner of Rugando — always something warming up.",
    images: [
      {
        url: images.steakChipsWine.path,
        width: images.steakChipsWine.width,
        height: images.steakChipsWine.height,
        alt: images.steakChipsWine.alt,
      },
    ],
  },
};

const HOST_MESSAGE =
  "Hello Feels! I'd like to host an evening at Feels. Idea: ___ · Date: ___ · Guests: ___";

/** Resolve a manifest entry from a public path so alt text and dimensions stay curated. */
function findImage(path?: string): SiteImage | undefined {
  return path ? galleryImages.find((img) => img.path === path) : undefined;
}

export default function WhatsBrewingPage() {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();
  const stories = getPublishedStories();

  // Event schema activates only when upcoming events exist
  const eventsJsonLd =
    upcoming.length > 0
      ? upcoming.map((e) => ({
          "@context": "https://schema.org",
          "@type": "Event",
          name: e.title,
          description: e.description,
          startDate: eventStartDateIso(e),
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: {
            "@type": "Place",
            name: "Feels",
            address: {
              "@type": "PostalAddress",
              streetAddress: `${site.address.street}, ${site.address.area}`,
              addressLocality: site.address.city,
              addressCountry: "RW",
            },
          },
          organizer: { "@type": "Organization", name: site.legalName, url: site.url },
          ...(e.image ? { image: `${site.url}${e.image}` } : {}),
          ...(e.cta ? { url: e.cta } : {}),
        }))
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 md:pt-14">
      {eventsJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
        />
      )}

      <h1 className="font-display text-4xl sm:text-5xl">What&rsquo;s Brewing</h1>
      <p className="mt-3 max-w-xl text-lg text-text-muted">
        Events, evenings and stories from our corner of Rugando — always
        something warming up.
      </p>

      <nav aria-label="What's Brewing sections" className="mt-8 flex gap-3">
        <a
          href="#events"
          className="inline-flex min-h-11 items-center rounded-full border-2 border-text-primary px-6 font-semibold transition-colors hover:bg-bg-surface"
        >
          Events
        </a>
        <a
          href="#stories"
          className="inline-flex min-h-11 items-center rounded-full border-2 border-text-primary px-6 font-semibold transition-colors hover:bg-bg-surface"
        >
          Stories
        </a>
      </nav>

      {/* EVENTS */}
      <section id="events" aria-labelledby="events-heading" className="mt-14">
        <h2 id="events-heading" className="font-display border-b-2 border-text-primary pb-3 text-3xl sm:text-4xl">
          Events
        </h2>

        {upcoming.length === 0 && past.length === 0 ? (
          <EventsComingSoon />
        ) : (
          <>
            {upcoming.length > 0 && (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {upcoming.map((e) => (
                  <EventCard key={e.slug} event={e} />
                ))}
              </div>
            )}
            {past.length > 0 && (
              <>
                <h3 className="font-display mt-12 text-2xl">Recent moments</h3>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {past.map((e) => (
                    <EventCard key={e.slug} event={e} past />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </section>

      {/* STORIES */}
      <section id="stories" aria-labelledby="stories-heading" className="mt-16">
        <h2 id="stories-heading" className="font-display border-b-2 border-text-primary pb-3 text-3xl sm:text-4xl">
          Stories
        </h2>

        {stories.length === 0 ? (
          <StoriesComingSoon />
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function EventsComingSoon() {
  return (
    <div className="mt-8 grid items-center gap-8 rounded-3xl bg-bg-surface p-6 sm:p-8 md:grid-cols-2">
      <div className="overflow-hidden rounded-2xl">
        <SmartImage
          image={images.candlelitDinner}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full object-cover"
        />
      </div>
      <div>
        <h3 className="font-display text-2xl">Something&rsquo;s always warming up at Feels</h3>
        <p className="mt-3 text-text-muted">
          Our first events are in the works — game nights, live music, tastings
          and slow terrace evenings. Follow{" "}
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-4"
          >
            {site.instagram.handle}
          </a>{" "}
          so you don&rsquo;t miss the first one.
        </p>
        <p className="mt-3 text-text-muted">Want to host your own evening at Feels? Message us.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={whatsappHref(HOST_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full bg-btn-primary px-6 font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover"
          >
            Host an evening
          </a>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full border-2 border-text-primary px-6 font-semibold transition-colors hover:bg-bg-elevated"
          >
            Follow on Instagram
          </a>
        </div>
      </div>
    </div>
  );
}

function StoriesComingSoon() {
  return (
    <div className="mt-8 grid items-center gap-8 rounded-3xl bg-bg-surface p-6 sm:p-8 md:grid-cols-2">
      <div>
        <h3 className="font-display text-2xl">Fresh stories are brewing</h3>
        <p className="mt-3 text-text-muted">
          The Feels journal — behind-the-bar posts, new menu items and coffee
          stories — is on its way. Meanwhile, the coffee&rsquo;s ready — come
          say hi.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/menu/"
            className="inline-flex min-h-12 items-center rounded-full bg-btn-primary px-6 font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover"
          >
            See the menu
          </Link>
          <Link
            href="/contact/"
            className="inline-flex min-h-12 items-center rounded-full border-2 border-text-primary px-6 font-semibold transition-colors hover:bg-bg-elevated"
          >
            Find us
          </Link>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl">
        <SmartImage
          image={images.latteArt}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}

function EventCard({ event, past = false }: { event: FeelsEvent; past?: boolean }) {
  const img = findImage(event.image);
  return (
    <article className={`overflow-hidden rounded-3xl bg-bg-surface ${past ? "opacity-90" : ""}`}>
      {img && (
        <Image
          src={img.path}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="max-h-64 w-full object-cover"
        />
      )}
      <div className="p-6">
        <p className="text-sm font-bold uppercase tracking-widest text-text-muted">
          {formatEventDate(event.date)}
          {event.time ? ` · ${event.time}` : ""}
        </p>
        <h3 className="font-display mt-2 text-2xl">{event.title}</h3>
        <p className="mt-2 text-text-muted">{event.description}</p>
        {!past && event.cta && (
          <a
            href={event.cta}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-12 items-center rounded-full bg-btn-primary px-6 font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover"
          >
            RSVP on WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}

function StoryCard({ story }: { story: Story }) {
  const img = findImage(story.image);
  return (
    <article className="overflow-hidden rounded-3xl bg-bg-surface">
      {img && (
        <Image
          src={img.path}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="max-h-56 w-full object-cover"
        />
      )}
      <div className="p-6">
        <p className="text-sm font-bold uppercase tracking-widest text-text-muted">
          {formatStoryDate(story.date)}
        </p>
        <h3 className="font-display mt-2 text-2xl">{story.title}</h3>
        <p className="mt-2 text-text-muted">{story.excerpt}</p>
      </div>
    </article>
  );
}
