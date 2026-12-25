import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  brandConsultingSchema,
  brandConsultingSeo,
} from "@/content/brand-consulting";
import { BrandConsultingLayoutSection } from "@/features/brand-consulting/BrandConsultingLayoutSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: brandConsultingSeo.title,
  description: brandConsultingSeo.description,
  canonicalPath: brandConsultingSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: brandConsultingSeo.openGraph.type,
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: brandConsultingSeo.openGraph.title,
    description: brandConsultingSeo.openGraph.description,
    url: brandConsultingSeo.openGraph.url,
    images: [
      {
        url: brandConsultingSeo.ogImage.url,
        width: brandConsultingSeo.ogImage.width,
        height: brandConsultingSeo.ogImage.height,
        alt: brandConsultingSeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [brandConsultingSeo.ogImage.url],
  },
};

export default function BrandConsultingPanchkulaPage() {
  return (
    <main>
      <JsonLd data={brandConsultingSchema} />
      <BrandConsultingLayoutSection />
    </main>
  );
}
