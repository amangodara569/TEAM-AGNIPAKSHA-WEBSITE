import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  variant?: "default" | "interactive";
  className?: string;
}

// Shared card container using surface background, border token, and radius token
export function Card({ children, variant = "default", className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-sm border border-border bg-surface p-6",
        variant === "interactive" &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-accent",
        className
      )}
    >
      {children}
    </div>
  );
}
