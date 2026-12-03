import { cn } from "@/lib/utils";

interface BlockHeadingProps {
  children: string;
  className?: string;
}

// Shared large uppercase block heading for sub-blocks like Mission and Vision
export function BlockHeading({ children, className }: BlockHeadingProps) {
  return (
    <h3
      className={cn(
        "font-display text-3xl leading-none uppercase tracking-wide text-text md:text-5xl lg:text-6xl",
        className
      )}
    >
      {children}
    </h3>
  );
}
