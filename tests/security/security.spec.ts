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
] as const;

// Security headers, method/origin enforcement, scanner probe 404s, and safe error responses.
test.describe("Security checks", () => {
  for (const route of ROUTES) {
    test(`${route} returns hardened security headers without X-Powered-By`, async ({ request }) => {
      const res = await request.get(route);
      expect(res.status()).toBe(200);

      const headers = res.headers();
      expect(headers["x-powered-by"]).toBeUndefined();
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
      expect(headers["permissions-policy"]).toContain("camera=()");
      expect(headers["strict-transport-security"]).toContain("max-age=63072000");
      expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
      expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    });
  }

  test("scanner paths return 404 quickly", async ({ request }) => {
    for (const probe of ["/wp-admin", "/.env", "/.git/config"]) {
      const res = await request.get(probe);
      expect(res.status(), `Expected 404 for ${probe}`).toBe(404);
    }
  });

  test("GET /api/contact returns 405 and malformed POST leaks no stack trace", async ({ request }) => {
    const getRes = await request.get("/api/contact");
    expect(getRes.status()).toBe(405);

    const badPost = await request.post("/api/contact", {
      headers: { "Content-Type": "application/json" },
      data: "{broken-json",
    });
    expect(badPost.status()).toBe(400);
    const body = await badPost.text();
    expect(body).not.toMatch(/SyntaxError|node_modules|at\s+\w+/i);
  });

  test("POST /api/contact rejects mismatched Origin with 403", async ({ request }) => {
    const res = await request.post("/api/contact", {
      headers: {
        "Content-Type": "application/json",
        Origin: "https://evil.example.com",
      },
      data: JSON.stringify({
        name: "Test",
        email: "test@example.com",
        message: "Hello",
      }),
    });
    expect(res.status()).toBe(403);
  });
});
