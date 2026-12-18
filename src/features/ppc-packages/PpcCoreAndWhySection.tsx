import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ppcContent } from "@/content/ppc-packages";

export function PpcCoreAndWhySection() {
  const { coreServices, whyChoose, benefits, industries } = ppcContent;

  return (
    <>
      {/* Section 8: Core PPC Services Included */}
      <section
        aria-labelledby="ppc-core-services-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2
              id="ppc-core-services-heading"
              className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
            >
              {coreServices.heading}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {coreServices.intro}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {coreServices.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] p-6"
                >
                  <h3 className="font-heading text-xl font-bold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                    {item.description}
                  </p>
                  {item.bullets && (
                    <ul className="mt-3 space-y-1.5 text-sm text-[var(--color-text-primary)] sm:text-base">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.link && (
                    <p className="mt-3 text-sm">
                      <Link
                        href={item.link.href}
                        className="font-semibold text-[var(--color-brand-green)] underline underline-offset-4 hover:text-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                      >
                        {item.link.label}
                      </Link>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Why Choose Raga Advertisers */}
      <section
        aria-labelledby="ppc-why-choose-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2
              id="ppc-why-choose-heading"
              className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
            >
              {whyChoose.heading}
            </h2>

            <div className="mt-4 space-y-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {whyChoose.leadLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <p className="mt-5 text-base font-semibold text-[var(--color-text-primary)]">
              {whyChoose.listIntro}
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {whyChoose.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--color-border-subtle)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-text-primary)] sm:text-base"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 10: Benefits of Our PPC Advertising Packages */}
      <section
        aria-labelledby="ppc-benefits-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl">
            <h2
              id="ppc-benefits-heading"
              className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
            >
              {benefits.heading}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)]"
                >
                  <h3 className="font-heading text-lg font-bold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Industries We Serve */}
      <section
        aria-labelledby="ppc-industries-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2
              id="ppc-industries-heading"
              className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
            >
              {industries.heading}
            </h2>

            <p className="mt-3 text-base text-[var(--color-text-secondary)]">
              {industries.intro}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {industries.items.map((industry) => (
                <li
                  key={industry}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--color-border-subtle)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-text-primary)] sm:text-base"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <span>{industry}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
