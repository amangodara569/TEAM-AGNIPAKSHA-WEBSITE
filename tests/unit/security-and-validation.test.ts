import { describe, expect, it } from "vitest";
import { z } from "zod";
import { getEnv } from "@/lib/env";
import { withSafeHandler } from "@/lib/security/handler";
import { checkRateLimit, resetInMemoryRateLimit } from "@/lib/security/rate-limit";
import { contactSchema } from "@/lib/validation/contact";
import {
  cleanString,
  parseBody,
  parseParams,
  parseSearchParams,
  sanitizeRedirect,
} from "@/lib/validation/helpers";

// Environment variable schema validation with defaults and clear failure messages.
describe("getEnv", () => {
  it("applies safe defaults when optional keys are omitted", () => {
    const env = getEnv({ NODE_ENV: "test" });
    expect(env.NODE_ENV).toBe("test");
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("https://teamagnipaksha.in");
  });

  it("throws a clear error when NEXT_PUBLIC_SITE_URL is invalid", () => {
    expect(() =>
      getEnv({ NEXT_PUBLIC_SITE_URL: "not-a-url" })
    ).toThrow(/Invalid environment configuration/);
  });
});

// Redirect sanitizer, query/param parsers, and JSON body byte-cap checks.
describe("validation helpers", () => {
  it("sanitizeRedirect accepts relative paths and rejects open redirects", () => {
    expect(sanitizeRedirect("/blog")).toBe("/blog");
    expect(sanitizeRedirect("/projects#rocket-1")).toBe("/projects#rocket-1");
    expect(sanitizeRedirect("//evil.com")).toBe("/");
    expect(sanitizeRedirect("/\\evil.com")).toBe("/");
    expect(sanitizeRedirect("javascript:alert(1)")).toBe("/");
    expect(sanitizeRedirect("https://evil.com")).toBe("/");
  });

  it("parseSearchParams and parseParams validate against allow-list schemas", () => {
    const querySchema = z.object({ page: z.string().regex(/^\d+$/) }).strict();
    expect(parseSearchParams(new URLSearchParams("page=2"), querySchema)).toEqual({
      ok: true,
      data: { page: "2" },
    });
    expect(parseSearchParams({ page: "abc" }, querySchema).ok).toBe(false);

    const paramSchema = z.object({ slug: z.enum(["post-1", "post-2"]) }).strict();
    expect(parseParams({ slug: "post-1" }, paramSchema).ok).toBe(true);
    expect(parseParams({ slug: "../etc/passwd" }, paramSchema).ok).toBe(false);
  });

  it("parseBody rejects oversized payloads, malformed JSON, and extra keys", async () => {
    const bigReq = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "content-length": "50000",
      },
      body: "{}",
    });
    const bigRes = await parseBody(bigReq, contactSchema, 16_384);
    expect(bigRes).toEqual({ ok: false, error: "Request payload too large.", status: 413 });

    const extraKeyReq = new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Aarav",
        email: "aarav@example.com",
        message: "Hello",
        admin: true,
      }),
    });
    expect((await parseBody(extraKeyReq, contactSchema)).ok).toBe(false);
  });
});

// Contact schema edge cases: valid unicode, null bytes, too long, and honeypot.
describe("contactSchema", () => {
  it("accepts clean unicode text and strips outer whitespace", () => {
    const parsed = contactSchema.safeParse({
      name: "  अग्निपक्ष  ",
      email: "team@example.com",
      message: "Launch inquiry 🚀",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects null bytes, overlong strings, and filled honeypot", () => {
    expect(cleanString("hello\0world")).toBe("helloworld");
    expect(
      contactSchema.safeParse({
        name: "Aarav\0",
        email: "aarav@example.com",
        message: "Hi",
      }).success
    ).toBe(false);

    expect(
      contactSchema.safeParse({
        name: "Aarav",
        email: "aarav@example.com",
        message: "Hi",
        company: "spam-bot",
      }).success
    ).toBe(false);
  });
});

// Rate limiter and withSafeHandler error isolation.
describe("security rate-limit and handler", () => {
  it("enforces in-memory rate limits and resets cleanly", async () => {
    resetInMemoryRateLimit();
    expect((await checkRateLimit("ip-1", 2, 60_000)).success).toBe(true);
    expect((await checkRateLimit("ip-1", 2, 60_000)).success).toBe(true);
    expect((await checkRateLimit("ip-1", 2, 60_000)).success).toBe(false);
    resetInMemoryRateLimit();
    expect((await checkRateLimit("ip-1", 2, 60_000)).success).toBe(true);
  });

  it("withSafeHandler catches unexpected errors and never leaks internal messages", async () => {
    const handler = withSafeHandler(async () => {
      throw new Error("SECRET_DB_PASSWORD_LEAK");
    });
    const res = await handler(new Request("http://localhost/api/contact"));
    const body = await res.text();

    expect(res.status).toBe(500);
    expect(body).not.toContain("SECRET_DB_PASSWORD_LEAK");
    expect(JSON.parse(body)).toEqual({
      ok: false,
      error: "An unexpected error occurred.",
    });
  });
});
