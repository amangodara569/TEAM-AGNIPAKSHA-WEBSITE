import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconLinkProps {
  href: string;
  label: string;
  icon?: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
}

// Keep icon links at least 44px tall, semibold for legibility, and wrap long emails safely
const LINK_CLASSES =
  "group inline-flex min-h-[var(--touch-target)] max-w-full items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-widest text-text/85 [overflow-wrap:anywhere] transition-colors duration-200 hover:text-accent";

// Shared link handling external URLs in a new tab, mailto/# in place, and internal routes via Link
export function IconLink({
  href,
  label,
  icon,
  onClick,
  className,
}: IconLinkProps) {
  const isExternal = href.startsWith("http://") || href.startsWith("https://");
  const isNativeAnchor = href.startsWith("mailto:") || href.startsWith("#");

  const content = (
    <>
      {icon}
      <span>{label}</span>
      {isExternal && (
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={cn(LINK_CLASSES, className)}
      >
        {content}
      </a>
    );
  }

  if (isNativeAnchor) {
    return (
      <a href={href} onClick={onClick} className={cn(LINK_CLASSES, className)}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={cn(LINK_CLASSES, className)}>
      {content}
    </Link>
  );
}
