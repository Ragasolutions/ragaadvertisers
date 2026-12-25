import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { photographySchema, photographySeo } from "@/content/photography";
import { PhotographyLayoutSection } from "@/features/photography/PhotographyLayoutSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: photographySeo.title,
  description: photographySeo.description,
  canonicalPath: photographySeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: photographySeo.openGraph.type,
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: photographySeo.openGraph.title,
    description: photographySeo.openGraph.description,
    url: photographySeo.openGraph.url,
    images: [
      {
        url: photographySeo.ogImage.url,
        width: photographySeo.ogImage.width,
        height: photographySeo.ogImage.height,
        alt: photographySeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [photographySeo.ogImage.url],
  },
};

export default function PhotographyServicePanchkulaPage() {
  return (
    <main>
      <JsonLd data={photographySchema} />
      <PhotographyLayoutSection />
    </main>
  );
}
