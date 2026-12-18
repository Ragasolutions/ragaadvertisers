import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PpcPlatformShowcase } from "@/features/pricing-template/PpcPlatformShowcase";
import { cn } from "@/lib/utils";
import type {
  PricingSectionSurface,
  PricingSupportingSectionConfig,
} from "@/types/pricing";

interface PricingSupportingSectionsProps {
  idPrefix: string;
  sections: readonly PricingSupportingSectionConfig[];
  startingSurface?: PricingSectionSurface;
}

function getAlternatingSurface(
  startingSurface: PricingSectionSurface,
  offset: number
): PricingSectionSurface {
  const isOffsetOdd = offset % 2 === 1;
  if (startingSurface === "primary") {
    return isOffsetOdd ? "secondary" : "primary";
  }
  return isOffsetOdd ? "primary" : "secondary";
}

export function PricingSupportingSections({
  idPrefix,
  sections,
  startingSurface = "primary",
}: PricingSupportingSectionsProps) {
  return (
    <>
      {sections.map((section, index) => {
        const surface = getAlternatingSurface(startingSurface, index);
        const isSecondarySurface = surface === "secondary";
        const sectionBgClass = isSecondarySurface
          ? "bg-[var(--color-bg-secondary)]"
          : "bg-[var(--color-bg-primary)]";

        if (section.kind === "platform-showcase") {
          return (
            <PpcPlatformShowcase
              key={section.id}
              ariaLabel={section.ariaLabel}
              panels={section.panels}
              surface={surface}
            />
          );
        }

        const headingId = `${idPrefix}-${section.id}-heading`;

        if (section.kind === "feature-grid") {
          const gridColumns = section.columns ?? 2;
          return (
            <section
              key={section.id}
              aria-labelledby={headingId}
              className={cn(
                "border-b border-[var(--color-border-subtle)] py-14 sm:py-16",
                sectionBgClass
              )}
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className={gridColumns === 3 ? "max-w-5xl" : "max-w-4xl"}>
                  <h2
                    id={headingId}
                    className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
                  >
                    {section.heading}
                  </h2>

                  {section.intro && (
                    <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
                      {section.intro}
                    </p>
                  )}

                  <div
                    className={cn(
                      "mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2",
                      gridColumns === 3 && "lg:grid-cols-3"
                    )}
                  >
                    {section.items.map((item) => (
                      <div
                        key={item.title}
                        className={cn(
                          "rounded-2xl border border-[var(--color-border-subtle)] p-6",
                          isSecondarySurface
                            ? "bg-white shadow-[var(--shadow-card)]"
                            : gridColumns === 3
                              ? "bg-white shadow-[var(--shadow-card)]"
                              : "bg-[var(--color-bg-secondary)]"
                        )}
                      >
                        <h3
                          className={cn(
                            "font-heading font-bold text-[var(--color-text-primary)]",
                            gridColumns === 3 ? "text-lg" : "text-xl"
                          )}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                          {item.description}
                        </p>
                        {item.bullets && item.bullets.length > 0 && (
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
          );
        }

        if (section.kind === "checklist") {
          return (
            <section
              key={section.id}
              aria-labelledby={headingId}
              className={cn(
                "border-b border-[var(--color-border-subtle)] py-14 sm:py-16",
                sectionBgClass
              )}
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl">
                  <h2
                    id={headingId}
                    className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
                  >
                    {section.heading}
                  </h2>

                  {section.leadLines && section.leadLines.length > 0 && (
                    <div className="mt-4 space-y-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
                      {section.leadLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  )}

                  {section.listIntro && (
                    <p className="mt-5 text-base font-semibold text-[var(--color-text-primary)]">
                      {section.listIntro}
                    </p>
                  )}

                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className={cn(
                          "flex items-center gap-2.5 rounded-xl border border-[var(--color-border-subtle)] px-4 py-3 text-sm font-medium text-[var(--color-text-primary)] sm:text-base",
                          isSecondarySurface
                            ? "bg-white"
                            : "bg-[var(--color-bg-secondary)]"
                        )}
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {section.closingNote && (
                    <p className="mt-5 text-base leading-relaxed text-[var(--color-text-secondary)]">
                      {section.closingNote}
                    </p>
                  )}

                  {section.relatedLinks && section.relatedLinks.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-3">
                      {section.relatedLinks.map((link) => (
                        <li key={`${link.href}-${link.label}`}>
                          <Link
                            href={link.href}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--color-brand-green)]/35 bg-[var(--color-brand-green-tint)]/65 px-4 py-1.5 text-sm font-semibold text-[#3D8201] transition-colors hover:border-[var(--color-brand-green)] hover:bg-[var(--color-brand-green)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                          >
                            <span>{link.label}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>
          );
        }

        return (
          <section
            key={section.id}
            aria-labelledby={headingId}
            className={cn(
              "border-b border-[var(--color-border-subtle)] py-14 sm:py-16",
              sectionBgClass
            )}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div
                className={cn(
                  "max-w-4xl rounded-2xl border border-[var(--color-border-subtle)] p-6 shadow-[var(--shadow-card)] sm:p-8",
                  isSecondarySurface
                    ? "bg-white"
                    : "bg-[var(--color-bg-secondary)]"
                )}
              >
                <h2
                  id={headingId}
                  className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
                >
                  {section.heading}
                </h2>

                <div className="mt-4 space-y-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.listIntro && (
                  <p className="mt-5 text-base font-semibold text-[var(--color-text-primary)]">
                    {section.listIntro}
                  </p>
                )}

                <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[var(--color-text-primary)] sm:grid-cols-2 sm:text-base">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {section.cta && (
                  <div className="mt-6">
                    <ButtonLink href={section.cta.href} className="px-6 py-3">
                      <span>{section.cta.label}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
