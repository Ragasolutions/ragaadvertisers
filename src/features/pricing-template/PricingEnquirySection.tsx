import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/utils";
import type {
  PricingEnquiryConfig,
  PricingLetsTalkConfig,
  PricingSectionSurface,
} from "@/types/pricing";

interface PricingEnquirySectionProps {
  idPrefix: string;
  enquiry: PricingEnquiryConfig;
  letsTalk: PricingLetsTalkConfig;
  enquirySurface?: PricingSectionSurface;
  letsTalkSurface?: PricingSectionSurface;
}

export function PricingEnquirySection({
  idPrefix,
  enquiry,
  letsTalk,
  enquirySurface = "secondary",
  letsTalkSurface = "primary",
}: PricingEnquirySectionProps) {
  const readyHeadingId = `${idPrefix}-ready-heading`;
  const letsTalkHeadingId = `${idPrefix}-lets-talk-heading`;

  return (
    <>
      <section
        aria-labelledby={readyHeadingId}
        className={cn(
          "border-b border-[var(--color-border-subtle)] py-14 sm:py-16",
          enquirySurface === "secondary"
            ? "bg-[var(--color-bg-secondary)]"
            : "bg-[var(--color-bg-primary)]"
        )}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2
              id={readyHeadingId}
              className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-brand-green)] sm:text-4xl lg:text-5xl"
            >
              {enquiry.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
              {enquiry.description}
            </p>
            <p className="mt-3 text-base font-bold text-[var(--color-text-primary)] sm:text-lg">
              {enquiry.subCallout}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start">
            <div>
              <h3 className="font-heading text-2xl font-bold text-[var(--color-text-primary)]">
                {enquiry.headOfficeHeading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                {enquiry.headOfficeIntro}
              </p>

              <ul className="mt-6 space-y-4">
                <li>
                  <a
                    href={enquiry.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-3.5 text-base font-semibold text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>{enquiry.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={enquiry.emailHref}
                    className="inline-flex min-h-[44px] items-center gap-3.5 text-base font-semibold text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>{enquiry.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-3.5 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-green)] text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>{enquiry.address}</span>
                </li>
              </ul>

              <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-6">
                <h3 className="font-heading text-xl font-bold text-[var(--color-text-primary)]">
                  {enquiry.hoursHeading}
                </h3>
                <dl className="mt-3 space-y-2 text-sm text-[var(--color-text-secondary)] sm:text-base">
                  {enquiry.hours.map((item) => (
                    <div
                      key={item.days}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-2"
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

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h3 className="font-heading text-2xl font-bold text-[var(--color-text-primary)]">
                {enquiry.ctaPanel.heading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                {enquiry.ctaPanel.description}
              </p>

              <div className="mt-6 flex flex-col gap-3.5">
                <ButtonLink
                  href={enquiry.ctaPanel.primaryCtaHref}
                  className="w-full py-3.5 text-base font-bold"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{enquiry.ctaPanel.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                <a
                  href={enquiry.ctaPanel.secondaryHref}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] px-6 py-3 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                >
                  <Phone
                    className="h-4 w-4 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <span>{enquiry.ctaPanel.secondaryLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby={letsTalkHeadingId}
        className={cn(
          "relative overflow-hidden border-b border-[var(--color-border-subtle)] py-24 sm:py-28",
          letsTalkSurface === "secondary"
            ? "bg-[var(--color-bg-secondary)]"
            : "bg-[var(--color-bg-primary)]"
        )}
      >
        <Image
          src={letsTalk.backgroundImage.src}
          alt={letsTalk.backgroundImage.alt}
          fill
          sizes="100vw"
          aria-hidden="true"
          className="pointer-events-none object-cover object-center opacity-35 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/60"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-script text-xl text-[var(--color-brand-green)] sm:text-2xl">
            {letsTalk.eyebrow}
          </p>

          <h2
            id={letsTalkHeadingId}
            className="mt-2 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="text-transparent [-webkit-text-stroke:1.5px_#171717] sm:[-webkit-text-stroke:2px_#171717]">
              {letsTalk.headingLine1}{" "}
            </span>
            <span className="text-[var(--color-brand-green)]">
              {letsTalk.headingLine2}
            </span>
          </h2>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={letsTalk.phoneHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--color-brand-green)] px-8 py-4 text-base font-bold text-white shadow-sm transition-colors hover:bg-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)] sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{letsTalk.phoneLabel}</span>
            </a>

            <Link
              href={letsTalk.enquiryHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-white px-8 py-4 text-base font-bold text-[var(--color-text-primary)] shadow-xs transition-colors hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)] sm:w-auto"
            >
              <Send
                className="h-4 w-4 text-[var(--color-brand-green)]"
                aria-hidden="true"
              />
              <span>{letsTalk.enquiryLabel}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
