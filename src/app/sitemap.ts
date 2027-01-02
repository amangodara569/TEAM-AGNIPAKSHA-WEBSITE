import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/env";

const STATIC_ROUTES = [
  "",
  "/blog",
  "/contact",
  "/members",
  "/projects",
  "/projects/engines",
  "/projects/motors",
  // Excluded while /projects/payload redirects to /projects
  // "/projects/payload",
  "/sponsors",
  "/privacy",
] as const;

// Generate /sitemap.xml with clean canonical URLs for every indexable page (no fragment duplicates).
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  return STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
