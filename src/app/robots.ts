import type { MetadataRoute } from "next";
import { getEnv } from "@/lib/env";

// Generate /robots.txt allowing public pages and pointing crawlers to /sitemap.xml.
export default function robots(): MetadataRoute.Robots {
  const baseUrl = getEnv().NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
