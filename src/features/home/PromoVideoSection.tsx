import Image from "next/image";
import { Play } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

export function PromoVideoSection() {
  const { promoVideo } = homeContent;

  return (
    <section
      aria-labelledby="promo-video-heading"
      className="relative overflow-hidden border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-20 sm:py-24"
    >
      <Image
        src={promoVideo.backgroundImage.src}
        alt={promoVideo.backgroundImage.alt}
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-15 select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/75"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading
          id="promo-video-heading"
          eyebrow={promoVideo.eyebrow}
          title={promoVideo.heading}
          showDivider={false}
        />

        <div className="mt-8 flex flex-col items-center gap-4">
          <a
            href={promoVideo.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={promoVideo.ctaLabel}
            className="inline-flex h-24 w-24 items-center justify-center rounded-full border-2 border-[var(--color-brand-green)] bg-white/95 text-[var(--color-brand-green)] shadow-sm transition-colors duration-150 hover:bg-[var(--color-brand-green)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-brand-green)]"
          >
            <Play className="ml-1 h-9 w-9 fill-current" aria-hidden="true" />
          </a>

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
    </section>
  );
}
