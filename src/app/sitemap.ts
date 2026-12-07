import type { MetadataRoute } from "next";
import { site } from "@/content/en";
import { legalDocs } from "@/content/legal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "features/", "how-it-works/", "pricing/", "about/", "contact/", "help/"];
  const legal = legalDocs.map((d) => `legal/${d.slug}/`);
  return [...pages, ...legal].map((path) => ({
    url: `${site.url}/${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.6,
  }));
}
