import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { aboutUsSchema, aboutUsSeo } from "@/content/about-us";
import { AboutApproachSection } from "@/features/about-us/AboutApproachSection";
import { AboutExpertiseFocusSection } from "@/features/about-us/AboutExpertiseFocusSection";
import { AboutFaqSection } from "@/features/about-us/AboutFaqSection";
import { AboutHeroSection } from "@/features/about-us/AboutHeroSection";
import { AboutLegacySection } from "@/features/about-us/AboutLegacySection";
import { AboutServicesSection } from "@/features/about-us/AboutServicesSection";
import { AboutStacksSection } from "@/features/about-us/AboutStacksSection";
import { LetsTalkSection } from "@/features/home/LetsTalkSection";
import { PromoVideoSection } from "@/features/home/PromoVideoSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: aboutUsSeo.title,
  description: aboutUsSeo.description,
  canonicalPath: aboutUsSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: "website",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: aboutUsSeo.ogImage.url,
        width: aboutUsSeo.ogImage.width,
        height: aboutUsSeo.ogImage.height,
        alt: aboutUsSeo.ogImage.alt,
      },
    ],
  },
};

export default function AboutUsPage() {
  return (
    <main>
      <JsonLd data={aboutUsSchema} />
      <AboutHeroSection />
      <AboutLegacySection />
      <AboutExpertiseFocusSection />
      <AboutApproachSection />
      <PromoVideoSection />
      <AboutServicesSection />
      <AboutStacksSection />
      <AboutFaqSection />
      <LetsTalkSection />
    </main>
  );
}
