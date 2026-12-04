import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Accessible form error/status message primitive.
export function FormMessage({
  id,
  children,
  tone = "error",
  className,
}: {
  id?: string;
  children?: ReactNode;
  tone?: "error" | "status";
  className?: string;
}) {
  if (!children) return null;

  return (
    <p
      id={id}
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "text-xs",
        tone === "error" ? "text-accent" : "text-text",
        className
      )}
    >
      {children}
    </p>
  );
}
