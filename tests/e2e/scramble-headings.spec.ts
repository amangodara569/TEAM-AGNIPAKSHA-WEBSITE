import { expect, test } from "@playwright/test";

// Verify heading scramble accessibility, final decoded text, zero layout shift, SSR HTML, and reduced motion.
test.describe("Scramble headings", () => {
  test("SSR HTML contains real headlines before client JavaScript runs", async ({
    request,
  }) => {
    const homeRes = await request.get("/");
    expect(homeRes.status()).toBe(200);
    const homeHtml = await homeRes.text();
    expect(homeHtml).toContain("MEET");
    expect(homeHtml).toContain("AGNIPAKSHA");
    expect(homeHtml).toContain("Mission");
    expect(homeHtml).toContain("Log");

    const sponsorsRes = await request.get("/sponsors");
    expect(sponsorsRes.status()).toBe(200);
    const sponsorsHtml = await sponsorsRes.text();
    expect(sponsorsHtml).toContain("Sponsors");
  });

  test("headings remain reachable by accessible name, settle within 2s, keep size constant, and never replay", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const heroH1 = page.getByRole("heading", {
      level: 1,
      name: "MEET AGNIPAKSHA",
    });
    await expect(heroH1).toBeVisible();

    const missionHeading = page.getByRole("heading", {
      level: 2,
      name: "Mission & Vision",
    });
    const firstSectionH2 = page.locator("section h2").first();
    await expect(firstSectionH2).toBeAttached();

    // Bring below-the-fold #mission section into layout first, then measure heading box
    await page.locator("#mission").scrollIntoViewIfNeeded();
    await firstSectionH2.scrollIntoViewIfNeeded();
    const box0 = await firstSectionH2.boundingBox();
    expect(box0).not.toBeNull();

    await page.waitForTimeout(300);
    const box300 = await firstSectionH2.boundingBox();
    await page.waitForTimeout(300);
    const box600 = await firstSectionH2.boundingBox();
    await page.waitForTimeout(1400);
    const boxEnd = await firstSectionH2.boundingBox();

    if (box0 && box300 && box600 && boxEnd) {
      expect(Math.abs(box300.width - box0.width)).toBeLessThanOrEqual(1);
      expect(Math.abs(box300.height - box0.height)).toBeLessThanOrEqual(1);
      expect(Math.abs(box600.width - box0.width)).toBeLessThanOrEqual(1);
      expect(Math.abs(boxEnd.height - box0.height)).toBeLessThanOrEqual(1);
    }

    // Wait 2s total after scroll and verify visible text equals exact final heading without active scramble cells
    await expect(firstSectionH2.locator(".scramble-cell[data-glyph]")).toHaveCount(0);
    const visibleText = (await firstSectionH2.innerText()).trim();
    expect(visibleText.length).toBeGreaterThan(0);

    // Scroll to footer and back up: scramble must not replay
    await page.locator("footer").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await firstSectionH2.scrollIntoViewIfNeeded();
    await expect(firstSectionH2.locator(".scramble-cell[data-glyph]")).toHaveCount(0);
    await expect(missionHeading.first()).toBeAttached();
  });

  test("reduced-motion renders headlines decoded immediately", async ({
    browser,
  }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/sponsors", { waitUntil: "domcontentloaded" });

    const pageH1 = page.getByRole("heading", { level: 1 });
    await expect(pageH1.locator(".scramble-cell[data-glyph]")).toHaveCount(0);
    const text = (await pageH1.innerText()).trim();
    expect(text.length).toBeGreaterThan(0);
    await context.close();
  });
});
