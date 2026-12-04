"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

const PROMO_EMBED_URL =
  "https://www.youtube-nocookie.com/embed/d_xJTQtVLPU?autoplay=1&rel=0";

export function PromoVideoSection() {
  const { promoVideo } = homeContent;
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  return (
    <section
      aria-labelledby="promo-video-heading"
      className="relative overflow-hidden border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-24 sm:py-28"
    >
      <Image
        src={promoVideo.backgroundImage.src}
        alt={promoVideo.backgroundImage.alt}
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none scale-110 object-cover object-center opacity-40 select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/60"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          id="promo-video-heading"
          eyebrow={promoVideo.eyebrow}
          title={promoVideo.heading}
          showDivider={false}
        />

        <div className="mt-8 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            aria-label={promoVideo.ctaLabel}
            className="inline-flex h-24 w-24 items-center justify-center rounded-full border-2 border-[var(--color-brand-green)] bg-white/95 text-[var(--color-brand-green)] shadow-sm transition-colors duration-150 hover:bg-[var(--color-brand-green)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-brand-green)]"
          >
            <Play className="ml-1 h-9 w-9 fill-current" aria-hidden="true" />
          </button>

          <a
            href={promoVideo.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[var(--color-brand-green)] underline-offset-4 hover:underline"
          >
            {promoVideo.ctaLabel}
          </a>
        </div>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="promo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[var(--color-text-primary)] p-2 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-3 py-2 text-white">
              <p id="promo-modal-title" className="text-sm font-semibold">
                {promoVideo.heading}
              </p>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close promo video"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              <iframe
                src={PROMO_EMBED_URL}
                title="Raga Advertisers Agency Promo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
