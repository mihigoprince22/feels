import menuData from "@/data/menu.json";

export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  name: string;
  price?: number;
  variants?: MenuVariant[];
  description?: string;
  /** Optional sub-grouping inside a category (e.g. "Additions", "Quesadillas") */
  group?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  note?: string;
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

export function formatPrice(price: number): string {
  return `${price.toLocaleString("en-US")} RWF`;
}
