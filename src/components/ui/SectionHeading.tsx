import { BrandText } from "@/components/ui/BrandText";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { stripHeadingMarkup } from "@/lib/heading-scramble";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

// Shared section heading with diamond eyebrow, rule line, and H2 accent title
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <header
      className={cn("mb-10 md:mb-16", centered && "text-center", className)}
    >
      <div
        className={cn(
          "flex items-center gap-4 font-display text-xs uppercase tracking-widest text-text",
          centered && "justify-center"
        )}
      >
        <span className="inline-flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-2 w-2 rotate-45 border border-text"
          />
          <span>
            <BrandText text={eyebrow} />
          </span>
        </span>
        {!centered && (
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-border to-transparent"
          />
        )}
      </div>

      {/* Fluid clamp heading prevents long words from overflowing 320px screens */}
      <h2
        aria-label={stripHeadingMarkup(title)}
        className="mt-5 break-words font-display text-[length:var(--heading-h2)] leading-tight uppercase tracking-wide text-text"
      >
        <ScrambleText title={title} />
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-muted md:text-lg">
          <BrandText text={subtitle} />
        </p>
      )}
    </header>
  );
}
