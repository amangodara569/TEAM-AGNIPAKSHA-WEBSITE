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

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-text text-bg border border-text hover:bg-transparent hover:text-text",
  secondary:
    "rounded-full border border-border bg-transparent text-text hover:border-text hover:bg-text hover:text-bg",
  ghost:
    "border border-transparent bg-transparent text-text hover:border-border hover:bg-surface",
  link: "border-0 bg-transparent px-0 text-text hover:text-accent",
  icon: "rounded-full border border-border bg-bg/70 text-text hover:border-accent hover:text-accent min-h-11 min-w-11 justify-center p-0",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-xs",
  lg: "h-12 px-8 text-sm",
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
    "group inline-flex items-center gap-3 font-display tracking-widest uppercase whitespace-nowrap transition-colors duration-200 disabled:opacity-50",
    VARIANT_CLASSES[variant],
    variant !== "icon" && variant !== "link" && SIZE_CLASSES[size],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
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
