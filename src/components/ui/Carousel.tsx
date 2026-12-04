"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CarouselProps {
  slides: ReactNode[];
  ariaLabel: string;
  desktopPerPage?: number;
  tabletPerPage?: number;
  mobilePerPage?: number;
  showCounter?: boolean;
  controlsPosition?: "bottom" | "sides" | "dots-only";
  autoplayMs?: number;
  gridGapClassName?: string;
  className?: string;
}

type ViewportMode = "mobile" | "tablet" | "desktop";

function getViewportMode(): ViewportMode {
  if (typeof window === "undefined") return "desktop";
  if (window.innerWidth < 640) return "mobile";
  if (window.innerWidth < 1024) return "tablet";
  return "desktop";
}

function getPerPageForMode(
  mode: ViewportMode,
  desktopPerPage: number,
  tabletPerPage: number,
  mobilePerPage: number
): number {
  if (mode === "mobile") return mobilePerPage;
  if (mode === "tablet") return tabletPerPage;
  return desktopPerPage;
}

export function Carousel({
  slides,
  ariaLabel,
  desktopPerPage = 3,
  tabletPerPage = 2,
  mobilePerPage = 1,
  showCounter = false,
  controlsPosition = "bottom",
  autoplayMs,
  gridGapClassName = "gap-5",
  className,
}: CarouselProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState<ViewportMode>("desktop");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateMode = () => {
      setItemsPerView(getViewportMode());
    };
    const rafId = window.requestAnimationFrame(updateMode);
    window.addEventListener("resize", updateMode, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateMode);
    };
  }, []);

  const activePerPage = getPerPageForMode(
    itemsPerView,
    desktopPerPage,
    tabletPerPage,
    mobilePerPage
  );
  const totalPages = Math.max(1, Math.ceil(slides.length / activePerPage));
  const safePage = Math.min(pageIndex, totalPages - 1);

  useEffect(() => {
    if (!autoplayMs || autoplayMs <= 0 || isPaused || totalPages <= 1) {
      return;
    }
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timerId = window.setInterval(() => {
      const mode = getViewportMode();
      const count = Math.max(
        1,
        Math.ceil(
          slides.length /
            getPerPageForMode(mode, desktopPerPage, tabletPerPage, mobilePerPage)
        )
      );
      setPageIndex((prev) => (prev + 1) % count);
    }, autoplayMs);

    return () => window.clearInterval(timerId);
  }, [autoplayMs, isPaused, slides.length, totalPages, mobilePerPage, tabletPerPage, desktopPerPage]);

  const handlePrev = () => {
    const mode = getViewportMode();
    setItemsPerView(mode);
    const count = Math.max(
      1,
      Math.ceil(
        slides.length /
          getPerPageForMode(mode, desktopPerPage, tabletPerPage, mobilePerPage)
      )
    );
    setPageIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    const mode = getViewportMode();
    setItemsPerView(mode);
    const count = Math.max(
      1,
      Math.ceil(
        slides.length /
          getPerPageForMode(mode, desktopPerPage, tabletPerPage, mobilePerPage)
      )
    );
    setPageIndex((prev) => (prev + 1) % count);
  };

  const start = safePage * activePerPage;
  const visibleSlides = slides.slice(start, start + activePerPage);

  const gridColsClass = cn(
    "grid min-w-0 flex-1",
    gridGapClassName,
    mobilePerPage === 1 && "grid-cols-1",
    mobilePerPage === 2 && "grid-cols-2",
    tabletPerPage === 1 && "sm:grid-cols-1",
    tabletPerPage === 2 && "sm:grid-cols-2",
    tabletPerPage === 3 && "sm:grid-cols-3",
    tabletPerPage === 5 && "sm:grid-cols-5",
    desktopPerPage === 2 && "lg:grid-cols-2",
    desktopPerPage === 3 && "lg:grid-cols-3",
    desktopPerPage === 5 && "lg:grid-cols-5"
  );

  const arrowButtonClass =
    "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-subtle)] bg-white text-[var(--color-text-primary)] shadow-xs transition-colors hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)] sm:h-11 sm:w-11";

  const dotsBlock = (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      {Array.from({ length: totalPages }).map((_, idx) => (
        <button
          key={idx}
          type="button"
          onClick={() => {
            setItemsPerView(getViewportMode());
            setPageIndex(idx);
          }}
          aria-label={`Go to ${ariaLabel} page ${idx + 1}`}
          aria-current={idx === safePage ? "true" : undefined}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
        >
          <span
            className={cn(
              "block h-2.5 rounded-full transition-all",
              idx === safePage
                ? "w-6 bg-[var(--color-brand-green)]"
                : "w-2.5 bg-[#D4D8D1] hover:bg-[#B8BEB4]"
            )}
          />
        </button>
      ))}
    </div>
  );

  if (controlsPosition === "sides") {
    return (
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        className={cn("flex items-center gap-2 sm:gap-4", className)}
      >
        {totalPages > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Previous ${ariaLabel}`}
            className={arrowButtonClass}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div className={gridColsClass}>{visibleSlides}</div>

        {totalPages > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next ${ariaLabel}`}
            className={arrowButtonClass}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className={cn("flex flex-col gap-6", className)}
    >
      <div className={gridColsClass}>{visibleSlides}</div>

      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {controlsPosition !== "dots-only" && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${ariaLabel}`}
              className={arrowButtonClass}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {showCounter && controlsPosition !== "dots-only" ? (
            <span className="min-w-[4.5rem] text-center text-sm font-semibold text-[var(--color-text-secondary)]">
              {safePage + 1} / {totalPages}
            </span>
          ) : (
            dotsBlock
          )}

          {controlsPosition !== "dots-only" && (
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${ariaLabel}`}
              className={arrowButtonClass}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
