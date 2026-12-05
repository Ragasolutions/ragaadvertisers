import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { servicesSchema, servicesSeo } from "@/content/services";
import { LetsTalkSection } from "@/features/home/LetsTalkSection";
import { ServicesDirectorySection } from "@/features/services/ServicesDirectorySection";
import { ServicesFaqSection } from "@/features/services/ServicesFaqSection";
import { ServicesHeroIntroSection } from "@/features/services/ServicesHeroIntroSection";
import { ServicesTestimonialsSection } from "@/features/services/ServicesTestimonialsSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: servicesSeo.title,
  description: servicesSeo.description,
  canonicalPath: servicesSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: "website",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: servicesSeo.ogImage.url,
        width: servicesSeo.ogImage.width,
        height: servicesSeo.ogImage.height,
        alt: servicesSeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [servicesSeo.ogImage.url],
  },
};

export default function ServicePage() {
  return (
    <main>
      <JsonLd data={servicesSchema} />
      <ServicesHeroIntroSection />
      <ServicesDirectorySection />
      <ServicesTestimonialsSection />
      <ServicesFaqSection />
      <LetsTalkSection />
    </main>
  );
}
