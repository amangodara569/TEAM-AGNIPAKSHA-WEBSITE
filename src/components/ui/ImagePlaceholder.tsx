import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  label: string;
  aspectRatio?: string;
  src?: string;
  alt?: string;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  className?: string;
  // Allows callers like the mobile hero slideshow to preserve the full uncropped photo
  imageClassName?: string;
}

// Renders a real Next Image when src is provided, or a sized placeholder box
export function ImagePlaceholder({
  label,
  aspectRatio = "16 / 9",
  src,
  alt,
  priority = false,
  fill = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
  imageClassName,
}: ImagePlaceholderProps) {
  if (src) {
    return (
      // Use black bg-bg behind real photos so they never flash a grey placeholder color while switching
      <div
        className={cn(
          "relative overflow-hidden bg-bg",
          fill ? "h-full w-full" : "w-full rounded-md border border-border",
          className
        )}
        style={fill ? undefined : { aspectRatio }}
      >
        <Image
          src={src}
          alt={alt ?? label}
          fill
          priority={priority}
          sizes={sizes}
          className={imageClassName ?? "object-cover"}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      style={fill ? undefined : { aspectRatio }}
      className={cn(
        "flex items-center justify-center bg-placeholder px-4 text-center",
        fill ? "h-full w-full" : "w-full rounded-md border border-border",
        className
      )}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-text">
        {label}
      </span>
    </div>
  );
}
