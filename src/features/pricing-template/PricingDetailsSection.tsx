import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/utils";
import type {
  PricingPackageDetailsConfig,
  PricingSectionSurface,
} from "@/types/pricing";

interface PricingDetailsSectionProps {
  idPrefix: string;
  packageDetails: PricingPackageDetailsConfig;
  surface?: PricingSectionSurface;
}

export function PricingDetailsSection({
  idPrefix,
  packageDetails,
  surface = "secondary",
}: PricingDetailsSectionProps) {
  const headingId = `${idPrefix}-included-heading`;
  const isSecondarySurface = surface === "secondary";

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "border-b border-[var(--color-border-subtle)] py-14 sm:py-16",
        isSecondarySurface
          ? "bg-[var(--color-bg-secondary)]"
          : "bg-[var(--color-bg-primary)]"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h2
            id={headingId}
            className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
          >
            {packageDetails.heading}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
            {packageDetails.intro}
          </p>

          <div className="mt-8 space-y-6">
            {packageDetails.tiers.map((tier) => (
              <div
                key={tier.id}
                className={cn(
                  "rounded-2xl border p-6 shadow-xs sm:p-8",
                  isSecondarySurface ? "bg-white" : "bg-[var(--color-bg-secondary)]",
                  tier.highlighted
                    ? "border-[var(--color-brand-green)]/45 border-l-4 border-l-[var(--color-brand-green)]"
                    : "border-[var(--color-border-subtle)]"
                )}
              >
                <h3 className="font-heading text-xl font-bold text-[var(--color-text-primary)] sm:text-2xl">
                  {tier.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--color-text-secondary)]">
                  {tier.description}
                </p>
                <p className="mt-4 text-sm font-bold text-[var(--color-text-primary)] sm:text-base">
                  {tier.includesHeading}
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 text-sm text-[var(--color-text-primary)] sm:grid-cols-2 sm:text-base">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[var(--color-brand-green)]/40 bg-[var(--color-brand-green-tint)] p-6 shadow-xs sm:p-8">
            <h3 className="font-heading text-xl font-bold text-[var(--color-text-primary)] sm:text-2xl">
              {packageDetails.callout.heading}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              {packageDetails.callout.description}
            </p>
            <div className="mt-5">
              <ButtonLink href={packageDetails.callout.ctaHref} className="px-6 py-3">
                <span>{packageDetails.callout.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
