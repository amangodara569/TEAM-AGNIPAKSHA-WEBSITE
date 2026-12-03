"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { SubsystemPart } from "@/content/home";
import { MOTION_EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SubsystemSchematicProps {
  subsystemId: string;
  figLabel?: string;
  parts?: readonly SubsystemPart[];
  previewOnly?: boolean;
}

// Placeholder vector geometry for each subsystem part index
const PART_SHAPES = [
  "M 60 170 L 180 120 L 260 120 L 260 220 L 180 220 Z",
  "M 260 120 H 470 V 220 H 260 Z",
  "M 470 120 H 640 V 220 H 470 Z",
  "M 640 130 L 740 100 L 740 240 L 640 210 Z",
] as const;

// Renders a line-art subsystem schematic with stroke draw-in and synced part hover
export function SubsystemSchematic({
  subsystemId,
  figLabel,
  parts = [],
  previewOnly = false,
}: SubsystemSchematicProps) {
  const prefersReducedMotion = useReducedMotion();

  // Track which schematic part is hovered or focused to highlight it across SVG and labels
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);

  const activeParts =
    parts.length > 0
      ? parts
      : PART_SHAPES.map((_, i) => ({ id: `part-${i + 1}`, label: "" }));

  return (
    <div className="space-y-4">
      <div className="border border-border bg-bg p-4">
        <svg
          key={subsystemId}
          viewBox="0 0 800 340"
          aria-hidden={previewOnly}
          className="h-auto w-full fill-none"
        >
          {/* Centerline reference axis */}
          <line
            x1="24"
            y1="170"
            x2="776"
            y2="170"
            stroke="currentColor"
            strokeDasharray="6 6"
            className="text-border"
          />

          {activeParts.map((part, index) => {
            const d = PART_SHAPES[index % PART_SHAPES.length];
            const isHighlighted = hoveredPart === part.id;
            const isDimmed = hoveredPart !== null && !isHighlighted;

            return (
              <motion.path
                key={part.id}
                d={d}
                stroke="currentColor"
                strokeWidth={isHighlighted ? 3 : 2}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: MOTION_EASE,
                }}
                onMouseEnter={() => !previewOnly && setHoveredPart(part.id)}
                onMouseLeave={() => !previewOnly && setHoveredPart(null)}
                className={cn(
                  "transition-opacity duration-200",
                  !previewOnly && "cursor-pointer",
                  isHighlighted ? "text-accent" : "text-text",
                  isDimmed && "opacity-30"
                )}
              />
            );
          })}
        </svg>
      </div>

      {!previewOnly && figLabel && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            {figLabel}
          </span>

          <div className="flex flex-wrap gap-2">
            {parts.map((part) => {
              const isHighlighted = hoveredPart === part.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onMouseEnter={() => setHoveredPart(part.id)}
                  onMouseLeave={() => setHoveredPart(null)}
                  onFocus={() => setHoveredPart(part.id)}
                  onBlur={() => setHoveredPart(null)}
                  className={cn(
                    "border px-2.5 py-1 font-mono text-xs uppercase tracking-wider transition-colors duration-200",
                    isHighlighted
                      ? "border-accent text-accent"
                      : "border-border text-muted hover:text-text"
                  )}
                >
                  {part.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
