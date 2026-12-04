"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/content";

interface HeaderNavProps {
  items: readonly NavItem[];
  primaryPhone: string;
  primaryPhoneHref: string;
  logoElement: React.ReactNode;
}

function normalizePath(path: string): string {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function HeaderNav({
  items,
  primaryPhone,
  primaryPhoneHref,
  logoElement,
}: HeaderNavProps) {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname || "/");

  const [isScrolled, setIsScrolled] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePricingOpen, setMobilePricingOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDesktopDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDesktopDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      window.scrollTo({ top: scrollY, behavior: "auto" });
    };
  }, [mobileMenuOpen]);

  const closeAllMenus = () => {
    setDesktopDropdownOpen(false);
    setMobileMenuOpen(false);
    setMobilePricingOpen(false);
  };

  const handleDropdownBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
      setDesktopDropdownOpen(false);
    }
  };

  return (
    <>
      {mobileMenuOpen && <div aria-hidden="true" className="h-20 lg:hidden" />}
      <header
        className={cn(
          "z-50 w-full border-b border-[var(--color-border-subtle)] bg-white transition-shadow duration-200",
          mobileMenuOpen ? "fixed inset-x-0 top-0" : "sticky top-0",
          isScrolled && "shadow-[var(--shadow-header)]"
        )}
      >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeAllMenus}
          className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-brand-green)]"
          aria-label="Raga Advertisers Home"
        >
          {logoElement}
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {items.map((item) => {
            if (item.children && item.children.length > 0) {
              const hasActiveChild = item.children.some(
                (child) => normalizePath(child.href) === currentPath
              );
              return (
                <div
                  key={item.label}
                  className="relative"
                  ref={dropdownRef}
                  onBlur={handleDropdownBlur}
                >
                  <button
                    type="button"
                    aria-expanded={desktopDropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)] xl:px-3",
                      hasActiveChild || desktopDropdownOpen
                        ? "bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]"
                        : "text-[var(--color-text-primary)] hover:text-[var(--color-brand-green)]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-150",
                        desktopDropdownOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {desktopDropdownOpen && (
                    <div
                      role="menu"
                      aria-label={`${item.label} packages`}
                      className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-[var(--color-border-subtle)] bg-white p-2 shadow-[var(--shadow-card)]"
                    >
                      {item.children.map((child) => {
                        const isChildActive =
                          normalizePath(child.href) === currentPath;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            onClick={closeAllMenus}
                            className={cn(
                              "block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]",
                              isChildActive
                                ? "bg-[var(--color-brand-green-tint)] font-semibold text-[var(--color-brand-green)]"
                                : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-brand-green)]"
                            )}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            if (!item.href) return null;
            const isActive = normalizePath(item.href) === currentPath;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAllMenus}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)] xl:px-3",
                  isActive
                    ? "bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]"
                    : "text-[var(--color-text-primary)] hover:text-[var(--color-brand-green)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop/Tablet Phone Callout + Mobile/Tablet Menu Button */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={primaryPhoneHref}
            className="hidden items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] px-3.5 py-1.5 transition-colors duration-150 hover:border-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)] sm:inline-flex xl:px-4"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-white">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-brand-green)]">
                Call Us Today
              </span>
              <span className="text-sm font-bold text-[var(--color-text-primary)]">
                {primaryPhone}
              </span>
            </span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-white text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Full-Height Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-20 bottom-0 z-50 overflow-y-auto overscroll-contain border-t border-[var(--color-border-subtle)] bg-white px-4 py-5 lg:hidden"
        >
            <ul className="flex flex-col gap-1">
              {items.map((item) => {
                if (item.children && item.children.length > 0) {
                  const hasActiveChild = item.children.some(
                    (child) => normalizePath(child.href) === currentPath
                  );
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={mobilePricingOpen}
                        onClick={() => setMobilePricingOpen((prev) => !prev)}
                        className={cn(
                          "flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]",
                          hasActiveChild || mobilePricingOpen
                            ? "bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]"
                            : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]"
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-150",
                            mobilePricingOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      {mobilePricingOpen && (
                        <ul className="mt-1 ml-3 flex flex-col gap-1 border-l-2 border-[var(--color-brand-green)] pl-3">
                          {item.children.map((child) => {
                            const isChildActive =
                              normalizePath(child.href) === currentPath;
                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={closeAllMenus}
                                  aria-current={isChildActive ? "page" : undefined}
                                  className={cn(
                                    "flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]",
                                    isChildActive
                                      ? "bg-[var(--color-brand-green-tint)] font-semibold text-[var(--color-brand-green)]"
                                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-brand-green)]"
                                  )}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                }

                if (!item.href) return null;
                const isActive = normalizePath(item.href) === currentPath;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeAllMenus}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]",
                        isActive
                          ? "bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]"
                          : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-brand-green)]"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 border-t border-[var(--color-border-subtle)] pt-4">
              <a
                href={primaryPhoneHref}
                onClick={closeAllMenus}
                className="flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[var(--color-brand-green)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Us Today: {primaryPhone}</span>
              </a>
            </div>
          </nav>
      )}
    </header>
    </>
  );
}
