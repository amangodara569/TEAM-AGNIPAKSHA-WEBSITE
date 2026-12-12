import { cn } from "@/lib/utils";

interface BlockHeadingProps {
  children: string;
  className?: string;
}

// Shared large uppercase block heading scaling cleanly on small phones via theme token
export function BlockHeading({ children, className }: BlockHeadingProps) {
  return (
    <h3
      className={cn(
        "break-words font-display text-[length:var(--heading-block)] leading-none uppercase tracking-wide text-text",
        className
      )}
    >
      {children}
    </h3>
  );
}
