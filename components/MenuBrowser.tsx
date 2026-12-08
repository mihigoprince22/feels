"use client";

import { useEffect, useRef, useState } from "react";
import {
  menu,
  formatPrice,
  formatAmount,
  MENU_PDF_PATH,
  type MenuCategory,
  type MenuItem,
} from "@/lib/menu";

const PDF_NAV_ID = "printed-menu";
const MENU_PDF_WEB_PATH = "/menu/feels-menu-web.pdf";

/**
 * Full menu rendered from data/menu.json with a sticky, horizontally
 * scrollable category nav (mobile-first). Active category tracks scroll.
 * The printed FEELS MENU.pdf is embedded as the final section.
 */
export default function MenuBrowser() {
  const [active, setActive] = useState<string>(menu.sections[0].categories[0].id);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLElement>("[data-category-id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.getAttribute("data-category-id") ?? "");
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>(`[data-pill="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  const pillClass = (id: string) =>
    `flex min-h-10 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium ${
      active === id
        ? "border-feels-accent bg-feels-accent text-feels-accent-text"
        : "border-border-subtle bg-bg-primary hover:bg-bg-surface"
    }`;

  return (
    <div>
      <nav
        ref={navRef}
        aria-label="Menu categories"
        className="no-scrollbar sticky top-16 z-30 -mx-4 overflow-x-auto border-b border-border-subtle bg-bg-primary/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6"
      >
        <div className="flex w-max gap-4">
          {menu.sections.map((section) => (
            <div key={section.id} className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-text-muted">
                {section.title}
              </span>
              {section.categories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  data-pill={cat.id}
                  aria-current={active === cat.id ? "true" : undefined}
                  className={pillClass(cat.id)}
                >
                  {cat.title}
                </a>
              ))}
            </div>
          ))}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Print</span>
            <a
              href={`#${PDF_NAV_ID}`}
              data-pill={PDF_NAV_ID}
              aria-current={active === PDF_NAV_ID ? "true" : undefined}
              className={pillClass(PDF_NAV_ID)}
            >
              Printed menu (PDF)
            </a>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl">
        {menu.sections.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
            <h2
              id={`${section.id}-heading`}
              className="font-display mt-14 border-b-2 border-text-primary pb-3 text-4xl sm:text-5xl"
            >
              {section.title}
            </h2>
            {section.categories.map((cat) => (
              <Category key={cat.id} category={cat} />
            ))}
          </section>
        ))}

        <PrintedMenu />
      </div>
    </div>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <span className="ml-2 inline-flex translate-y-[-1px] items-center rounded-full bg-feels-accent px-2 py-0.5 align-middle text-[11px] font-bold uppercase tracking-wider text-feels-accent-text">
      {label}
    </span>
  );
}

function Category({ category }: { category: MenuCategory }) {
  const groups: { name?: string; items: MenuItem[] }[] = [];
  for (const item of category.items) {
    const last = groups[groups.length - 1];
    if (last && last.name === item.group) {
      last.items.push(item);
    } else {
      groups.push({ name: item.group, items: [item] });
    }
  }

  return (
    <section
      id={category.id}
      data-category-id={category.id}
      aria-labelledby={`${category.id}-heading`}
      className="mt-10"
    >
      <h3 id={`${category.id}-heading`} className="font-display text-2xl text-feels-accent">
        {category.title}
      </h3>
      {category.note && <p className="mt-1 italic text-text-muted">{category.note}</p>}

      {category.columns ? (
        <DualPriceTable category={category} />
      ) : (
        groups.map((group, gi) => (
          <div key={gi}>
            {group.name && (
              <p className="mt-5 text-sm font-bold uppercase tracking-widest text-text-muted">{group.name}</p>
            )}
            <ul className="mt-3 space-y-4">
              {group.items.map((item) => (
                <li key={item.name}>
                  <div className="flex items-baseline gap-2">
                    <span className="font-semibold">
                      {item.name}
                      {item.badge && <Badge label={item.badge} />}
                    </span>
                    <span aria-hidden="true" className="flex-1 border-b border-dotted border-text-primary/30" />
                    {item.price !== undefined && (
                      <span className="whitespace-nowrap font-semibold">{formatPrice(item.price)}</span>
                    )}
                  </div>
                  {item.tags && (
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-feels-accent">
                      {item.tags}
                    </p>
                  )}
                  {item.description && (
                    <p className="mt-0.5 max-w-md text-[15px] italic text-text-muted">{item.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </section>
  );
}

/** Hot/Cold or Shot/Bottle pricing as a real data table (aligned columns, screen-reader friendly). */
function DualPriceTable({ category }: { category: MenuCategory }) {
  const cols = category.columns ?? [];
  return (
    <table className="mt-3 w-full border-collapse text-left">
      <caption className="sr-only">
        {category.title} prices in RWF — {cols.join(" and ")}
      </caption>
      <thead>
        <tr className="border-b border-border-subtle">
          <th scope="col" className="py-2 pr-2 text-xs font-bold uppercase tracking-widest text-text-muted">
            Item <span className="normal-case tracking-normal">(RWF)</span>
          </th>
          {cols.map((c) => (
            <th
              key={c}
              scope="col"
              className="w-20 py-2 text-right text-xs font-bold uppercase tracking-widest text-feels-accent sm:w-28"
            >
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {category.items.map((item) => (
          <tr key={item.name} className="border-b border-dotted border-border-subtle">
            <th scope="row" className="py-2.5 pr-2 font-semibold">
              {item.name}
              {item.badge && <Badge label={item.badge} />}
            </th>
            {cols.map((c, i) => {
              const p = item.prices?.[i];
              return (
                <td key={c} className="whitespace-nowrap py-2.5 text-right font-semibold tabular-nums">
                  {p == null ? (
                    <>
                      <span aria-hidden="true" className="text-text-muted">—</span>
                      <span className="sr-only">Not available</span>
                    </>
                  ) : (
                    formatAmount(p)
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Final menu section: the printed FEELS MENU.pdf, embedded inline with open/download fallbacks. */
function PrintedMenu() {
  return (
    <section
      id={PDF_NAV_ID}
      data-category-id={PDF_NAV_ID}
      aria-labelledby={`${PDF_NAV_ID}-heading`}
      className="mt-16"
    >
      <h2
        id={`${PDF_NAV_ID}-heading`}
        className="font-display border-b-2 border-text-primary pb-3 text-4xl sm:text-5xl"
      >
        Printed Menu
      </h2>
      <p className="mt-3 text-text-muted">
        The same menu you&rsquo;ll find on our tables and QR codes — browse it below, open it full
        screen, or save it to your phone.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={MENU_PDF_WEB_PATH}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center rounded-full bg-btn-primary px-6 font-semibold text-btn-primary-text hover:bg-btn-primary-hover"
        >
          Open menu PDF ↗
        </a>
        <a
          href={MENU_PDF_PATH}
          download="FEELS MENU.pdf"
          className="inline-flex min-h-12 items-center rounded-full border-2 border-text-primary px-6 font-semibold hover:bg-bg-surface"
        >
          Download full-quality PDF (29 MB)
        </a>
      </div>
      <div className="mt-6 overflow-hidden rounded-3xl border border-border-subtle bg-bg-surface">
        <iframe
          src={`${MENU_PDF_WEB_PATH}#view=FitH`}
          title="Feels printed menu (PDF) — drinks, food and wine"
          loading="lazy"
          className="block h-[75vh] min-h-[520px] w-full border-0"
        />
      </div>
      <p className="mt-2 text-sm text-text-muted">
        PDF not showing? Some phones can&rsquo;t preview PDFs inline —{" "}
        <a href={MENU_PDF_WEB_PATH} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          open it in a new tab
        </a>
        .
      </p>
    </section>
  );
}
