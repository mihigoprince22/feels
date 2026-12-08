import menuData from "@/data/menu.json";

export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  name: string;
  /** Single price */
  price?: number;
  /** Dual-column prices aligned with the category's `columns` (null = not served) */
  prices?: (number | null)[];
  variants?: MenuVariant[];
  description?: string;
  /** Wine tasting notes, e.g. "Smooth · Fruity · Medium-bodied" */
  tags?: string;
  /** "New" | "Signature" | "Premium" */
  badge?: string;
  /** Optional sub-grouping inside a category (e.g. "Quesadillas") */
  group?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  note?: string;
  /** Column headings for dual pricing, e.g. ["Hot", "Cold"] or ["Shot", "Bottle"] */
  columns?: string[];
  items: MenuItem[];
}

export interface MenuSection {
  id: string;
  title: string;
  categories: MenuCategory[];
}

export interface Menu {
  currency: string;
  tagline: string;
  sections: MenuSection[];
}

export const menu = menuData as Menu;

/** Public path of the printed menu PDF (shown at the end of /menu). */
export const MENU_PDF_PATH = "/menu/feels-menu.pdf";

export function formatPrice(price: number): string {
  return `${price.toLocaleString("en-US")} RWF`;
}

/** Compact number without currency, for dense dual-column tables. */
export function formatAmount(price: number): string {
  return price.toLocaleString("en-US");
}
