import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  label: string;
  aspectRatio?: string;
  className?: string;
}

export function ImagePlaceholder({
  label,
  aspectRatio = "16 / 9",
  className,
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      style={{ aspectRatio }}
      className={cn(
        "flex w-full items-center justify-center rounded-md border border-border bg-placeholder px-4 text-center",
        className
      )}
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-text">
        {label}
      </span>
    </div>
  );
}
