import { describe, expect, it } from "vitest";
import {
  HERO_SLIDE_INTERVAL_MS,
  HERO_ZOOM_DURATION,
  HERO_ZOOM_SCALE,
  MOTION_DUR_BASE,
  MOTION_DUR_FAST,
  MOTION_DUR_SLOW,
  MOTION_EASE,
  REVEAL_OFFSET_Y,
  REVEAL_VIEWPORT_AMOUNT,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

// Class name helper behavior across truthy and falsy inputs.
describe("cn", () => {
  it("joins non-empty class strings with a single space", () => {
    expect(cn("btn", "btn-primary", "px-4")).toBe("btn btn-primary px-4");
  });

  it("ignores false, null, and undefined values", () => {
    expect(cn("base", false, null, undefined, "active")).toBe("base active");
  });

  it("returns an empty string when all inputs are falsy", () => {
    expect(cn(false, null, undefined)).toBe("");
  });
});

// Motion and timing constants stay within expected positive bounds.
describe("constants", () => {
  it("defines a valid cubic-bezier tuple and positive durations", () => {
    expect(MOTION_EASE).toHaveLength(4);
    expect(MOTION_DUR_FAST).toBeGreaterThan(0);
    expect(MOTION_DUR_BASE).toBeGreaterThan(MOTION_DUR_FAST);
    expect(MOTION_DUR_SLOW).toBeGreaterThan(MOTION_DUR_BASE);
  });

  it("defines hero slideshow and reveal defaults", () => {
    expect(HERO_SLIDE_INTERVAL_MS).toBeGreaterThanOrEqual(1000);
    expect(HERO_ZOOM_DURATION).toBeGreaterThan(0);
    expect(HERO_ZOOM_SCALE).toBeGreaterThan(1);
    expect(REVEAL_OFFSET_Y).toBeGreaterThan(0);
    expect(REVEAL_VIEWPORT_AMOUNT).toBeGreaterThan(0);
    expect(REVEAL_VIEWPORT_AMOUNT).toBeLessThanOrEqual(1);
  });
});
