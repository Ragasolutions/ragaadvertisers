import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { contactUsContent } from "@/content/contact-us";
import { ContactEnquiryForm } from "@/features/contact-us/ContactEnquiryForm";

export function ContactUsLayoutSection() {
  const { hero, intro, headOffice, form, map, locations } = contactUsContent;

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

      {/* 2. Intro Heading */}
      <section
        aria-labelledby="contact-intro-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-12 sm:py-14"
      >
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2
            id="contact-intro-heading"
            className="font-heading text-2xl font-bold leading-snug tracking-tight text-[var(--color-brand-green)] sm:text-3xl lg:text-4xl"
          >
            {intro.heading}
          </h2>
        </div>
      </section>

      {/* 3. Main Two-Column Section: Head Office & Opening Hours + Get In Touch Form */}
      <section
        aria-label="Head Office and Enquiry Form"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start">
            {/* Left Column: Head Office & Opening Hours */}
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                {headOffice.heading}
              </h2>

              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-[var(--color-text-secondary)]">
                {headOffice.intro}
              </p>

              <ul className="mt-7 space-y-5">
                <li>
                  <a
                    href={headOffice.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-3.5 text-base font-semibold text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>{headOffice.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={headOffice.emailHref}
                    className="inline-flex min-h-[44px] items-center gap-3.5 break-all text-base font-semibold text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>{headOffice.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-3.5 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>{headOffice.address}</span>
                </li>
              </ul>

              <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-6">
                <h3 className="font-heading text-xl font-bold text-[var(--color-text-primary)]">
                  {headOffice.hoursHeading}
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm text-[var(--color-text-secondary)] sm:text-base">
                  {headOffice.hours.map((item) => (
                    <div
                      key={item.days}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-2.5"
                    >
                      <dt className="font-semibold text-[var(--color-text-primary)]">
                        {item.days}
                      </dt>
                      <dd>{item.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Column: Get In Touch Form (UI Only) */}
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="mb-6 font-heading text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                {form.heading}
              </h2>
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Map Embed Section */}
      <section
        aria-label="Office location map"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-card)]">
            <iframe
              src={map.embedUrl}
              title={map.title}
              aria-label={map.title}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[360px] w-full border-0 sm:h-[402px]"
            />
          </div>
        </div>
      </section>

      {/* 5. Locations Grid Section */}
      <section
        aria-labelledby="contact-locations-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-12 sm:py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            id="contact-locations-heading"
            className="font-heading text-xl font-bold uppercase tracking-wide text-[var(--color-text-primary)] sm:text-2xl"
          >
            {locations.heading}
          </h2>

          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {locations.items.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] px-4 py-3 text-sm font-semibold text-[var(--color-text-primary)] sm:text-base"
              >
                <MapPin
                  className="h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
