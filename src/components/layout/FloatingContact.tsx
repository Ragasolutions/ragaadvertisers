"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, MessageCircle, Phone, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  const {
    floatingWidgetPhone,
    floatingWidgetPhoneHref,
    whatsappUrl,
  } = siteConfig.contact;

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      {/* Bottom-Left Floating WhatsApp & Phone Widget (+91-9878979111) */}
      <div
        ref={widgetRef}
        className="fixed bottom-4 left-4 z-30 flex flex-col items-start gap-2.5 sm:bottom-6 sm:left-6"
      >
        {isOpen && (
          <div
            id="floating-contact-panel"
            role="region"
            aria-label="Quick contact options"
            className="w-60 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-2 shadow-[var(--shadow-card)]"
          >
            <p className="px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
              Quick Connect
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-white">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span>WhatsApp</span>
                <span className="text-xs font-normal text-[var(--color-text-secondary)]">
                  {floatingWidgetPhone}
                </span>
              </span>
            </a>

            <a
              href={floatingWidgetPhoneHref}
              className="mt-1 flex min-h-[44px] items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-brand-green)] bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span>Call Direct</span>
                <span className="text-xs font-normal text-[var(--color-text-secondary)]">
                  {floatingWidgetPhone}
                </span>
              </span>
            </a>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="floating-contact-panel"
            aria-label={isOpen ? "Close quick contact options" : "Open quick contact options"}
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-white shadow-[var(--shadow-card)] transition-colors duration-150 hover:bg-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          {!isOpen && (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="hidden rounded-full border border-[var(--color-border-subtle)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text-primary)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)] sm:inline-flex"
            >
              Contact us
            </button>
          )}
        </div>
      </div>

      {/* Bottom-Right Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={cn(
          "fixed right-4 bottom-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-subtle)] bg-white text-[var(--color-brand-green)] shadow-[var(--shadow-card)] transition-all duration-200 hover:border-[var(--color-brand-green)] hover:bg-[var(--color-brand-green-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)] sm:right-6 sm:bottom-6",
          showBackToTop
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>
    </>
  );
}
