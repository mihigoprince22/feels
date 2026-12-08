import { site, whatsappHref, directionsHref } from "@/data/site";

/**
 * Mobile/tablet sticky action bar: Call · WhatsApp · Directions.
 * Hidden on lg+ where the header CTA takes over.
 */
export default function StickyCtaBar() {
  const actions = [
    { href: site.phoneHref, label: "Call", external: false },
    { href: whatsappHref(), label: "WhatsApp", external: true },
    { href: directionsHref(), label: "Directions", external: true },
  ];
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-footer-text/15 bg-bg-footer text-footer-text lg:hidden">
      <nav className="mx-auto flex max-w-lg" aria-label="Quick actions">
        {actions.map((a, i) => (
          <a
            key={a.label}
            href={a.href}
            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`flex min-h-14 flex-1 items-center justify-center text-[15px] font-semibold ${
              i > 0 ? "border-l border-footer-text/20" : ""
            }`}
          >
            {a.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
