import Image from "next/image";
import Link from "next/link";
import { blogsPageContent } from "@/content/blogs";

export function BlogsLayoutSection() {
  const { hero, listing } = blogsPageContent;

  return (
    <>
      {/* Blogs Hero Section */}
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
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-5xl lg:text-5xl">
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

      {/* Latest Blogs & Insights Listing Container (Reserved Empty) */}
      <section
        aria-labelledby="blogs-latest-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <h2
              id="blogs-latest-heading"
              className="font-heading text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl lg:text-4xl"
            >
              {listing.sectionHeading}
            </h2>
            <span
              aria-hidden="true"
              className="mt-3 h-1 w-16 rounded-full bg-[var(--color-brand-green)]"
            />
          </div>

          <div
            id="blogs-listing-grid"
            aria-label="Reserved blog articles listing container"
            className="mt-12 min-h-[280px] rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] sm:min-h-[340px]"
          />
        </div>
      </section>
    </>
  );
}
