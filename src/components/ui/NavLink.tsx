import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  active?: boolean;
  className?: string;
}

// Shared navigation link used in navbar, dropdowns, mobile menu, and footer
export function NavLink({
  href,
  children,
  active = false,
  className,
}: NavLinkProps) {
  return (
    <Link
      href={href}
      // Enforce 44px minimum touch height and semibold weight for clear legibility
      className={cn(
        "inline-flex min-h-[var(--touch-target)] items-center font-display text-xs font-semibold uppercase tracking-widest transition-all duration-200 hover:translate-x-1 hover:text-text",
        active ? "text-accent" : "text-muted",
        className
      )}
    >
      {children}
    </Link>
  );
}
