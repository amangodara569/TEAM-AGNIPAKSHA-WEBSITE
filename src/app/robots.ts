import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/env";

// Generate /robots.txt allowing public pages and pointing crawlers to /sitemap.xml.
export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
