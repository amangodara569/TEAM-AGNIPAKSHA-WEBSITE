"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/utils";

// Keep navbar links full brightness and semibold so thin display glyphs stay legible on OLED black
const NAV_LINK_CLASS =
  "relative inline-flex min-h-[var(--touch-target)] items-center gap-1.5 py-2 font-display text-xs font-semibold leading-none tracking-[0.1em] uppercase whitespace-nowrap text-text transition-colors duration-200 hover:text-accent after:absolute after:inset-x-0 after:bottom-1 after:h-[2px] after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-250 after:ease-out hover:after:scale-x-100";

// Global fixed header with compact mobile bar, safe-area padding, and focus-trapped drawer
export function Navbar() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close menus during render when the route changes (handles link clicks and back/forward navigation)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setDropdownOpen(false);
    setMobileOpen(false);
  }

  // Track page scroll passively so header backdrop strengthens without blocking scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown and mobile drawer on Escape, outside click, or browser back gesture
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
    const onPopState = () => {
      setDropdownOpen(false);
      setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  // Lock background scroll and trap keyboard focus inside the mobile drawer while open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";

    if (!mobileOpen) {
      return () => {
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
      };
    }

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onTrapKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onTrapKey);
    const triggerButton = menuButtonRef.current;

    return () => {
      document.removeEventListener("keydown", onTrapKey);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      triggerButton?.focus();
    };
  }, [mobileOpen]);

  // Only trigger hover open/close on mouse devices so touch screens use click cleanly
  const handleDropdownHover = (open: boolean) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover)").matches
    ) {
      setDropdownOpen(open);
    }
  };

  const { nav } = homeContent;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[calc(var(--nav-height)+env(safe-area-inset-top,0px))]">
        <div
          aria-hidden="true"
          className={cn(
            "site-header-backdrop pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(100%+32px)] md:h-[calc(100%+46px)]",
            scrolled && "is-solid"
          )}
        />
        <div className="flex h-full items-center gap-4 px-[var(--gutter)] pt-[env(safe-area-inset-top,0px)] sm:gap-6 md:pt-2">
          <Link
            href="/"
            aria-label={nav.homeAriaLabel}
            className="inline-flex min-h-[var(--touch-target)] shrink-0 items-center gap-2.5 sm:gap-3"
          >
            {/* Render a larger circular team emblem followed by the team wordmark */}
            <Image
              src={nav.brandLogoSrc}
              alt={nav.brandLabel}
              width={56}
              height={56}
              sizes="(max-width: 768px) 44px, 56px"
              className="h-11 w-11 rounded-full object-cover md:h-14 md:w-14"
            />
            {/* Render AGNIPAKSHA in aerospace blue right after the team logo */}
            <span className="font-display text-xs font-semibold tracking-[0.14em] uppercase text-hero-brand sm:text-sm md:text-base">
              {nav.brandWordmark}
            </span>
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
                  onMouseEnter={() => handleDropdownHover(true)}
                  onMouseLeave={() => handleDropdownHover(false)}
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
                      "absolute top-[calc(100%+8px)] -left-4 min-w-[210px] overflow-hidden rounded-md bg-surface/95 py-2 shadow-2xl transition-all duration-200 md:backdrop-blur-xl md:backdrop-saturate-150",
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
                        className="flex min-h-[var(--touch-target)] items-center px-5 font-display text-[11px] font-semibold leading-none tracking-[0.09em] uppercase text-text/90 transition-colors duration-200 hover:bg-white/7 hover:text-accent"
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
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? nav.closeMenuAriaLabel : nav.openMenuAriaLabel
            }
            onClick={() => setMobileOpen((prev) => !prev)}
            className="ml-auto flex min-h-[var(--touch-target)] min-w-[var(--touch-target)] flex-col items-center justify-center gap-[5px] md:hidden"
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
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label={nav.mobileAriaLabel}
        aria-hidden={!mobileOpen}
        className={cn(
          "fixed inset-y-0 right-0 z-60 flex w-[min(320px,84vw)] flex-col gap-1 overflow-y-auto overscroll-contain bg-bg/98 px-6 pt-[calc(var(--nav-height)+1.25rem+env(safe-area-inset-top,0px))] pb-[calc(2rem+env(safe-area-inset-bottom,0px))] transition-transform duration-300 ease-out md:hidden",
          mobileOpen ? "visible translate-x-0" : "invisible translate-x-full"
        )}
      >
        {nav.links.map((item) => (
          <div key={item.label} className="flex flex-col">
            <Link
              href={item.href}
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex min-h-[var(--touch-target)] items-center font-display text-xs font-semibold tracking-[0.11em] uppercase transition-colors hover:text-accent",
                pathname === item.href ? "text-accent" : "text-text"
              )}
            >
              {item.label}
            </Link>
            {item.children && (
              <div className="mb-2 flex flex-col border-l border-border pl-4">
                {item.children.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-[var(--touch-target)] items-center font-display text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-accent",
                      pathname === sub.href ? "text-accent" : "text-text/85"
                    )}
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
