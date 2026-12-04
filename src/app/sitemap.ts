import type { MetadataRoute } from "next";
import { getPosts } from "@/content/posts";
import { getEnv } from "@/lib/env";

const STATIC_ROUTES = [
  "",
  "/blog",
  "/contact",
  "/members",
  "/projects",
  "/projects/engines",
  "/projects/motors",
  "/projects/payload",
  "/sponsors",
  "/privacy",
  "/cookies",
] as const;

// Generate /sitemap.xml with absolute URLs for all pages and blog post anchors.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getEnv().NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const now = new Date();

  const pageEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = getPosts().map((post) => ({
    url: `${baseUrl}/blog#${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pageEntries, ...postEntries];
}
