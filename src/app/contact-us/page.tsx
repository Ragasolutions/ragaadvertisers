import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { contactUsSchema, contactUsSeo } from "@/content/contact-us";
import { ContactUsLayoutSection } from "@/features/contact-us/ContactUsLayoutSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: contactUsSeo.title,
  description: contactUsSeo.description,
  canonicalPath: contactUsSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: contactUsSeo.openGraph.type,
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: contactUsSeo.openGraph.title,
    description: contactUsSeo.openGraph.description,
    url: contactUsSeo.openGraph.url,
    images: [
      {
        url: contactUsSeo.ogImage.url,
        width: contactUsSeo.ogImage.width,
        height: contactUsSeo.ogImage.height,
        alt: contactUsSeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [contactUsSeo.ogImage.url],
  },
};

export default function ContactUsPage() {
  return (
    <main>
      <JsonLd data={contactUsSchema} />
      <ContactUsLayoutSection />
    </main>
  );
}
