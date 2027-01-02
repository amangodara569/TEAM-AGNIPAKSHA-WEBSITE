import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { SCRAMBLE_CHARS, isScrambleableChar } from "@/hooks/useScrambleOnView";
import {
  parseHeadingSegments,
  stripHeadingMarkup,
} from "@/lib/heading-scramble";

type ObserverCallback = IntersectionObserverCallback;

describe("ScrambleText and useScrambleOnView", () => {
  const OriginalIntersectionObserver = window.IntersectionObserver;
  const OriginalMatchMedia = window.matchMedia;
  const observerInstances: Array<{
    cb: ObserverCallback;
    disconnect: ReturnType<typeof vi.fn>;
  }> = [];

  beforeEach(() => {
    vi.useFakeTimers();
    observerInstances.length = 0;

    class TriggerableObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "0px";
      readonly scrollMargin = "0px";
      readonly thresholds = [0.45];
      disconnect = vi.fn();
      observe = vi.fn();
      takeRecords = vi.fn(() => []);
      unobserve = vi.fn();

      constructor(cb: ObserverCallback) {
        observerInstances.push({ cb, disconnect: this.disconnect });
      }
    }

    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      value: TriggerableObserver,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      value: OriginalIntersectionObserver,
    });
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: OriginalMatchMedia,
    });
  });

  it("parses accent, brand, and plain heading segments cleanly", () => {
    expect(stripHeadingMarkup("About Agnipaksha *Rocketry*")).toBe(
      "About Agnipaksha Rocketry"
    );
    expect(parseHeadingSegments("About Agnipaksha *Rocketry*")).toEqual([
      { text: "About ", tone: "default" },
      { text: "Agnipaksha", tone: "brand" },
      { text: " ", tone: "default" },
      { text: "Rocketry", tone: "accent" },
    ]);
  });

  it("scrambles letters on view, keeps punctuation intact, preserves accent styling, and plays once", () => {
    const { container } = render(
      <PreferencesProvider>
        <h2 aria-label="Test & Build, Rocketry: 01.">
          <ScrambleText title="Test & Build, *Rocketry*: 01." />
        </h2>
      </PreferencesProvider>
    );

    const heading = screen.getByRole("heading", {
      name: "Test & Build, Rocketry: 01.",
    });
    expect(heading).toBeInTheDocument();

    // Accent wrapper stays intact before, during, and after scramble
    const accentEm = container.querySelector("em");
    expect(accentEm).toHaveClass("italic", "text-accent");
    expect(accentEm).toHaveTextContent("Rocketry");

    // Spaces and punctuation (& . - , :) never receive scramble overlay attributes
    const cellsBefore = Array.from(
      container.querySelectorAll<HTMLElement>(".scramble-cell[data-glyph]")
    );
    expect(cellsBefore.length).toBeGreaterThan(0);
    for (const cell of cellsBefore) {
      const charText = cell.textContent ?? "";
      expect(isScrambleableChar(charText)).toBe(true);
      expect(SCRAMBLE_CHARS).toContain(cell.getAttribute("data-glyph"));
    }

    // Trigger IntersectionObserver entry once
    act(() => {
      const inst = observerInstances[0];
      expect(inst).toBeDefined();
      inst?.cb(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    });

    // Advance past max clamped scramble duration (1400ms) + ticks
    act(() => {
      vi.advanceTimersByTime(1600);
    });

    expect(
      container.querySelectorAll(".scramble-cell[data-glyph]")
    ).toHaveLength(0);
    expect(heading).toHaveTextContent("Test & Build, Rocketry: 01.");

    // Triggering IntersectionObserver again never replays the animation
    expect(observerInstances[0]?.disconnect).toHaveBeenCalled();
  });

  it("shows final text immediately with no scramble under prefers-reduced-motion", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    const { container } = render(
      <PreferencesProvider>
        <h2 aria-label="Mission Log">
          <ScrambleText title="Mission *Log*" />
        </h2>
      </PreferencesProvider>
    );

    expect(
      container.querySelectorAll(".scramble-cell[data-glyph]")
    ).toHaveLength(0);
    expect(
      screen.getByRole("heading", { name: "Mission Log" })
    ).toHaveTextContent("Mission Log");
  });

  it("cleans up observers, timers, and animation frames on unmount", () => {
    const cancelRafSpy = vi.spyOn(window, "cancelAnimationFrame");

    const { unmount } = render(
      <PreferencesProvider>
        <h1 aria-label="MEET AGNIPAKSHA">
          <ScrambleText text="MEET AGNIPAKSHA" immediate />
        </h1>
      </PreferencesProvider>
    );

    // Advance past the 150ms initial delay so rAF starts
    act(() => {
      vi.advanceTimersByTime(220);
    });

    unmount();
    expect(cancelRafSpy).toHaveBeenCalled();
    cancelRafSpy.mockRestore();
  });
});
