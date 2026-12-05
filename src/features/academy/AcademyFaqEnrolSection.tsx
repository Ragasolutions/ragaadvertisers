import { ArrowRight, Send } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { academyContent } from "@/content/academy";

export function AcademyFaqEnrolSection() {
  const { faq, enrol } = academyContent;

  return (
    <>
      <section
        aria-labelledby="academy-faq-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="academy-faq-heading"
            title={faq.heading}
            showDivider={false}
          />

          <div className="mt-10">
            <Accordion items={faq.items} />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="academy-enrol-heading"
        className="bg-[var(--color-bg-secondary)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            id="academy-enrol-heading"
            eyebrow={enrol.eyebrow}
            title={enrol.heading}
          />

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            {enrol.description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink
              href={enrol.primaryCtaHref}
              className="w-full px-8 py-4 text-base font-bold sm:w-auto"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{enrol.primaryCtaLabel}</span>
            </ButtonLink>

            <ButtonLink
              href={enrol.secondaryCtaHref}
              variant="secondary"
              className="w-full px-8 py-4 text-base font-bold sm:w-auto"
            >
              <span>{enrol.secondaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4 text-[var(--color-brand-green)]" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
