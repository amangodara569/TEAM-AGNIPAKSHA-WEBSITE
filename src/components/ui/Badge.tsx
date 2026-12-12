import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  tone?: "muted" | "accent";
  className?: string;
}

// Shared category or status label using theme typography and color tokens
export function Badge({ children, tone = "muted", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-widest",
        tone === "accent" ? "text-accent" : "text-text/85",
        className
      )}
    >
      {children}
    </span>
  );
}
