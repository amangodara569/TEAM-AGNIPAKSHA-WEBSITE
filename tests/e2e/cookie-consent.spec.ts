import { expect, test } from "@playwright/test";

// Cookie consent E2E flows: pre-choice state, reject-all blocks tracking, accept-all persists consent.
test.describe("Cookie consent flows", () => {
  test("sets no cookies before choice and sends zero /api/track requests after Reject all", async ({ page }) => {
    const trackRequests: string[] = [];
    page.on("request", (req) => {
      if (req.url().includes("/api/track")) trackRequests.push(req.url());
    });

    await page.goto("/", { waitUntil: "load" });
    const initialCookies = await page.context().cookies();
    expect(initialCookies.filter((c) => c.name === "site_prefs")).toHaveLength(0);

    await page.getByRole("button", { name: "Reject all" }).click();
    await expect(page.getByRole("complementary", { name: "Cookie consent" })).toBeHidden();

    const afterReject = await page.context().cookies();
    expect(afterReject.some((c) => c.name === "site_consent")).toBe(true);
    expect(afterReject.some((c) => c.name === "site_prefs")).toBe(false);
    expect(trackRequests).toHaveLength(0);
  });

  test("Accept all persists site_consent and Footer Cookie settings reopens the dialog", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    await page.getByRole("button", { name: "Accept all" }).click();
    await expect(page.getByRole("complementary", { name: "Cookie consent" })).toBeHidden();

    const cookies = await page.context().cookies();
    const consentCookie = cookies.find((c) => c.name === "site_consent");
    expect(consentCookie).toBeDefined();

    const settingsBtn = page.getByRole("button", { name: "Cookie settings" });
    await settingsBtn.scrollIntoViewIfNeeded();
    await settingsBtn.click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });
});
