import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Accordion } from "@/components/ui/Accordion";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { Slideshow } from "@/components/ui/Slideshow";
import { Stat } from "@/components/ui/Stat";
import { Tabs, type TabOption } from "@/components/ui/Tabs";

const { mockUseReducedMotion } = vi.hoisted(() => ({
  mockUseReducedMotion: vi.fn(() => false),
}));

// Override useReducedMotion via module mock because ESM exports cannot be spied on directly.
vi.mock("framer-motion", async (importOriginal) => {
  const actual = await importOriginal<typeof import("framer-motion")>();
  return {
    ...actual,
    useReducedMotion: mockUseReducedMotion,
  };
});

afterEach(() => {
  mockUseReducedMotion.mockReturnValue(false);
  vi.useRealTimers();
  vi.restoreAllMocks();
});

// Stat displays target value and skips count-up when reduced motion is preferred.
describe("Stat", () => {
  it("renders target value, unit, and label", () => {
    render(<Stat value="3.5" unit="kN" label="Peak thrust" />);
    expect(screen.getByText("3.5")).toBeInTheDocument();
    expect(screen.getByText("kN")).toBeInTheDocument();
    expect(screen.getByText("Peak thrust")).toBeInTheDocument();
  });

  it("completes count-up animation to target value", () => {
    mockUseReducedMotion.mockReturnValue(false);
    // Drive requestAnimationFrame deterministically from 0ms past the 1500ms duration.
    let time = 0;
    vi.spyOn(performance, "now").mockImplementation(() => time);
    const rafQueue: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      rafQueue.push(cb);
      return rafQueue.length;
    });

    // Trigger IntersectionObserver immediately when Stat mounts.
    const OriginalIO = window.IntersectionObserver;
    window.IntersectionObserver = class ImmediateIO implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "0px";
      readonly scrollMargin = "0px";
      readonly thresholds = [0];
      constructor(private cb: IntersectionObserverCallback) {}
      observe = () => {
        this.cb(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver
        );
      };
      disconnect = vi.fn();
      takeRecords = vi.fn(() => []);
      unobserve = vi.fn();
    };

    render(<Stat value="120" unit="m" label="Apogee" countUp />);
    act(() => {
      time = 2000;
      const fn = rafQueue.shift();
      if (fn) fn(time);
    });

    expect(screen.getByText("120")).toBeInTheDocument();
    window.IntersectionObserver = OriginalIO;
  });
});

// Tabs support click selection, arrow key switching, and Escape to close.
describe("Tabs", () => {
  const items: TabOption[] = [
    { id: "propulsion", number: "01", label: "Propulsion", tagline: "Solid motor" },
    { id: "avionics", number: "02", label: "Avionics", tagline: "Flight computer" },
  ];

  it("opens a detail panel on click and switches tabs with arrow keys", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Tabs
        items={items}
        activeId={null}
        onChange={onChange}
        closeLabel="Close"
        renderPanel={(item) => <div>{`Panel ${item.label}`}</div>}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /Propulsion/i }));
    expect(onChange).toHaveBeenCalledWith("propulsion");

    rerender(
      <Tabs
        items={items}
        activeId="propulsion"
        onChange={onChange}
        closeLabel="Close"
        renderPanel={(item) => <div>{`Panel ${item.label}`}</div>}
      />
    );
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel Propulsion");

    const activeTab = screen.getByRole("tab", { name: /Propulsion/i });
    fireEvent.keyDown(activeTab, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith("avionics");
  });
});

// Accordion toggles items open and closed with accessible expanded state.
describe("Accordion", () => {
  it("expands a clicked question and collapses it on second click", () => {
    render(
      <Accordion
        items={[
          { id: "q1", question: "How to join?", answer: "Apply through recruitment." },
          { id: "q2", question: "Where do you launch?", answer: "Certified test sites." },
        ]}
      />
    );

    const firstBtn = screen.getByRole("button", { name: "How to join?" });
    expect(firstBtn).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(firstBtn);
    expect(firstBtn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Apply through recruitment.")).toBeInTheDocument();

    fireEvent.click(firstBtn);
    expect(firstBtn).toHaveAttribute("aria-expanded", "false");
  });
});

// Slideshow autoplay, manual arrows, keyboard arrows, touch swipe, hover pause, and timer reset.
describe("Slideshow", () => {
  const slides = [
    { label: "Slide One" },
    { label: "Slide Two" },
    { label: "Slide Three" },
  ];

  it("advances with fake timers, pauses on hover, and resets timer after manual switch", () => {
    vi.useFakeTimers();
    mockUseReducedMotion.mockReturnValue(false);

    render(<Slideshow items={slides} interval={3000} />);
    expect(screen.getByText("01 / 03")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByText("02 / 03")).toBeInTheDocument();

    const region = screen.getByRole("region", { name: "Hero slideshow" });
    fireEvent.mouseEnter(region);
    act(() => {
      vi.advanceTimersByTime(6000);
    });
    expect(screen.getByText("02 / 03")).toBeInTheDocument();

    fireEvent.mouseLeave(region);
    // Manual switch at 2000ms resets the 3000ms autoplay countdown.
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("03 / 03")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByText("03 / 03")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByText("01 / 03")).toBeInTheDocument();
  });

  it("supports keyboard arrow keys and touch swipe gestures", () => {
    render(<Slideshow items={slides} />);
    const region = screen.getByRole("region", { name: "Hero slideshow" });

    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(screen.getByText("02 / 03")).toBeInTheDocument();

    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(screen.getByText("01 / 03")).toBeInTheDocument();

    fireEvent.touchStart(region, { touches: [{ clientX: 200 }] });
    fireEvent.touchEnd(region, { changedTouches: [{ clientX: 120 }] });
    expect(screen.getByText("02 / 03")).toBeInTheDocument();
  });
});

// Marquee and Reveal respect prefers-reduced-motion.
describe("Marquee and Reveal reduced motion", () => {
  it("renders static marquee without duplicate hidden group when reduced motion is enabled", () => {
    mockUseReducedMotion.mockReturnValue(true);
    render(<Marquee items={[{ highlight: "1st", caption: "Place" }]} />);
    expect(screen.getAllByText("Place")).toHaveLength(1);
  });

  it("renders Reveal children in a plain wrapper when reduced motion is enabled", () => {
    mockUseReducedMotion.mockReturnValue(true);
    render(
      <Reveal>
        <span>Static content</span>
      </Reveal>
    );
    expect(screen.getByText("Static content")).toBeInTheDocument();
  });
});
