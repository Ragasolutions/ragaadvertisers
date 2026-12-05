import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { academyContent } from "@/content/academy";

export function AcademyTrainingCareerSection() {
  const { audiences, practicalTraining, careerOpportunities } = academyContent;

  return (
    <>
      <section
        aria-labelledby="academy-audiences-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              id="academy-audiences-heading"
              title={audiences.heading}
            />
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {audiences.intro}
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.items.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-2.5 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--color-brand-green)]"
              >
                <div className="flex items-center gap-2.5">
                  <Users
                    className="h-5 w-5 shrink-0 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-base font-bold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="academy-practical-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                id="academy-practical-heading"
                title={practicalTraining.heading}
                align="left"
              />
              <p className="mt-5 text-base font-semibold leading-relaxed text-[var(--color-text-primary)] sm:text-lg">
                {practicalTraining.lead}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
                {practicalTraining.body}
              </p>

              <ul className="mt-6 space-y-3">
                {practicalTraining.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-green)]"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-[var(--color-text-primary)] sm:text-base">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] p-6 shadow-xs sm:p-8 lg:col-span-5">
              <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
                Connected Agency Context
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {practicalTraining.scopeNote}
              </p>

              <div className="mt-6 flex flex-col gap-3">
                {practicalTraining.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-[var(--color-border-subtle)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      className="h-4 w-4 text-[var(--color-brand-green)]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="academy-careers-heading"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              id="academy-careers-heading"
              title={careerOpportunities.heading}
            />
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {careerOpportunities.intro}
            </p>
          </div>

          <div className="mt-10 rounded-[21px] bg-[var(--color-brand-green)] p-7 text-center text-white shadow-sm sm:p-9">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              {careerOpportunities.supportCardTitle}
            </h3>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-white/95 sm:text-base">
              {careerOpportunities.supportCardBody}
            </p>
          </div>

          <p className="mt-10 text-center text-sm font-semibold tracking-wide text-[var(--color-text-primary)] uppercase">
            {careerOpportunities.pathsLabel}
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {careerOpportunities.paths.map((item) => (
              <li
                key={item.role}
                className="flex flex-col gap-2 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <Compass
                    className="h-5 w-5 shrink-0 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-base font-bold text-[var(--color-text-primary)]">
                    {item.role}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>

          <p className="mx-auto mt-8 max-w-4xl rounded-xl border border-[var(--color-border-subtle)] bg-white px-5 py-4 text-center text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
            {careerOpportunities.disclaimer}
          </p>
        </div>
      </section>
    </>
  );
}
