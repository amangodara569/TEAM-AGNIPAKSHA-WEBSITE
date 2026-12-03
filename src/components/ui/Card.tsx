import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  variant?: "default" | "interactive";
  className?: string;
}

// Shared card container merging into OLED black with a larger radius and subtle border
export function Card({ children, variant = "default", className }: CardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border border-border bg-surface p-6",
        variant === "interactive" &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-accent",
        className
      )}
    >
      {children}
    </div>
  );
}
