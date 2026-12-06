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

// Run security tests serially so in-memory rate-limit counters never race across workers.
test.describe.configure({ mode: "serial" });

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
      expect(headers["content-security-policy"]).toContain("'nonce-");
    });
  }

  test("scanner paths including /xmlrpc.php return 404 quickly", async ({ request }) => {
    for (const probe of ["/wp-admin", "/.env", "/.git/config", "/xmlrpc.php"]) {
      const res = await request.get(probe);
      expect(res.status(), `Expected 404 for ${probe}`).toBe(404);
    }
  });

  test("rejects spoofed Host (400) and oversized URL (414)", async ({ request }) => {
    const spoofed = await request.get("/", { headers: { Host: "evil.example.com" } });
    expect(spoofed.status()).toBe(400);

    const longPath = `/?q=${"a".repeat(2100)}`;
    const tooLong = await request.get(longPath);
    expect(tooLong.status()).toBe(414);
  });

  test("API routes enforce 405, 403 Origin, no-store, and reject XSS/SQLi/oversized payloads", async ({ request }) => {
    for (const apiPath of ["/api/contact", "/api/consent", "/api/prefs", "/api/track"]) {
      const getRes = await request.get(apiPath);
      expect(getRes.status(), `GET ${apiPath} should return 405`).toBe(405);

      const crossOrigin = await request.post(apiPath, {
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evil.example.com",
        },
        data: "{}",
      });
      expect(crossOrigin.status(), `Cross-origin POST ${apiPath} should return 403`).toBe(403);
    }

    const badPost = await request.post("/api/contact", {
      headers: { "Content-Type": "application/json" },
      data: "{broken-json",
    });
    expect(badPost.status()).toBe(400);
    expect(badPost.headers()["cache-control"]).toContain("no-store");
    const body = await badPost.text();
    expect(body).not.toMatch(/SyntaxError|node_modules|at\s+\w+/i);

    const sqliTrack = await request.post("/api/track", {
      headers: { "Content-Type": "application/json" },
      data: JSON.stringify({
        events: [{ route: "/' OR 1=1--", section: "<script>alert(1)</script>", views: 1, dwellMs: 100 }],
      }),
    });
    expect(sqliTrack.status()).toBe(400);
  });
});
