import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTone = "base" | "alt";

interface SectionProps {
  children: ReactNode;
  id?: string;
  tone?: SectionTone;
  fullBleed?: boolean;
  belowFold?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  base: "bg-bg",
  alt: "bg-bg-alt",
};

// Page section wrapper handling background tone, mobile vertical spacing, and off-screen paint skipping
export function Section({
  children,
  id,
  tone = "base",
  fullBleed = false,
  belowFold = false,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        TONE_CLASSES[tone],
        !fullBleed && "py-14 md:py-32",
        belowFold && "below-fold-section",
        className
      )}
    >
      {children}
    </section>
  );
}
