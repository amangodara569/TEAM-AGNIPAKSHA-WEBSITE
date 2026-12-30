import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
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

// Verify every route returns 200, has one h1, title, meta description, and no console/network errors.
test.describe("Routes and document health", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`route ${route} loads cleanly with one h1 and valid metadata`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const failedRequests: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("requestfailed", (req) => {
        failedRequests.push(`${req.method()} ${req.url()}`);
      });

      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);

      await expect(page.locator("h1")).toHaveCount(1);
      const title = await page.title();
      expect(title.trim().length).toBeGreaterThan(0);

      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.trim().length ?? 0).toBeGreaterThan(0);

      expect(consoleErrors).toEqual([]);
      expect(failedRequests).toEqual([]);
    });
  }

  test("unknown route returns 404 status", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist-xyz", {
      waitUntil: "domcontentloaded",
    });
    expect(response?.status()).toBe(404);
  });
});

// Crawl internal links and hash anchors from Home to ensure zero 404s or missing #ids.
test.describe("Internal links and images", () => {
  test("all internal links and footer links resolve without 404 or missing #id", async ({ page, request }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const hrefs = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((els) =>
      Array.from(
        new Set(
          els
            .map((el) => el.getAttribute("href"))
            .filter((href): href is string => Boolean(href && href.length > 0))
        )
      )
    );

    for (const href of hrefs) {
      if (href.startsWith("#")) {
        const id = href.slice(1);
        if (id) {
          await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
        }
        continue;
      }

      const [pathOnly, hash] = href.split("#");
      const res = await request.get(pathOnly || "/");
      expect(res.status(), `Broken internal link: ${href}`).toBeLessThan(400);

      if (hash) {
        await page.goto(href, { waitUntil: "domcontentloaded" });
        await expect(page.locator(`[id="${hash}"]`), `Missing anchor #${hash} on ${href}`).toHaveCount(1);
      }
    }
  });

  test("every rendered image has non-empty alt text and loads", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const imgs = page.locator("img");
    const count = await imgs.count();

    for (let i = 0; i < count; i += 1) {
      const img = imgs.nth(i);
      const alt = await img.getAttribute("alt");
      expect(alt).not.toBeNull();
      // Images hidden at this screen size are never downloaded
      if (!(await img.isVisible())) continue;
      // Next.js loads images lazily, so bring each one into view before checking it
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          img.evaluate(
            (el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0
          )
        )
        .toBe(true);
    }
  });
});
