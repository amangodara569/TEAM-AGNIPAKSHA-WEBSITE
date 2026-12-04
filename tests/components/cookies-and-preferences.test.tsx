import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import { CookieBanner } from "@/components/ui/CookieBanner";
import { CookieSettings } from "@/components/ui/CookieSettings";
import { Reveal } from "@/components/ui/Reveal";
import { ResumeChip } from "@/components/ui/ResumeChip";
import { DEFAULT_PREFS } from "@/lib/cookies/schemas";

afterEach(() => {
  vi.restoreAllMocks();
});

// CookieBanner, CookieSettings modal, ResumeChip, and PreferencesProvider behavior.
describe("CookieBanner, CookieSettings, and ResumeChip", () => {
  it("renders CookieBanner with equal-weight buttons and opens CookieSettings on Customize", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          consent: { v: 1, prefs: true, analytics: true, ts: 1 },
        }),
        { status: 200 }
      )
    );

    render(
      <PreferencesProvider initialConsent={null} initialPrefs={DEFAULT_PREFS}>
        <CookieBanner />
        <CookieSettings />
      </PreferencesProvider>
    );

    expect(screen.getByRole("button", { name: "Accept all" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reject all" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Customize" }));
    expect(screen.getByRole("dialog")).toHaveAttribute(
      "aria-labelledby",
      "cookie-settings-title"
    );

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Accept all" }));
    await waitFor(() => {
      expect(screen.queryByRole("complementary", { name: "Cookie consent" })).not.toBeInTheDocument();
    });
  });

  it("hides banner when Sec-GPC or DNT header is active", () => {
    render(
      <PreferencesProvider
        initialConsent={null}
        initialPrefs={DEFAULT_PREFS}
        initialGpcOrDnt
      >
        <CookieBanner />
      </PreferencesProvider>
    );

    expect(
      screen.queryByRole("complementary", { name: "Cookie consent" })
    ).not.toBeInTheDocument();
  });

  it("renders ResumeChip only when Preferences consent and lastSection exist", () => {
    const { unmount } = render(
      <PreferencesProvider
        initialConsent={{ v: 1, prefs: false, analytics: false, ts: 1 }}
        initialPrefs={{ ...DEFAULT_PREFS, lastSection: "journal" }}
      >
        <ResumeChip />
      </PreferencesProvider>
    );
    expect(screen.queryByRole("button", { name: /Continue: Journal/i })).not.toBeInTheDocument();
    unmount();

    render(
      <PreferencesProvider
        initialConsent={{ v: 1, prefs: true, analytics: false, ts: 1 }}
        initialPrefs={{ ...DEFAULT_PREFS, lastSection: "journal", motion: "reduced" }}
      >
        <ResumeChip />
        <Reveal>
          <span>Reduced motion block</span>
        </Reveal>
      </PreferencesProvider>
    );
    expect(screen.getByRole("button", { name: /Continue: Journal/i })).toBeInTheDocument();
    expect(screen.getByText("Reduced motion block")).toBeInTheDocument();
  });
});
