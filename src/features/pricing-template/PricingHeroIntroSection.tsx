import Image from "next/image";
import Link from "next/link";
import { Send } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { PricingHeroConfig, PricingIntroConfig } from "@/types/pricing";

interface PricingHeroIntroSectionProps {
  idPrefix: string;
  hero: PricingHeroConfig;
  intro: PricingIntroConfig;
}

export function PricingHeroIntroSection({
  idPrefix,
  hero,
  intro,
}: PricingHeroIntroSectionProps) {
  const introHeadingId = `${idPrefix}-intro-heading`;

  return (
    <>
      <section className="relative flex min-h-[320px] items-center overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] pt-14 pb-10 sm:min-h-[380px] sm:pt-16 sm:pb-12">
        <Image
          src={hero.backgroundImage.src}
          alt={hero.backgroundImage.alt}
          fill
          priority
          sizes="100vw"
          aria-hidden="true"
          className="pointer-events-none object-cover object-center opacity-30 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/70"
        />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-5xl lg:text-6xl">
            {hero.heading}
          </h1>

          <nav
            aria-label="Breadcrumb"
            className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold"
          >
            <Link
              href="/"
              className="text-[var(--color-brand-green)] transition-colors hover:text-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
            >
              {hero.breadcrumbHomeLabel}
            </Link>
            <span aria-hidden="true" className="text-[var(--color-text-secondary)]">
              /
            </span>
            <span aria-current="page" className="text-[var(--color-text-primary)]">
              {hero.breadcrumbCurrentLabel}
            </span>
          </nav>

          <div
            aria-hidden="true"
            className="mx-auto mt-10 h-8 w-0.5 rounded-full bg-[var(--color-brand-green)]"
          />
        </div>
      </section>

      <section
        aria-labelledby={introHeadingId}
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2
            id={introHeadingId}
            className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl lg:text-4xl"
          >
            {intro.heading}
          </h2>

          <h3 className="mt-4 font-heading text-xl font-bold leading-snug text-[var(--color-text-primary)] sm:text-2xl">
            {intro.subheading}
          </h3>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {intro.tagline && (
            <p className="mt-5 text-base font-bold text-[var(--color-text-primary)] sm:text-lg">
              {intro.tagline}
            </p>
          )}

          <div className="mt-7 flex justify-center">
            <ButtonLink href={intro.ctaHref} className="px-7 py-3 text-base">
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{intro.ctaLabel}</span>
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
