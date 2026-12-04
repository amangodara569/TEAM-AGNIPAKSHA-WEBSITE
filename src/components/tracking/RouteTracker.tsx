"use client";

import { useSectionTracking } from "@/hooks/useSectionTracking";
import type { KnownRoute } from "@/lib/cookies/constants";

// Client mount wrapper activating anonymous section tracking for a route.
export function RouteTracker({ route }: { route: KnownRoute }) {
  useSectionTracking(route);
  return null;
}
