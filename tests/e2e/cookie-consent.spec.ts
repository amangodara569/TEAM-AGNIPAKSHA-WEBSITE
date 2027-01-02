import { expect, test } from "@playwright/test";

// Verify zero cookies are set and no cookie banner or settings modal renders anywhere.
test.describe("Zero cookies and clean footer", () => {
  test("sets no cookies on visit and shows no cookie banner or settings controls", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const cookies = await page.context().cookies();
    expect(cookies).toHaveLength(0);

    await expect(
      page.getByRole("complementary", { name: "Cookie consent" })
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Cookie settings" })
    ).toHaveCount(0);
  });
});
