import type { Metadata } from "next";
import { CoreServicesSection } from "@/features/home/CoreServicesSection";
import { CredentialsSection } from "@/features/home/CredentialsSection";
import { DigitalStacksSection } from "@/features/home/DigitalStacksSection";
import { FaqSection } from "@/features/home/FaqSection";
import { GlobalClientsSection } from "@/features/home/GlobalClientsSection";
import { HeroSection } from "@/features/home/HeroSection";
import { LatestNewsSection } from "@/features/home/LatestNewsSection";
import { LetsTalkSection } from "@/features/home/LetsTalkSection";
import { OfficesSection } from "@/features/home/OfficesSection";
import { PromoVideoSection } from "@/features/home/PromoVideoSection";
import { SpecializedServicesSection } from "@/features/home/SpecializedServicesSection";
import { StatsSection } from "@/features/home/StatsSection";
import { TechStacksSection } from "@/features/home/TechStacksSection";
import { TestimonialsSection } from "@/features/home/TestimonialsSection";
import { WhoWeAreSection } from "@/features/home/WhoWeAreSection";

export const metadata: Metadata = {
  title: {
    absolute: "Creative Digital Agency In India | IT | SEO | PPC | SMO |CONTENT",
  },
  description:
    "Raga Advertisers: Best website design & digital marketing company in India. A creative digital agency Providing creative web solutions contact now!",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <WhoWeAreSection />
      <CredentialsSection />
      <CoreServicesSection />
      <SpecializedServicesSection />
      <PromoVideoSection />
      <TechStacksSection />
      <DigitalStacksSection />
      <GlobalClientsSection />
      <TestimonialsSection />
      <LatestNewsSection />
      <FaqSection />
      <LetsTalkSection />
      <OfficesSection />
    </main>
  );
}
