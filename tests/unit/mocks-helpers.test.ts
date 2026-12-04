import { describe, expect, it } from "vitest";
import {
  createMockRateLimiter,
  createMockResend,
  mockTurnstileVerify,
} from "../helpers/mocks";

// Deterministic mock helpers behave consistently without network calls.
describe("test mock helpers", () => {
  it("mocks Resend email send without hitting external APIs", async () => {
    const resend = createMockResend();
    const result = await resend.emails.send();

    expect(result.error).toBeNull();
    expect(result.data.id).toBe("mock-email-id");
  });

  it("mocks Turnstile verification deterministically", async () => {
    expect(await mockTurnstileVerify("valid-test-token")).toEqual({ success: true });
    expect(await mockTurnstileVerify("bad-token")).toEqual({ success: false });
  });

  it("enforces deterministic rate limit counts in memory", async () => {
    const limiter = createMockRateLimiter(2);

    expect((await limiter.limit()).success).toBe(true);
    expect((await limiter.limit()).success).toBe(true);
    expect((await limiter.limit()).success).toBe(false);

    limiter.reset();
    expect((await limiter.limit()).success).toBe(true);
  });
});
