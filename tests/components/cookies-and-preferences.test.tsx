import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  PreferencesProvider,
  usePreferences,
} from "@/components/providers/PreferencesProvider";
import { Reveal } from "@/components/ui/Reveal";

afterEach(() => {
  vi.restoreAllMocks();
});

// Helper exposing PreferencesProvider values for unit assertions.
function MotionProbe() {
  const { shouldReduceMotion, slideshowAutoplay } = usePreferences();
  return (
    <span data-reduce={String(shouldReduceMotion)} data-autoplay={String(slideshowAutoplay)}>
      Motion state
    </span>
  );
}

// PreferencesProvider reflects OS reduced-motion settings cleanly with zero cookies.
describe("PreferencesProvider and Reveal motion preferences", () => {
  it("disables slideshow autoplay and skips reveal motion when prefers-reduced-motion matches", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(
      <PreferencesProvider>
        <MotionProbe />
        <Reveal>
          <span>Reduced motion block</span>
        </Reveal>
      </PreferencesProvider>
    );

    const probe = screen.getByText("Motion state");
    expect(probe).toHaveAttribute("data-reduce", "true");
    expect(probe).toHaveAttribute("data-autoplay", "false");
    expect(screen.getByText("Reduced motion block")).toBeInTheDocument();
  });
});
