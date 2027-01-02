import { expect, test } from "@playwright/test";

// Home interactive sections: hero slideshow, FAQ accordion, and blog deep link.
test.describe("Home and Blog interactions", () => {
  test("hero slideshow manual controls update counter and Explore/Scroll anchors exist", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const counter = page.locator("text=/01 \\/ 04/");
    await expect(counter).toBeVisible();

    await page.getByRole("button", { name: "Next slide" }).click();
    await expect(page.locator("text=/02 \\/ 04/")).toBeVisible();

    await expect(page.locator("#log")).toBeAttached();
    await expect(page.locator("#mission")).toBeAttached();
  });

  test("FAQ accordion toggles and removed sections stay off the page", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });

    await expect(page.locator("#journal")).toHaveCount(0);
    await expect(page.locator("#subsystems")).toHaveCount(0);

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

// Verify updated copy renders across home, projects, sponsors, and members routes.
test.describe("Updated copy verification", () => {
  test("home propulsion section renders 2 engine cards (7.12 and 6.31 kN) without stray 4 kN", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const engineSection = page.locator("#engine");
    const engineCards = engineSection.locator("div.md\\:grid-cols-2 > div");
    await expect(engineCards).toHaveCount(2);

    await engineCards.nth(0).scrollIntoViewIfNeeded();
    await expect(engineCards.nth(0)).toContainText("7.12");

    await engineCards.nth(1).scrollIntoViewIfNeeded();
    await expect(engineCards.nth(1)).toContainText("6.31");

    await expect(engineSection).not.toContainText("4 kN");
  });

  test("/projects/engines displays Project HyPE specs", async ({ page }) => {
    await page.goto("/projects/engines", { waitUntil: "domcontentloaded" });

    const hypeCard = page.locator("#project-hype");
    await hypeCard.scrollIntoViewIfNeeded();
    await expect(
      hypeCard.getByRole("heading", { level: 2, name: "Project HyPE" })
    ).toBeVisible();
    await expect(hypeCard.getByText("7.12 kN")).toBeVisible();
    await expect(hypeCard.getByText("15 s")).toBeVisible();
  });

  test("/projects shows Rockets category subtitle and /projects/payload redirects to /projects without a Payload tab", async ({
    page,
  }) => {
    await page.goto("/projects", { waitUntil: "domcontentloaded" });
    const categoryNav = page.locator('nav[aria-label="Project categories"]');
    const rocketsSubtitle = page.locator(
      'nav[aria-label="Project categories"] + p'
    );
    await expect(rocketsSubtitle).toBeVisible();
    await expect(rocketsSubtitle).toContainText(
      "Design, integration and development of experimental launch vehicles"
    );
    await expect(
      categoryNav.getByRole("link", { name: /Payload/i })
    ).toHaveCount(0);

    await page.goto("/projects/payload", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/projects$/);
    await expect(
      page
        .locator('nav[aria-label="Project categories"]')
        .getByRole("link", { name: /Payload/i })
    ).toHaveCount(0);
  });

  test("/sponsors and /members render updated subtitles", async ({ page }) => {
    await page.goto("/sponsors", { waitUntil: "domcontentloaded" });
    const joinSection = page.locator("#join");
    await joinSection.scrollIntoViewIfNeeded();
    await expect(joinSection).toContainText(
      "Building partnerships that advance experimental rocketry, propulsion research and aerospace innovation."
    );

    await page.goto("/members", { waitUntil: "domcontentloaded" });
    await expect(
      page.getByText(
        "Meet the engineers behind our projects. Our team brings together diverse technical disciplines, combining research, design, simulation, manufacturing and testing to develop advanced experimental rocketry systems."
      )
    ).toBeVisible();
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

    await expect(page.locator("text=/01 \\/ 04/")).toBeVisible();
    await page.waitForTimeout(1500);
    await expect(page.locator("text=/01 \\/ 04/")).toBeVisible();

    await context.close();
  });
});
