import eventsData from "@/data/events.json";

export interface FeelsEvent {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  /** Human time, e.g. "7:00 PM" (optional) */
  time?: string;
  description: string;
  /** Optional path under public/, e.g. "/images/space/candlelit-dinner.jpg" */
  image?: string;
  /** Optional WhatsApp RSVP link */
  cta?: string;
  status: "upcoming" | "past";
}

const events = eventsData as FeelsEvent[];

export function getUpcomingEvents(): FeelsEvent[] {
  return events
    .filter((e) => e.status === "upcoming")
    .sort((a, b) => a.date.localeCompare(b.date)); // soonest first
}

export function getPastEvents(): FeelsEvent[] {
  return events
    .filter((e) => e.status === "past")
    .sort((a, b) => b.date.localeCompare(a.date)); // most recent first
}

/** "2026-08-15" → "Saturday, August 15, 2026" (build-time, locale-fixed) */
export function formatEventDate(date: string): string {
  const d = new Date(`${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * schema.org startDate. Kigali is UTC+2 (CAT, no DST).
 * "7:00 PM" → "2026-08-15T19:00:00+02:00"; date-only if time is absent/unparseable.
 */
export function eventStartDateIso(event: FeelsEvent): string {
  const m = event.time?.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return event.date;
  let h = parseInt(m[1], 10) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${event.date}T${String(h).padStart(2, "0")}:${m[2]}:00+02:00`;
}
