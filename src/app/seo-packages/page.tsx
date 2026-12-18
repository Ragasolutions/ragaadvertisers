import type { Metadata } from "next";
import {
  seoPackagesContent,
  seoPackagesSchema,
  seoPackagesSeo,
} from "@/content/seo-packages";
import { PricingPageTemplate } from "@/features/pricing-template/PricingPageTemplate";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: seoPackagesSeo.title,
  description: seoPackagesSeo.description,
  canonicalPath: seoPackagesSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: "website",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: seoPackagesSeo.ogImage.url,
        width: seoPackagesSeo.ogImage.width,
        height: seoPackagesSeo.ogImage.height,
        alt: seoPackagesSeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [seoPackagesSeo.ogImage.url],
  },
};

export default function SeoPackagesPage() {
  return (
    <PricingPageTemplate
      config={seoPackagesContent}
      schema={seoPackagesSchema}
    />
  );
}
