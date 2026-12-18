import type { Metadata } from "next";
import {
  websiteDevelopmentContent,
  websiteDevelopmentSchema,
  websiteDevelopmentSeo,
} from "@/content/website-development-packages";
import { PricingPageTemplate } from "@/features/pricing-template/PricingPageTemplate";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: websiteDevelopmentSeo.title,
  description: websiteDevelopmentSeo.description,
  canonicalPath: websiteDevelopmentSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: "website",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: websiteDevelopmentSeo.ogImage.url,
        width: websiteDevelopmentSeo.ogImage.width,
        height: websiteDevelopmentSeo.ogImage.height,
        alt: websiteDevelopmentSeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [websiteDevelopmentSeo.ogImage.url],
  },
};

export default function WebsiteDevelopmentPackagesPage() {
  return (
    <PricingPageTemplate
      config={websiteDevelopmentContent}
      schema={websiteDevelopmentSchema}
    />
  );
}
