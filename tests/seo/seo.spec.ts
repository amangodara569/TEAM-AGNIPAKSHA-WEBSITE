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
    expect(sitemapXml).not.toContain("/home");
    expect(sitemapXml).not.toContain("#");
    expect(sitemapXml).not.toContain("teamagnipaksha.in");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt.toLowerCase()).toContain("sitemap:");
    expect(robotsTxt).not.toContain("teamagnipaksha.in");
  });

  test("/home permanently redirects (301) to canonical / without loops", async ({ request, page }) => {
    const homeRes = await request.get("/");
    expect(homeRes.status()).toBe(200);

    const directRedirect = await request.get("/home", { maxRedirects: 0 });
    expect(directRedirect.status()).toBe(301);
    const directLocation = directRedirect.headers()["location"] ?? "";
    expect(new URL(directLocation, "http://127.0.0.1").pathname).toBe("/");

    // Trailing-slash /home/ also permanently redirects (Next.js trailing-slash 308 -> /home 301 -> /).
    const slashRedirect = await request.get("/home/", { maxRedirects: 0 });
    expect([301, 308]).toContain(slashRedirect.status());

    for (const path of ["/home", "/home/"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      expect(new URL(page.url()).pathname).toBe("/");
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(new URL(canonical ?? "").pathname).toBe("/");
    }
  });

  test("homepage has target title and valid Organization + WebSite JSON-LD", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    expect(await page.title()).toBe("Agnipaksha | Official Website");

    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(scripts.length).toBeGreaterThan(0);

    const parsed = scripts.map((raw) => JSON.parse(raw) as Record<string, unknown>);
    const org = parsed.find((item) => item["@type"] === "Organization");
    const website = parsed.find((item) => item["@type"] === "WebSite");

    expect(org?.name).toBe("Agnipaksha");
    expect(org?.logo).toBeTruthy();
    expect(Array.isArray(org?.sameAs) && org.sameAs.length).toBeGreaterThanOrEqual(3);
    expect(website?.name).toBe("Agnipaksha");
  });
});
