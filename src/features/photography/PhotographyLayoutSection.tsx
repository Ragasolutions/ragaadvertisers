import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  photographyContent,
  type PhotographyFeatureItem,
} from "@/content/photography";
import { PhotographyEnquiryForm } from "@/features/photography/PhotographyEnquiryForm";

function FeatureBulletList({
  heading,
  items,
}: {
  heading: string;
  items: readonly PhotographyFeatureItem[];
}) {
  return (
    <div className="space-y-2.5">
      <p className="text-sm font-bold text-[var(--color-text-primary)] sm:text-[15px]">
        {heading}
      </p>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
        {items.map((item) => (
          <li key={item.label}>
            <span className="font-semibold text-[var(--color-text-primary)]">
              {item.label}:
            </span>{" "}
            {item.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PhotographyLayoutSection() {
  const { hero, intro, services, sidebar, enquiry, letsTalk, faq } =
    photographyContent;

  return (
    <>
      {/* 1. Hero Section */}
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
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
            {hero.heading}
          </h1>

          <nav
            aria-label="Breadcrumb"
            className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold"
          >
            <Link
              href="/"
              className="text-[var(--color-brand-green)] transition-colors hover:text-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
            >
              {hero.breadcrumbHomeLabel}
            </Link>
            <span
              aria-hidden="true"
              className="text-[var(--color-text-secondary)]"
            >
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

      {/* 2. Intro Section */}
      <section
        aria-labelledby="photography-intro-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2
            id="photography-intro-heading"
            className="font-heading text-2xl font-bold leading-snug tracking-tight text-[var(--color-text-primary)] sm:text-3xl lg:text-4xl"
          >
            {intro.heading}
          </h2>

          <div className="mx-auto mt-5 max-w-4xl space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 flex justify-center">
            <ButtonLink href={intro.cta.href} variant="primary" className="gap-2">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{intro.cta.label}</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 3. Main Two-Column Services + Related Services Sidebar */}
      <section
        aria-label="Photography services overview and related services"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            {/* Left Column: All 5 Photography Service Blocks */}
            <div className="space-y-10">
              {services.map((service) => (
                <article
                  key={service.id}
                  id={service.id}
                  aria-labelledby={`${service.id}-heading`}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
                >
                  <h3
                    id={`${service.id}-heading`}
                    className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]"
                  >
                    {service.heading}
                  </h3>

                  {/* Top Row: Image Left + Intro Right on Tablet/Desktop, Stacked on Mobile */}
                  <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-[260px_minmax(0,1fr)] md:items-start">
                    <div className="overflow-hidden rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        width={service.image.width}
                        height={service.image.height}
                        sizes="(max-width: 767px) 100vw, 260px"
                        className="h-auto w-full object-cover"
                      />
                    </div>

                    <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                      {service.intro}
                    </p>
                  </div>

                  {/* Details Below */}
                  <div className="mt-6 space-y-5 border-t border-[var(--color-border-subtle)] pt-5">
                    <FeatureBulletList
                      heading={service.servicesHeading}
                      items={service.services}
                    />
                    <FeatureBulletList
                      heading={service.whyChooseHeading}
                      items={service.whyChoose}
                    />

                    <p className="rounded-xl bg-[var(--color-brand-green-tint)] px-4 py-3 text-sm leading-relaxed text-[var(--color-text-primary)] sm:text-[15px]">
                      <span className="font-bold">{service.closingHighlight}</span>{" "}
                      {service.closingPrefix}
                      <Link
                        href={service.closingLinkHref}
                        className="font-semibold text-[var(--color-brand-green)] underline decoration-[var(--color-brand-green)]/40 underline-offset-4 transition-colors hover:text-[var(--color-brand-green-hover)]"
                      >
                        {service.closingLinkLabel}
                      </Link>
                      {service.closingSuffix}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Right Column: Related Services Sidebar */}
            <aside
              aria-labelledby="related-services-heading"
              className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24"
            >
              <h2
                id="related-services-heading"
                className="font-heading text-xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-2xl"
              >
                {sidebar.heading}
              </h2>

              <ul className="mt-5 divide-y divide-[var(--color-border-subtle)]">
                {sidebar.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="flex min-h-[42px] items-center gap-2.5 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                      >
                        <ChevronRight
                          className="h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </Link>
                    ) : (
                      <div className="flex min-h-[42px] items-center gap-2.5 py-2 text-sm text-[var(--color-text-secondary)]">
                        <ChevronRight
                          className="h-4 w-4 shrink-0 text-[var(--color-brand-green)]/70"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
                <ButtonLink
                  href={sidebar.allServicesCta.href}
                  variant="outline"
                  className="w-full"
                >
                  {sidebar.allServicesCta.label}
                </ButtonLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. We're Ready Banner + Head Office & Enquiry Form */}
      <section
        aria-labelledby="photography-ready-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="photography-ready-heading"
              className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-4xl"
            >
              {enquiry.bannerHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {enquiry.bannerDescription}
            </p>
            <p className="mt-4 text-base font-bold text-[var(--color-brand-green)] sm:text-lg">
              {enquiry.bannerCtaText}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start">
            {/* Left Column: Head Office & Opening Hours */}
            <div className="space-y-8 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div>
                <h3 className="font-heading text-2xl font-bold text-[var(--color-text-primary)]">
                  {enquiry.headOffice.heading}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                  {enquiry.headOffice.intro}
                </p>

                <ul className="mt-6 space-y-4">
                  <li>
                    <a
                      href={enquiry.headOffice.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-3 text-[15px] font-semibold text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-brand-green)]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{enquiry.headOffice.phoneDisplay}</span>
                    </a>
                  </li>

                  <li>
                    <a
                      href={enquiry.headOffice.emailHref}
                      className="inline-flex min-h-[44px] items-center gap-3 text-[15px] font-semibold text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-brand-green)]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="break-all">{enquiry.headOffice.email}</span>
                    </a>
                  </li>

                  <li className="flex items-start gap-3 pt-1 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green-tint)] text-[var(--color-brand-green)]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="pt-1">{enquiry.headOffice.address}</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[var(--color-border-subtle)] pt-6">
                <h3 className="flex items-center gap-2 font-heading text-xl font-bold text-[var(--color-text-primary)]">
                  <Clock
                    className="h-5 w-5 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <span>{enquiry.headOffice.hoursHeading}</span>
                </h3>
                <dl className="mt-4 divide-y divide-[var(--color-border-subtle)]">
                  {enquiry.headOffice.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm sm:text-[15px]"
                    >
                      <dt className="font-medium text-[var(--color-text-secondary)]">
                        {entry.days}
                      </dt>
                      <dd className="font-semibold text-[var(--color-text-primary)]">
                        {entry.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Column: Get in touch! UI-only Form */}
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h3 className="font-heading text-2xl font-bold text-[var(--color-text-primary)]">
                {enquiry.form.heading}
              </h3>
              <div className="mt-6">
                <PhotographyEnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Let's Talk? Banner */}
      <section
        aria-labelledby="photography-lets-talk-heading"
        className="relative overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-14 sm:py-16"
      >
        <Image
          src={letsTalk.backgroundImage.src}
          alt={letsTalk.backgroundImage.alt}
          fill
          sizes="100vw"
          aria-hidden="true"
          className="pointer-events-none object-cover object-center opacity-20 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/80"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-[var(--color-brand-green)] uppercase">
            {letsTalk.eyebrow}
          </p>
          <h2
            id="photography-lets-talk-heading"
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-4xl"
          >
            {letsTalk.heading}
          </h2>

          <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href={letsTalk.phoneHref} variant="secondary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{letsTalk.phoneDisplay}</span>
            </ButtonLink>

            <ButtonLink href={letsTalk.cta.href} variant="primary">
              <span>{letsTalk.cta.label}</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions */}
      <section
        aria-labelledby="photography-faq-heading"
        className="bg-[var(--color-bg-secondary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2
            id="photography-faq-heading"
            className="text-center font-heading text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
          >
            {faq.heading}
          </h2>

          <div className="mt-8">
            <Accordion items={faq.items} />
          </div>
        </div>
      </section>
    </>
  );
}
