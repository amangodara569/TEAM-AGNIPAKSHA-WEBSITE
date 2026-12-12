import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerSize = "default" | "narrow" | "wide";

interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  default: "max-w-7xl",
  narrow: "max-w-4xl",
  wide: "max-w-screen-2xl",
};

// Centered max-width wrapper with responsive side padding down to 320px phones
export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-5 md:px-8",
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </div>
  );
}
