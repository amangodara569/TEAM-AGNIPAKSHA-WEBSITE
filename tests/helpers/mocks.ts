import React from "react";
import { vi } from "vitest";

// Replace next/image with a plain img so component tests do not require Next image loader config.
vi.mock("next/image", () => ({
  default: function MockNextImage(props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; priority?: boolean }) {
    const imgProps = { ...props };
    delete imgProps.fill;
    delete imgProps.priority;
    return React.createElement("img", imgProps);
  },
}));

// Provide deterministic navigation hooks for components using next/navigation.
export const mockRouter = {
  push: vi.fn(),
  replace: vi.fn(),
  prefetch: vi.fn(),
  back: vi.fn(),
  forward: vi.fn(),
  refresh: vi.fn(),
};

vi.mock("next/navigation", () => ({
  useRouter: () => mockRouter,
  usePathname: vi.fn(() => "/"),
  useSearchParams: () => new URLSearchParams(),
}));

// Deterministic stub for Resend email delivery in tests.
export const mockResendSend = vi.fn(async () => ({
  data: { id: "mock-email-id" },
  error: null,
}));

export function createMockResend() {
  return {
    emails: {
      send: mockResendSend,
    },
  };
}

// Deterministic stub for Cloudflare Turnstile verification in tests.
export const mockTurnstileVerify = vi.fn(async (token: string) => ({
  success: token === "valid-test-token",
}));

// Deterministic in-memory rate limiter stub for tests.
export function createMockRateLimiter(limit = 5) {
  let count = 0;
  return {
    limit: vi.fn(async () => {
      count += 1;
      return {
        success: count <= limit,
        remaining: Math.max(0, limit - count),
        limit,
        reset: Date.now() + 60_000,
      };
    }),
    reset: () => {
      count = 0;
    },
  };
}
