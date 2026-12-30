import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "link" | "icon";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  onClick?: () => void;
  arrow?: boolean;
  ariaLabel?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

// Original dark OLED button styles with orange hover borders removed (was hover:border-accent)
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-text text-bg border border-text hover:bg-transparent hover:text-text",
  secondary:
    "rounded-full border border-border bg-transparent text-text hover:border-text hover:bg-text hover:text-bg",
  ghost:
    "border border-transparent bg-transparent text-text hover:border-border hover:bg-surface",
  // Keep inline link buttons at least 44px tall for reliable phone taps
  link: "min-h-[var(--touch-target)] border-0 bg-transparent px-0 py-2 text-text hover:text-accent",
  icon: "rounded-full border border-border bg-bg/70 text-text hover:border-text hover:text-text min-h-[var(--touch-target)] min-w-[var(--touch-target)] justify-center p-0",
};

// Enforce the 44px minimum touch target height across all button sizes
const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[var(--touch-target)] px-4 py-2 text-xs",
  md: "min-h-[var(--touch-target)] px-6 py-2.5 text-xs",
  lg: "min-h-12 px-6 py-3 text-xs sm:px-8 sm:text-sm",
};

// Shared button and CTA link component using theme tokens
export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  arrow = false,
  ariaLabel,
  className,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const classes = cn(
    "group inline-flex max-w-full items-center justify-center gap-2.5 font-display font-semibold tracking-widest uppercase text-center transition-colors duration-200 disabled:opacity-50",
    VARIANT_CLASSES[variant],
    variant !== "icon" && variant !== "link" && SIZE_CLASSES[size],
    className
  );

  // Keep children directly inside the flex container so icons and text stay on one row
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {content}
    </button>
  );
}
