import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  PricingPlatformPanel,
  PricingSectionSurface,
} from "@/types/pricing";

interface PpcPlatformShowcaseProps {
  ariaLabel: string;
  panels: readonly PricingPlatformPanel[];
  surface?: PricingSectionSurface;
}

export function PpcPlatformShowcase({
  ariaLabel,
  panels,
  surface = "primary",
}: PpcPlatformShowcaseProps) {
  const isSecondarySurface = surface === "secondary";

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "border-b border-[var(--color-border-subtle)] py-14 sm:py-16",
        isSecondarySurface
          ? "bg-[var(--color-bg-secondary)]"
          : "bg-[var(--color-bg-primary)]"
      )}
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        {panels.map((panel) => {
          const panelHeadingId = `${panel.id}-heading`;

          return (
            <div
              key={panel.id}
              aria-labelledby={panelHeadingId}
              className={cn(
                "max-w-4xl rounded-2xl border border-[var(--color-border-subtle)] p-6 sm:p-8",
                isSecondarySurface ? "bg-white" : "bg-[var(--color-bg-secondary)]"
              )}
            >
              <h2
                id={panelHeadingId}
                className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
              >
                {panel.heading}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
                {panel.intro}
              </p>

              {panel.bulletsIntro && (
                <p className="mt-3 text-base font-semibold text-[var(--color-text-primary)]">
                  {panel.bulletsIntro}
                </p>
              )}

              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[var(--color-text-primary)] sm:grid-cols-2 sm:text-base">
                {panel.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {panel.link && (
                <p className="mt-5">
                  <Link
                    href={panel.link.href}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[var(--color-brand-green)] underline underline-offset-4 hover:text-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                  >
                    <span>{panel.link.label}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
