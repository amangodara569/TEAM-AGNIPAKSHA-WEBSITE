import { expect, test } from "@playwright/test";

// Home interactive sections: hero slideshow, subsystems tabs, FAQ accordion, and blog deep link.
test.describe("Home and Blog interactions", () => {
  test("hero slideshow manual controls update counter and Explore/Scroll anchors exist", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const counter = page.locator("text=/01 \\/ 06/");
    await expect(counter).toBeVisible();

    await page.getByRole("button", { name: "Next slide" }).click();
    await expect(page.locator("text=/02 \\/ 06/")).toBeVisible();

    await expect(page.locator("#log")).toBeAttached();
    await expect(page.locator("#mission")).toBeAttached();
  });

  test("subsystems tabs and FAQ accordion toggle interactively", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });

    const propulsionBtn = page.getByRole("button", { name: /Propulsion/i }).first();
    await propulsionBtn.scrollIntoViewIfNeeded();
    await propulsionBtn.click();
    await expect(page.getByRole("tabpanel")).toBeVisible();

    const firstFaq = page.getByRole("button", { name: "What is the team?" });
    await expect(firstFaq).toHaveAttribute("aria-expanded", "false");
    await firstFaq.click();
    await expect(firstFaq).toHaveAttribute("aria-expanded", "true");
  });

  test("/blog#post-3 deep link targets the matching post on load", async ({ page }) => {
    await page.goto("/blog#post-3", { waitUntil: "domcontentloaded" });
    await expect(page.locator("#post-3")).toBeVisible();
  });
});

// Contact page validation, loading lock, and mocked submission confirmation.
test.describe("Contact form E2E", () => {
  test("shows validation errors on empty submit and confirms on mocked success", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.goto("/contact", { waitUntil: "load" });
    const submitBtn = page.getByRole("button", { name: "Send message" });
    await submitBtn.scrollIntoViewIfNeeded();
    await submitBtn.click();

    await expect(page.getByText("Please enter your full name.")).toBeVisible();
    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();

    await page.getByLabel("Full name").fill("Aarav Sharma");
    await page.getByLabel("Email address").fill("aarav@example.com");
    await page.getByLabel("Message").fill("Interested in sponsoring Team Agnipaksha.");
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Message received. We will get back to you soon.")).toBeVisible();
  });
});

// Responsive layout and reduced-motion verification across desktop, tablet, and mobile widths.
test.describe("Responsive and reduced motion", () => {
  for (const width of [375, 768, 1280]) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/", { waitUntil: "domcontentloaded" });

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(hasOverflow).toBe(false);
    });
  }

  test("reduced motion disables slideshow autoplay", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "domcontentloaded" });

    await expect(page.locator("text=/01 \\/ 06/")).toBeVisible();
    await page.waitForTimeout(1500);
    await expect(page.locator("text=/01 \\/ 06/")).toBeVisible();

    await context.close();
  });
});
