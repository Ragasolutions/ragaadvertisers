import { JsonLd } from "@/components/ui/JsonLd";
import { PricingDetailsSection } from "@/features/pricing-template/PricingDetailsSection";
import { PricingEnquirySection } from "@/features/pricing-template/PricingEnquirySection";
import { PricingFaqSection } from "@/features/pricing-template/PricingFaqSection";
import { PricingHeroIntroSection } from "@/features/pricing-template/PricingHeroIntroSection";
import { PricingSupportingSections } from "@/features/pricing-template/PricingSupportingSections";
import { PricingTablesSection } from "@/features/pricing-template/PricingTablesSection";
import type { PricingPageConfig, PricingSectionSurface } from "@/types/pricing";

interface PricingPageTemplateProps {
  config: PricingPageConfig;
  schema?: Record<string, unknown>;
}

function nextSurface(current: PricingSectionSurface): PricingSectionSurface {
  return current === "primary" ? "secondary" : "primary";
}

export function PricingPageTemplate({
  config,
  schema,
}: PricingPageTemplateProps) {
  // Hero is primary (#FFFFFF), Intro is secondary (#F5F7F4), so post-intro starts on primary.
  let cursor: PricingSectionSurface = "primary";

  const preTableSurface = config.preTableSection ? cursor : undefined;
  if (config.preTableSection) {
    cursor = nextSurface(cursor);
  }

  const tablesSurface = cursor;
  cursor = nextSurface(cursor);

  const detailsSurface = cursor;
  cursor = nextSurface(cursor);

  const supportingStartSurface = cursor;
  if (config.supportingSections.length % 2 === 1) {
    cursor = nextSurface(cursor);
  }

  const enquirySurface = cursor;
  cursor = nextSurface(cursor);

  const letsTalkSurface = cursor;
  cursor = nextSurface(cursor);

  const faqSurface = cursor;

  return (
    <main>
      {schema && <JsonLd data={schema} />}
      <PricingHeroIntroSection
        idPrefix={config.idPrefix}
        hero={config.hero}
        intro={config.intro}
      />
      <PricingTablesSection
        idPrefix={config.idPrefix}
        preTableSection={config.preTableSection}
        preTableSurface={preTableSurface}
        packagesIntro={config.packagesIntro}
        summaryTable={config.summaryTable}
        comparisonTable={config.comparisonTable}
        tablesSurface={tablesSurface}
      />
      <PricingDetailsSection
        idPrefix={config.idPrefix}
        packageDetails={config.packageDetails}
        surface={detailsSurface}
      />
      {config.supportingSections.length > 0 && (
        <PricingSupportingSections
          idPrefix={config.idPrefix}
          sections={config.supportingSections}
          startingSurface={supportingStartSurface}
        />
      )}
      <PricingEnquirySection
        idPrefix={config.idPrefix}
        enquiry={config.enquiry}
        letsTalk={config.letsTalk}
        enquirySurface={enquirySurface}
        letsTalkSurface={letsTalkSurface}
      />
      <PricingFaqSection
        idPrefix={config.idPrefix}
        faq={config.faq}
        surface={faqSurface}
      />
    </main>
  );
}
