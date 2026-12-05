import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { academySchema, academySeo } from "@/content/academy";
import { AcademyCoursesSection } from "@/features/academy/AcademyCoursesSection";
import { AcademyFaqEnrolSection } from "@/features/academy/AcademyFaqEnrolSection";
import { AcademyHeroBannerSection } from "@/features/academy/AcademyHeroBannerSection";
import { AcademyTrainingCareerSection } from "@/features/academy/AcademyTrainingCareerSection";
import { AcademyWhyChooseSection } from "@/features/academy/AcademyWhyChooseSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: academySeo.title,
  description: academySeo.description,
  canonicalPath: academySeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: "website",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: academySeo.ogImage.url,
        width: academySeo.ogImage.width,
        height: academySeo.ogImage.height,
        alt: academySeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [academySeo.ogImage.url],
  },
};

export default function AcademyPage() {
  return (
    <main>
      <JsonLd data={academySchema} />
      <AcademyHeroBannerSection />
      <AcademyWhyChooseSection />
      <AcademyCoursesSection />
      <AcademyTrainingCareerSection />
      <AcademyFaqEnrolSection />
    </main>
  );
}
