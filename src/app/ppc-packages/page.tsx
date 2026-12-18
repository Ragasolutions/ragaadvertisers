import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { ppcSchema, ppcSeo } from "@/content/ppc-packages";
import { PpcAdvertisingServicesSection } from "@/features/ppc-packages/PpcAdvertisingServicesSection";
import { PpcCoreAndWhySection } from "@/features/ppc-packages/PpcCoreAndWhySection";
import { PpcEnquiryAndTalkSection } from "@/features/ppc-packages/PpcEnquiryAndTalkSection";
import { PpcFaqSection } from "@/features/ppc-packages/PpcFaqSection";
import { PpcHeroIntroSection } from "@/features/ppc-packages/PpcHeroIntroSection";
import { PpcPackageDetailsSection } from "@/features/ppc-packages/PpcPackageDetailsSection";
import { PpcPackagesPricingSection } from "@/features/ppc-packages/PpcPackagesPricingSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: ppcSeo.title,
  description: ppcSeo.description,
  canonicalPath: ppcSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: "website",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: ppcSeo.ogImage.url,
        width: ppcSeo.ogImage.width,
        height: ppcSeo.ogImage.height,
        alt: ppcSeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [ppcSeo.ogImage.url],
  },
};

export default function PpcPackagesPage() {
  return (
    <main>
      <JsonLd data={ppcSchema} />
      <PpcHeroIntroSection />
      <PpcPackagesPricingSection />
      <PpcPackageDetailsSection />
      <PpcCoreAndWhySection />
      <PpcAdvertisingServicesSection />
      <PpcEnquiryAndTalkSection />
      <PpcFaqSection />
    </main>
  );
}
