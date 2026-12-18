import type { Metadata } from "next";
import {
  digitalMarketingContent,
  digitalMarketingSchema,
  digitalMarketingSeo,
} from "@/content/digital-marketing-packages";
import { PricingPageTemplate } from "@/features/pricing-template/PricingPageTemplate";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: digitalMarketingSeo.title,
  description: digitalMarketingSeo.description,
  canonicalPath: digitalMarketingSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: "website",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: digitalMarketingSeo.title,
    description: digitalMarketingSeo.openGraphDescription,
    images: [
      {
        url: digitalMarketingSeo.ogImage.url,
        width: digitalMarketingSeo.ogImage.width,
        height: digitalMarketingSeo.ogImage.height,
        alt: digitalMarketingSeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [digitalMarketingSeo.ogImage.url],
  },
};

export default function DigitalMarketingPackagesPage() {
  return (
    <PricingPageTemplate
      config={digitalMarketingContent}
      schema={digitalMarketingSchema}
    />
  );
}
