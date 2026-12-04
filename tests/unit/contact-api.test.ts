import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";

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
});
