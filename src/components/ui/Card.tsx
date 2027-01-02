import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  variant?: "default" | "interactive";
  className?: string;
}

// Shared rounded card container without outer edge borders, with hover lift gated to hover-capable devices
export function Card({ children, variant = "default", className }: CardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-md bg-surface p-5 sm:p-6",
        variant === "interactive" &&
          "hover-lift transition-all duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
