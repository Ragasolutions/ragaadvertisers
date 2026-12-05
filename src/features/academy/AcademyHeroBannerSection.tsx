import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Send } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { academyContent } from "@/content/academy";

export function AcademyHeroBannerSection() {
  const { hero, banner, about } = academyContent;

  return (
    <>
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] pt-12 pb-10 sm:pt-14 sm:pb-12">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center justify-center gap-2 text-sm font-semibold"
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

          <p className="font-script text-xl text-[var(--color-brand-green)] sm:text-2xl">
            {hero.eyebrow}
          </p>

          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
            {hero.heading}
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-7 flex justify-center">
            <ButtonLink href={hero.enquiryCtaHref} className="px-7 py-3 text-base">
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{hero.enquiryCtaLabel}</span>
            </ButtonLink>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto mt-8 h-7 w-0.5 rounded-full bg-[var(--color-brand-green)]"
          />
        </div>
      </section>

      <section
        aria-label="RaGa Academy overview banner"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <figure className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white p-2 shadow-[var(--shadow-card)] sm:p-3">
            <Image
              src={banner.image.src}
              alt={banner.image.alt}
              width={banner.image.width}
              height={banner.image.height}
              priority
              sizes="(max-width: 1024px) 100vw, 992px"
              className="h-auto w-full rounded-xl object-cover"
            />
            <figcaption className="px-2 pt-3 pb-1 text-center text-sm font-medium text-[var(--color-text-secondary)]">
              {banner.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-labelledby="about-raga-academy-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="about-raga-academy-heading"
            eyebrow={about.eyebrow}
            title={about.heading}
          />

          <div className="mt-8 space-y-4 text-center text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-[17px]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            {about.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] px-5 py-2 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-[var(--color-brand-green)]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
