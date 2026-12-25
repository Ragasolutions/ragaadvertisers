import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  digitalMarketingCompanyContent,
  type DmPromoCallout,
  type DmServiceBlock,
} from "@/content/digital-marketing-company";
import { DigitalMarketingEnquiryForm } from "@/features/digital-marketing-company/DigitalMarketingEnquiryForm";

function BulletList({
  heading,
  bullets,
}: {
  heading: string;
  bullets: readonly string[];
}) {
  return (
    <div className="space-y-2.5">
      <p className="text-sm font-bold text-[var(--color-text-primary)] sm:text-[15px]">
        {heading}
      </p>
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
        {bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ServiceItemCard({ item }: { item: DmServiceBlock }) {
  return (
    <div className="space-y-3 border-t border-[var(--color-border-subtle)] pt-5">
      <h3 className="font-heading text-lg font-bold text-[var(--color-text-primary)] sm:text-xl">
        {item.heading}
      </h3>
      <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
        {item.intro}
      </p>
      <BulletList heading={item.listHeading} bullets={item.bullets} />
      <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
        {item.closingText}
      </p>
      {item.inlineLink && (
        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
          {item.inlineLink.prefix}
          <Link
            href={item.inlineLink.href}
            className="font-semibold text-[var(--color-brand-green)] underline decoration-[var(--color-brand-green)]/40 underline-offset-4 transition-colors hover:text-[var(--color-brand-green-hover)]"
          >
            {item.inlineLink.label}
          </Link>
          {item.inlineLink.suffix}
        </p>
      )}
    </div>
  );
}

function PromoCalloutBanner({ callout }: { callout: DmPromoCallout }) {
  return (
    <aside
      aria-labelledby={`${callout.id}-heading`}
      className="rounded-2xl border border-[var(--color-brand-green)]/30 bg-[var(--color-brand-green-tint)] px-6 py-7 text-center shadow-[var(--shadow-card)] sm:px-8"
    >
      <h3
        id={`${callout.id}-heading`}
        className="font-heading text-xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-2xl"
      >
        {callout.heading}
      </h3>
      <div className="mt-5 flex justify-center">
        <ButtonLink href={callout.cta.href} variant="primary">
          {callout.cta.label}
        </ButtonLink>
      </div>
    </aside>
  );
}

export function DigitalMarketingCompanyLayoutSection() {
  const {
    hero,
    intro,
    whyMatters,
    trustedPartner,
    servicesSection,
    promoCallouts,
    pricingPlans,
    industries,
    process,
    benefits,
    whyTrust,
    partnerClosing,
    sidebar,
    enquiry,
    letsTalk,
    faq,
  } = digitalMarketingCompanyContent;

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
        aria-labelledby="dm-company-intro-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2
            id="dm-company-intro-heading"
            className="font-heading text-2xl font-bold leading-snug tracking-tight text-[var(--color-text-primary)] sm:text-3xl lg:text-4xl"
          >
            {intro.heading}
          </h2>
          <h3 className="mx-auto mt-3 max-w-3xl font-heading text-lg font-semibold text-[var(--color-brand-green)] sm:text-xl">
            {intro.subheading}
          </h3>

          <div className="mx-auto mt-5 max-w-4xl space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 flex justify-center">
            <ButtonLink href={intro.cta.href} variant="primary">
              {intro.cta.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 3. Main Two-Column Content & Related Services Sidebar */}
      <section
        aria-label="Digital marketing services and pricing overview"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            {/* Left Column: Main Digital Marketing Guide */}
            <div className="space-y-8">
              {/* Why Digital Marketing Matters */}
              <article className="space-y-4 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]">
                  {whyMatters.heading}
                </h2>
                <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {whyMatters.intro}
                </p>
                <BulletList
                  heading={whyMatters.listHeading}
                  bullets={whyMatters.bullets}
                />
                <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {whyMatters.closingNote}
                </p>
              </article>

              {/* Trusted Digital Marketing Partner */}
              <article className="space-y-4 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]">
                  {trustedPartner.heading}
                </h2>
                {trustedPartner.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base"
                  >
                    {p}
                  </p>
                ))}
                <BulletList
                  heading={trustedPartner.listHeading}
                  bullets={trustedPartner.bullets}
                />
                <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {trustedPartner.closingNote}
                </p>
              </article>

              {/* 10 Core Digital Marketing Services */}
              <article className="space-y-5 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]">
                  {servicesSection.heading}
                </h2>
                <div className="space-y-5">
                  {servicesSection.services.map((service) => (
                    <ServiceItemCard key={service.heading} item={service} />
                  ))}
                </div>
              </article>

              {/* Promo Callout #1 */}
              <PromoCalloutBanner callout={promoCallouts.customStrategy} />

              {/* Pricing Plans Table (Preserved Order & Verified Values) */}
              <article className="space-y-5 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]">
                  {pricingPlans.heading}
                </h2>
                <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {pricingPlans.intro}
                </p>

                <div className="overflow-x-auto rounded-xl border border-[var(--color-border-subtle)]">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                    <thead className="bg-[var(--color-brand-green)] text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Package
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Monthly Price
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Best For
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-border-subtle)] bg-white">
                      {pricingPlans.rows.map((row) => (
                        <tr
                          key={row.packageName}
                          className={
                            row.highlighted
                              ? "bg-[var(--color-brand-green-tint)]/60"
                              : "transition-colors hover:bg-[var(--color-bg-secondary)]/70"
                          }
                        >
                          <td className="px-4 py-3.5 font-semibold text-[var(--color-text-primary)]">
                            {row.packageName}
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="inline-block rounded-full border border-[var(--color-brand-green)]/30 bg-[var(--color-brand-green-tint)] px-3 py-1 text-xs font-semibold text-[var(--color-brand-green)] sm:text-sm">
                              {row.monthlyPrice}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-[var(--color-text-secondary)]">
                            {row.bestFor}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <ButtonLink href={pricingPlans.cta.href} variant="outline">
                    {pricingPlans.cta.label}
                  </ButtonLink>
                </div>
              </article>

              {/* Industries We Serve */}
              <article className="space-y-4 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]">
                  {industries.heading}
                </h2>
                <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {industries.intro}
                </p>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {industries.items.map((industry) => (
                    <li
                      key={industry}
                      className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)]"
                    >
                      {industry}
                    </li>
                  ))}
                </ul>
                <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {industries.closingNote}
                </p>
              </article>

              {/* 6-Step Digital Marketing Process */}
              <article className="space-y-5 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]">
                  {process.heading}
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {process.steps.map((step, index) => (
                    <div
                      key={step.heading}
                      className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/70 p-5"
                    >
                      <span className="inline-block rounded-full bg-[var(--color-brand-green-tint)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-brand-green)]">
                        Step {index + 1}
                      </span>
                      <h3 className="mt-2 font-heading text-lg font-bold text-[var(--color-text-primary)]">
                        {step.heading}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              {/* 6 Benefits of Choosing RaGa Advertisers */}
              <article className="space-y-5 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]">
                  {benefits.heading}
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {benefits.items.map((benefit) => (
                    <div
                      key={benefit.heading}
                      className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/50 p-5"
                    >
                      <h3 className="font-heading text-lg font-bold text-[var(--color-text-primary)]">
                        {benefit.heading}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              {/* Promo Callout #2 */}
              <PromoCalloutBanner callout={promoCallouts.leadMachine} />

              {/* Why Businesses in Panchkula Trust RaGa Advertisers */}
              <article className="space-y-4 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]">
                  {whyTrust.heading}
                </h2>
                {whyTrust.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base"
                  >
                    {p}
                  </p>
                ))}
                <BulletList
                  heading={whyTrust.listHeading}
                  bullets={whyTrust.bullets}
                />
                <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {whyTrust.closingNote}
                </p>
              </article>

              {/* Partner Closing */}
              <article className="space-y-4 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-[26px]">
                  {partnerClosing.heading}
                </h2>
                {partnerClosing.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[15px] leading-relaxed text-[var(--color-text-secondary)] sm:text-base"
                  >
                    {p}
                  </p>
                ))}
                <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
                  {partnerClosing.inlineLink.prefix}
                  <Link
                    href={partnerClosing.inlineLink.href}
                    className="font-semibold text-[var(--color-brand-green)] underline decoration-[var(--color-brand-green)]/40 underline-offset-4 transition-colors hover:text-[var(--color-brand-green-hover)]"
                  >
                    {partnerClosing.inlineLink.label}
                  </Link>
                  {partnerClosing.inlineLink.suffix}
                </p>
              </article>

              {/* Promo Callout #3 */}
              <PromoCalloutBanner callout={promoCallouts.digitalGrowth} />
            </div>

            {/* Right Column: Related Services Sidebar */}
            <aside
              aria-labelledby="dm-company-related-services-heading"
              className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24"
            >
              <h2
                id="dm-company-related-services-heading"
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
        aria-labelledby="dm-company-ready-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="dm-company-ready-heading"
              className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-4xl"
            >
              {enquiry.bannerHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {enquiry.bannerDescription}
            </p>
            <div className="mt-5 flex justify-center">
              <ButtonLink href={enquiry.appointmentCta.href} variant="primary">
                {enquiry.appointmentCta.label}
              </ButtonLink>
            </div>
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
                <DigitalMarketingEnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Let's Talk? Banner */}
      <section
        aria-labelledby="dm-company-lets-talk-heading"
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
            id="dm-company-lets-talk-heading"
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
        aria-labelledby="dm-company-faq-heading"
        className="bg-[var(--color-bg-secondary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2
            id="dm-company-faq-heading"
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
