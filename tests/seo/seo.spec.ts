import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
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

// Verify metadata, canonicals, Open Graph, Twitter cards, heading order, sitemap, robots, and JSON-LD.
test.describe("SEO checks", () => {
  for (const route of ROUTES) {
    test(`${route} has valid SEO metadata, heading hierarchy, and lang`, async ({ page }) => {
      await page.goto(route, { waitUntil: "domcontentloaded" });

      const lang = await page.locator("html").getAttribute("lang");
      expect(lang).toBeTruthy();

      const title = await page.title();
      expect(title.length).toBeGreaterThanOrEqual(10);
      expect(title.length).toBeLessThanOrEqual(70);

      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThanOrEqual(50);
      expect(description?.length ?? 0).toBeLessThanOrEqual(170);

      const robotsLocator = page.locator('meta[name="robots"]');
      if ((await robotsLocator.count()) > 0) {
        const robotsMeta = await robotsLocator.getAttribute("content");
        expect(robotsMeta ?? "").not.toMatch(/noindex/i);
      }

      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
      await expect(page.locator('meta[property="og:description"]')).toHaveCount(1);
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveCount(1);

      await expect(page.locator("h1")).toHaveCount(1);
    });
  }

  test("/sitemap.xml and /robots.txt resolve with valid entries", async ({ request }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("<urlset");
    expect(sitemapXml).toContain("/blog");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt.toLowerCase()).toContain("sitemap:");
  });

  test("JSON-LD scripts parse as valid JSON with expected schema types", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(scripts.length).toBeGreaterThan(0);

    const types = scripts.map((raw) => (JSON.parse(raw) as { "@type"?: string })["@type"]);
    expect(types).toContain("Organization");
    expect(types).toContain("WebSite");
  });
});
