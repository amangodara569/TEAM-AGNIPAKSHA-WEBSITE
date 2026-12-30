import { expect, test } from "@playwright/test";

const MOBILE_ROUTES = [
  "/",
  "/blog",
  "/contact",
  "/cookies",
  "/members",
  "/privacy",
  "/projects",
  "/projects/engines",
  "/projects/motors",
  "/projects/payload",
  "/sponsors",
] as const;

const MOBILE_WIDTHS = [320, 360, 375, 412] as const;

// Run mobile-specific assertions only on mobile profiles (Pixel 7 in CI; Pixel 7 + iPhone 14 locally).
test.beforeEach(({}, testInfo) => {
  const isMobileProfile =
    testInfo.project.name === "Pixel 7" ||
    testInfo.project.name === "iPhone 14";
  test.skip(!isMobileProfile, "Mobile suite runs on mobile device profiles only");
});

// Verify layout overflow, 44px tap targets, and zero console errors across every route.
test.describe("Mobile layout and touch targets", () => {
  for (const route of MOBILE_ROUTES) {
    test(`${route} has no horizontal overflow at 320/360/375/412 and meets 44px tap targets`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => consoleErrors.push(err.message));

      for (const width of MOBILE_WIDTHS) {
        await page.setViewportSize({ width, height: 760 });
        await page.goto(route, { waitUntil: "load" });

        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
        );
        expect(overflow, `Horizontal overflow on ${route} at ${width}px`).toBe(
          false
        );
      }

      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(route, { waitUntil: "load" });

      // Check bounding boxes of all visible buttons and links for >= 44px touch target size.
      const smallTargets = await page.evaluate(() => {
        const bad: string[] = [];
        const controls = document.querySelectorAll(
          'a[href], button, input:not([type="hidden"]), select, textarea, [role="button"], [role="tab"]'
        );
        for (const el of controls) {
          const style = getComputedStyle(el);
          if (
            style.display === "none" ||
            style.visibility === "hidden" ||
            style.opacity === "0"
          ) {
            continue;
          }
          if (el.className?.toString().includes("sr-only")) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (rect.width < 43.5 || rect.height < 43.5) {
            const name =
              el.getAttribute("aria-label") || el.textContent?.trim() || el.tagName;
            bad.push(`${name} (${Math.round(rect.width)}x${Math.round(rect.height)})`);
          }
        }
        return bad;
      });

      expect(smallTargets, `Small tap targets on ${route}`).toEqual([]);
      expect(consoleErrors).toEqual([]);
    });
  }
});

// Verify interactive mobile controls: drawer, hero swipe + vertical scroll, tabs, cookie banner, form, and touch alternatives.
test.describe("Mobile interactions and UX", () => {
  test("mobile menu locks scroll and closes on Escape and link click", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" });

    const menuBtn = page.locator('button[aria-controls="mobile-nav-drawer"]');
    await menuBtn.click();
    await expect(menuBtn).toHaveAttribute("aria-expanded", "true");

    const lockedOverflow = await page.evaluate(
      () => getComputedStyle(document.body).overflow
    );
    expect(lockedOverflow).toBe("hidden");

    await page.keyboard.press("Escape");
    await expect(menuBtn).toHaveAttribute("aria-expanded", "false");

    await menuBtn.click();
    await page
      .locator("#mobile-nav-drawer")
      .getByRole("link", { name: "Sponsors" })
      .click();
    await expect(page).toHaveURL(/\/sponsors$/);
  });

  test("hero swipe switches slide without blocking vertical page scroll", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" });
    await expect(page.locator("text=/01 \\/ 04/")).toBeVisible();

    const carousel = page.getByRole("region", { name: "Hero slideshow" });
    const touchAction = await carousel.evaluate(
      (el) => getComputedStyle(el).touchAction
    );
    expect(touchAction).toContain("pan-y");

    // Dispatch horizontal touch swipe left to advance to slide 2.
    await carousel.evaluate((el) => {
      const makeTouch = (x: number) =>
        new Touch({ identifier: 1, target: el, clientX: x, clientY: 300 });
      el.dispatchEvent(
        new TouchEvent("touchstart", {
          touches: [makeTouch(280)],
          changedTouches: [makeTouch(280)],
          bubbles: true,
        })
      );
      el.dispatchEvent(
        new TouchEvent("touchend", {
          touches: [],
          changedTouches: [makeTouch(120)],
          bubbles: true,
        })
      );
    });
    await expect(page.locator("text=/02 \\/ 04/")).toBeVisible();

    // Vertical scroll must still advance page scrollY cleanly.
    await page.evaluate(() => window.scrollTo(0, 500));
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(200);
  });

  // Skipped while the Subsystems section is off the home page; re-enable it if the section returns
  test.skip("subsystems tabs scroll horizontally, select active tab, and toggle schematic part on tap", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" });

    const propulsionCard = page.getByRole("button", { name: /Propulsion/i }).first();
    await propulsionCard.scrollIntoViewIfNeeded();
    await propulsionCard.click();

    const tablist = page.getByRole("tablist", { name: "Rocket subsystems" });
    await expect(tablist).toBeVisible();
    const overflowX = await tablist.evaluate(
      (el) => getComputedStyle(el).overflowX
    );
    expect(overflowX).toBe("auto");

    const avionicsTab = tablist.getByRole("tab", { name: /Avionics/i });
    await avionicsTab.click();
    await expect(avionicsTab).toHaveAttribute("aria-selected", "true");

    // Touch alternative: tapping a schematic part button toggles pressed highlight state.
    const partBtn = page
      .getByRole("tabpanel")
      .locator("button[aria-pressed]")
      .first();
    await expect(partBtn).toHaveAttribute("aria-pressed", "false");
    await partBtn.click();
    await expect(partBtn).toHaveAttribute("aria-pressed", "true");
  });

  test("cookie banner fits on phone screens with all action buttons visible without scrolling", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/", { waitUntil: "load" });

    const banner = page.getByRole("complementary", { name: "Cookie consent" });
    await expect(banner).toBeVisible();

    const box = await banner.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeLessThanOrEqual(667 * 0.45);

    for (const label of ["Accept all", "Reject all", "Customize"]) {
      const btn = banner.getByRole("button", { name: label });
      await expect(btn).toBeInViewport();
    }
  });

  test("contact form uses mobile-friendly input attributes and >=16px font size", async ({
    page,
  }) => {
    await page.goto("/contact", { waitUntil: "load" });

    const nameInput = page.locator("#contact-name");
    const emailInput = page.locator("#contact-email");
    const msgInput = page.locator("#contact-message");

    await expect(nameInput).toHaveAttribute("autocomplete", "name");
    await expect(emailInput).toHaveAttribute("type", "email");
    await expect(emailInput).toHaveAttribute("inputmode", "email");
    await expect(emailInput).toHaveAttribute("autocomplete", "email");
    await expect(msgInput).toHaveAttribute("enterkeyhint", "send");

    for (const loc of [nameInput, emailInput, msgInput]) {
      const fontSize = await loc.evaluate((el) =>
        Number.parseFloat(getComputedStyle(el).fontSize)
      );
      expect(fontSize).toBeGreaterThanOrEqual(16);
    }
  });

  test("hover-only previews have touch alternatives on MissionLog and Members", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" });
    // MissionLog thumbnail is visible on mobile without needing pointer hover.
    const missionThumb = page.locator("#log a [role='img']").first();
    await missionThumb.scrollIntoViewIfNeeded();
    await expect(missionThumb).toBeVisible();

    await page.goto("/members", { waitUntil: "load" });
    const flipCard = page.locator("[aria-label*='Press Enter to flip card']").first();
    await flipCard.scrollIntoViewIfNeeded();
    await flipCard.click();
    await expect(flipCard.getByText("Click card to flip back")).toBeVisible();
  });
});

// Capture Playwright screenshots at 375px and 412px as visual artifacts (not strict pixel diffs).
test.describe("Mobile visual artifact screenshots", () => {
  for (const [slug, route] of [
    ["home", "/"],
    ["blog", "/blog"],
    ["contact", "/contact"],
  ] as const) {
    for (const width of [375, 412] as const) {
      test(`capture ${slug} screenshot at ${width}px`, async ({
        page,
      }, testInfo) => {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(route, { waitUntil: "load" });
        const path = testInfo.outputPath(`${slug}-${width}.png`);
        await page.screenshot({ path, fullPage: false });
        await testInfo.attach(`${slug}-${width}`, {
          path,
          contentType: "image/png",
        });
      });
    }
  }
});
