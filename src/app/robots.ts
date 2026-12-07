import type { MetadataRoute } from "next";
import { site } from "@/content/en";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    // Private app areas (added in Phase 2) are kept out of search results.
    rules: { userAgent: "*", allow: "/", disallow: ["/dashboard/", "/settings/", "/admin/", "/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
