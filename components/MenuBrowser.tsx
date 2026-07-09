"use client";

import { useEffect, useRef, useState } from "react";
import { menu, formatPrice, type MenuCategory, type MenuItem } from "@/lib/menu";

/**
 * Full menu rendered from data/menu.json with a sticky, horizontally
 * scrollable category nav (mobile-first). Active category tracks scroll.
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
    // Keep the active pill scrolled into view within the nav strip
    const el = navRef.current?.querySelector<HTMLElement>(`[data-pill="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <div>
      <nav
        ref={navRef}
        aria-label="Menu categories"
        className="no-scrollbar sticky top-16 z-30 -mx-4 overflow-x-auto border-b border-chocolate/10 bg-cream/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6"
      >
        <div className="flex w-max gap-4">
          {menu.sections.map((section) => (
            <div key={section.id} className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-espresso">
                {section.title}
              </span>
              {section.categories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  data-pill={cat.id}
                  aria-current={active === cat.id ? "true" : undefined}
                  className={`flex min-h-10 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors ${
                    active === cat.id
                      ? "border-chocolate bg-chocolate text-cream"
                      : "border-chocolate/25 hover:bg-cream-soft"
                  }`}
                >
                  {cat.title}
                </a>
              ))}
            </div>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-3xl">
        {menu.sections.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
            <h2
              id={`${section.id}-heading`}
              className="font-display mt-14 border-b-2 border-chocolate pb-3 text-4xl sm:text-5xl"
            >
              {section.title}
            </h2>
            {section.categories.map((cat) => (
              <Category key={cat.id} category={cat} />
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

function Category({ category }: { category: MenuCategory }) {
  // Preserve sub-groups (e.g. "Additions", "Quesadillas") in order of appearance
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
    <section id={category.id} data-category-id={category.id} aria-labelledby={`${category.id}-heading`} className="mt-10">
      <h3 id={`${category.id}-heading`} className="font-display text-2xl">
        {category.title}
      </h3>
      {category.note && <p className="mt-1 italic text-espresso">{category.note}</p>}
      {groups.map((group, gi) => (
        <div key={gi}>
          {group.name && (
            <p className="mt-5 text-sm font-bold uppercase tracking-widest text-espresso">{group.name}</p>
          )}
          <ul className="mt-3 space-y-4">
            {group.items.map((item) => (
              <li key={item.name}>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold">{item.name}</span>
                  <span aria-hidden="true" className="flex-1 border-b border-dotted border-chocolate/30" />
                  {item.price !== undefined && (
                    <span className="whitespace-nowrap font-semibold">{formatPrice(item.price)}</span>
                  )}
                </div>
                {item.variants && (
                  <div className="mt-1 space-y-0.5">
                    {item.variants.map((v) => (
                      <div key={v.label} className="flex items-baseline gap-2 pl-4 text-espresso">
                        <span className="italic">{v.label}</span>
                        <span aria-hidden="true" className="flex-1" />
                        <span className="whitespace-nowrap">{formatPrice(v.price)}</span>
                      </div>
                    ))}
                  </div>
                )}
                {item.description && (
                  <p className="mt-0.5 max-w-md text-[15px] italic text-espresso">{item.description}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
