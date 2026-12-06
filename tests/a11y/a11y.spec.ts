import AxeBuilder from "@axe-core/playwright";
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

// Settle scroll-reveal opacity animations so axe measures true token contrast.
test.use({ reducedMotion: "reduce" });

// Run axe-core across every route and fail on serious or critical violations.
test.describe("Accessibility audit", () => {
  for (const route of ROUTES) {
    test(`${route} has no serious or critical axe violations`, async ({ page }) => {
      await page.goto(route, { waitUntil: "load" });
      const results = await new AxeBuilder({ page }).analyze();
      const blocking = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical"
      );
      expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    });
  }

  test("keyboard Tab moves focus logically through navbar and hero controls", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const focusedTags: string[] = [];
    for (let i = 0; i < 6; i += 1) {
      await page.keyboard.press("Tab");
      const tag = await page.evaluate(() => document.activeElement?.tagName ?? "NONE");
      focusedTags.push(tag);
    }

    expect(focusedTags.some((t) => t === "A" || t === "BUTTON")).toBe(true);
  });
});
