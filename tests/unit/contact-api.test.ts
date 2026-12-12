import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";

const { mockEmailsSend } = vi.hoisted(() => ({
  mockEmailsSend: vi.fn(),
}));

// Mock the Resend SDK so unit tests never send real network requests.
vi.mock("resend", () => ({
  Resend: class MockResend {
    emails = { send: mockEmailsSend };
  },
}));

const savedEnv = {
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
  UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
  UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
};

beforeEach(() => {
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_FROM_EMAIL;
  delete process.env.CONTACT_TO_EMAIL;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  mockEmailsSend.mockReset();
});

afterEach(() => {
  process.env.RESEND_API_KEY = savedEnv.RESEND_API_KEY;
  process.env.CONTACT_FROM_EMAIL = savedEnv.CONTACT_FROM_EMAIL;
  process.env.CONTACT_TO_EMAIL = savedEnv.CONTACT_TO_EMAIL;
  process.env.UPSTASH_REDIS_REST_URL = savedEnv.UPSTASH_REDIS_REST_URL;
  process.env.UPSTASH_REDIS_REST_TOKEN = savedEnv.UPSTASH_REDIS_REST_TOKEN;
});

function makeJsonRequest(payload: unknown): Request {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}

// Contact API route validation and error-safety checks.
describe("POST /api/contact", () => {
  it("returns 200 ok for a valid name, email, and message", async () => {
    const response = await POST(
      makeJsonRequest({
        name: "Aarav Sharma",
        email: "aarav@example.com",
        message: "Interested in sponsoring the next launch.",
      })
    );
    const data = (await response.json()) as { ok: boolean };

    expect(response.status).toBe(200);
    expect(data).toEqual({ ok: true });
  });

  it("returns 400 when name is empty or whitespace", async () => {
    const response = await POST(
      makeJsonRequest({
        name: "   ",
        email: "aarav@example.com",
        message: "Hello",
      })
    );
    const data = (await response.json()) as { ok: boolean; error: string };

    expect(response.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(data.error).toBe("Invalid contact form payload.");
  });

  it("returns 400 when email format is invalid", async () => {
    const response = await POST(
      makeJsonRequest({
        name: "Aarav",
        email: "not-an-email",
        message: "Hello",
      })
    );

    expect(response.status).toBe(400);
  });

  it("returns 400 when message is missing or non-string", async () => {
    const response = await POST(
      makeJsonRequest({
        name: "Aarav",
        email: "aarav@example.com",
        message: 12345,
      })
    );

    expect(response.status).toBe(400);
  });

  it("returns 400 without leaking stack traces on malformed JSON", async () => {
    const response = await POST(makeJsonRequest("{invalid-json"));
    const bodyText = await response.text();
    const data = JSON.parse(bodyText) as { ok: boolean; error: string };

    expect(response.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(data.error).toBe("Invalid JSON request.");
    expect(bodyText).not.toMatch(/SyntaxError|at\s+\w+/i);
  });

  it("sends escaped HTML email via Resend when env keys are configured", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_FROM_EMAIL = "onboarding@resend.dev";
    process.env.CONTACT_TO_EMAIL = "team@example.com";
    mockEmailsSend.mockResolvedValue({ data: { id: "email_123" }, error: null });

    const response = await POST(
      makeJsonRequest({
        name: "Aarav <script>",
        email: "aarav@example.com",
        message: "Hello\n<img src=x>",
      })
    );

    expect(response.status).toBe(200);
    expect(mockEmailsSend).toHaveBeenCalledTimes(1);
    const callArg = mockEmailsSend.mock.calls[0]?.[0] as {
      from: string;
      to: string;
      replyTo: string;
      html: string;
    };
    expect(callArg.from).toBe("onboarding@resend.dev");
    expect(callArg.to).toBe("team@example.com");
    expect(callArg.replyTo).toBe("aarav@example.com");
    expect(callArg.html).toContain("&lt;script&gt;");
    expect(callArg.html).toContain("&lt;img src=x&gt;");
    expect(callArg.html).not.toContain("<script>");
  });

  it("returns 502 without leaking provider error details when Resend fails", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_FROM_EMAIL = "onboarding@resend.dev";
    process.env.CONTACT_TO_EMAIL = "team@example.com";
    mockEmailsSend.mockResolvedValue({
      data: null,
      error: { message: "Internal provider secret error" },
    });

    const response = await POST(
      makeJsonRequest({
        name: "Aarav",
        email: "aarav@example.com",
        message: "Hello",
      })
    );
    const text = await response.text();

    expect(response.status).toBe(502);
    expect(text).toContain("Could not deliver message.");
    expect(text).not.toContain("Internal provider secret error");
  });
});
