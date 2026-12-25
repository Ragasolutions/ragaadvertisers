import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  digitalMarketingCompanySchema,
  digitalMarketingCompanySeo,
} from "@/content/digital-marketing-company";
import { DigitalMarketingCompanyLayoutSection } from "@/features/digital-marketing-company/DigitalMarketingCompanyLayoutSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: digitalMarketingCompanySeo.title,
  description: digitalMarketingCompanySeo.description,
  canonicalPath: digitalMarketingCompanySeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: digitalMarketingCompanySeo.openGraph.type,
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: digitalMarketingCompanySeo.openGraph.title,
    description: digitalMarketingCompanySeo.openGraph.description,
    url: digitalMarketingCompanySeo.openGraph.url,
    images: [
      {
        url: digitalMarketingCompanySeo.ogImage.url,
        width: digitalMarketingCompanySeo.ogImage.width,
        height: digitalMarketingCompanySeo.ogImage.height,
        alt: digitalMarketingCompanySeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [digitalMarketingCompanySeo.ogImage.url],
  },
};

export default function DigitalMarketingPanchkulaPage() {
  return (
    <main>
      <JsonLd data={digitalMarketingCompanySchema} />
      <DigitalMarketingCompanyLayoutSection />
    </main>
  );
}
