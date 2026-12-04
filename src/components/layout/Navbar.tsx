"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/utils";

const NAV_LINK_CLASS =
  "relative inline-flex items-center gap-1.5 py-2.5 font-display text-[10px] leading-none tracking-[0.11em] uppercase whitespace-nowrap text-text/78 transition-colors duration-200 hover:text-text after:absolute after:inset-x-0 after:bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:bg-text after:transition-transform after:duration-250 after:ease-out hover:after:scale-x-100";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const { nav } = homeContent;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[88px]">
        <div
          aria-hidden="true"
          className={cn(
            "site-header-backdrop pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(100%+46px)]",
            scrolled && "is-solid"
          )}
        />
        <div className="flex h-full items-center gap-7 px-[var(--gutter)] pt-3">
          <Link
            href="/"
            aria-label={`${nav.brandLabel} - ${nav.homeAriaLabel}`}
            className="shrink-0 font-display text-xs tracking-[0.14em] uppercase text-text"
          >
            {nav.brandLabel}
          </Link>

          <nav
            aria-label={nav.primaryAriaLabel}
            className="ml-auto hidden items-center gap-[clamp(18px,2.4vw,44px)] md:flex"
          >
            {nav.links.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className={cn(
                      NAV_LINK_CLASS,
                      dropdownOpen && "text-text after:scale-x-100"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-3 w-3 transition-transform duration-200",
                        dropdownOpen && "rotate-180"
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "absolute top-[calc(100%+10px)] -left-4 min-w-[210px] border border-border bg-[#0c0c0e]/80 py-2 backdrop-blur-[22px] backdrop-saturate-150 transition-all duration-200",
                      dropdownOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-1.5 opacity-0"
                    )}
                  >
                    {item.children.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setDropdownOpen(false)}
                        className="block px-5 py-2.5 font-display text-[9px] leading-none tracking-[0.1em] uppercase text-muted transition-colors duration-200 hover:bg-white/7 hover:text-text"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    NAV_LINK_CLASS,
                    pathname === item.href && "text-text after:scale-x-100"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? nav.closeMenuAriaLabel : nav.openMenuAriaLabel
            }
            onClick={() => setMobileOpen((prev) => !prev)}
            className="ml-auto flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span
              className={cn(
                "h-[2px] w-[22px] bg-text transition-all duration-250",
                mobileOpen && "translate-y-[7px] rotate-45"
              )}
            />
            <span
              className={cn(
                "h-[2px] w-[22px] bg-text transition-opacity duration-250",
                mobileOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "h-[2px] w-[22px] bg-text transition-all duration-250",
                mobileOpen && "-translate-y-[7px] -rotate-45"
              )}
            />
          </button>
        </div>
      </header>

      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={cn(
          "fixed inset-0 z-55 bg-black/60 transition-opacity duration-300 md:hidden",
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      />

      <nav
        id="mobile-nav-drawer"
        aria-label={nav.mobileAriaLabel}
        className={cn(
          "fixed inset-y-0 right-0 z-60 flex w-[min(320px,82vw)] flex-col gap-1 bg-[#08080a]/85 px-8 pt-24 pb-8 backdrop-blur-2xl backdrop-saturate-150 transition-transform duration-350 ease-out md:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {nav.links.map((item) => (
          <div key={item.label} className="flex flex-col">
            <Link
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center font-display text-xs tracking-[0.11em] uppercase text-text/85 transition-colors hover:text-text"
            >
              {item.label}
            </Link>
            {item.children && (
              <div className="mb-2 flex flex-col border-l border-border pl-4">
                {item.children.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center font-display text-[10px] tracking-[0.1em] uppercase text-muted transition-colors hover:text-text"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </>
  );
}
