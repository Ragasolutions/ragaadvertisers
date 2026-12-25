import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  leadGenerationSchema,
  leadGenerationSeo,
} from "@/content/lead-generation";
import { LeadGenerationLayoutSection } from "@/features/lead-generation/LeadGenerationLayoutSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: leadGenerationSeo.title,
  description: leadGenerationSeo.description,
  canonicalPath: leadGenerationSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: leadGenerationSeo.openGraph.type,
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: leadGenerationSeo.openGraph.title,
    description: leadGenerationSeo.openGraph.description,
    url: leadGenerationSeo.openGraph.url,
    images: [
      {
        url: leadGenerationSeo.ogImage.url,
        width: leadGenerationSeo.ogImage.width,
        height: leadGenerationSeo.ogImage.height,
        alt: leadGenerationSeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [leadGenerationSeo.ogImage.url],
  },
};

export default function LeadGenerationPanchkulaPage() {
  return (
    <main>
      <JsonLd data={leadGenerationSchema} />
      <LeadGenerationLayoutSection />
    </main>
  );
}
