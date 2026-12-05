import { CheckCircle2, Phone, Send } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { aboutUsContent } from "@/content/about-us";

export function AboutExpertiseFocusSection() {
  const { expertise, focus } = aboutUsContent;

  return (
    <>
      <section
        aria-labelledby="about-expertise-heading"
        className="bg-[var(--color-bg-primary)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2
              id="about-expertise-heading"
              className="text-2xl font-bold leading-snug tracking-tight text-[var(--color-brand-green)] sm:text-3xl lg:text-4xl"
            >
              {expertise.heading}
            </h2>
            <p className="mt-4 text-base font-semibold leading-relaxed text-[var(--color-text-primary)] sm:text-lg">
              {expertise.intro}
            </p>
          </div>

          <div className="mt-10">
            <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
              {expertise.listHeading}
            </h3>

            <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {expertise.items.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col gap-2 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--color-brand-green)]"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-[var(--color-brand-green)]"
                      aria-hidden="true"
                    />
                    <span className="font-heading text-base font-bold text-[var(--color-text-primary)]">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href={expertise.phoneCta.href} className="w-full px-8 sm:w-auto">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{expertise.phoneCta.label}</span>
            </ButtonLink>
            <ButtonLink
              href={expertise.enquiryCta.href}
              variant="dark"
              className="w-full px-8 sm:w-auto"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{expertise.enquiryCta.label}</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-focus-heading"
        className="border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2
              id="about-focus-heading"
              className="text-2xl font-bold leading-snug tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
            >
              {focus.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {focus.intro}
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {focus.items.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-2 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <span className="font-heading text-base font-bold text-[var(--color-text-primary)]">
                    {item.title}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-base font-bold text-[var(--color-text-primary)] sm:text-lg">
            {focus.closingLine}
          </p>
        </div>
      </section>
    </>
  );
}
