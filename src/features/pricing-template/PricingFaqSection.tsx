import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingAccordion } from "@/features/pricing-template/PricingAccordion";
import { cn } from "@/lib/utils";
import type { PricingFaqConfig, PricingSectionSurface } from "@/types/pricing";

interface PricingFaqSectionProps {
  idPrefix: string;
  faq: PricingFaqConfig;
  surface?: PricingSectionSurface;
}

export function PricingFaqSection({
  idPrefix,
  faq,
  surface = "secondary",
}: PricingFaqSectionProps) {
  const headingId = `${idPrefix}-faq-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "py-16 sm:py-20",
        surface === "primary"
          ? "bg-[var(--color-bg-primary)]"
          : "bg-[var(--color-bg-secondary)]"
      )}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id={headingId} title={faq.heading} showDivider={false} />

        <div className="mt-10">
          <PricingAccordion idPrefix={idPrefix} items={faq.items} />
        </div>
      </div>
    </section>
  );
}
