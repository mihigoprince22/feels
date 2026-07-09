import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ["", "/menu/", "/gallery/", "/about/", "/contact/"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path === "/menu/" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
