import { CONTACT_CONFIG, LAYOUT_FLAGS, SITE_NAME, SITE_URL } from "@/lib/constants";
import type {
  FooterLinkItem,
  ImageAsset,
  NavItem,
  SocialLinkItem,
} from "@/types/content";

export interface SiteConfig {
  brand: {
    name: string;
    logo: ImageAsset;
    footerBlurb: string;
    copyright: string;
  };
  contact: {
    primaryPhone: string;
    primaryPhoneHref: string;
    floatingWidgetPhone: string;
    floatingWidgetPhoneHref: string;
    whatsappUrl: string;
    email: string;
    emailHref: string;
    address: string;
  };
  navigation: readonly NavItem[];
  footer: {
    services: readonly FooterLinkItem[];
    quickLinks: readonly FooterLinkItem[];
    socials: readonly SocialLinkItem[];
    badges: readonly ImageAsset[];
  };
  layoutFlags: typeof LAYOUT_FLAGS;
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Raga Advertisers",
    logo: {
      src: "/images/brand/raga-logo.png",
      alt: "Raga Advertisers",
      width: 1011,
      height: 354,
    },
    footerBlurb:
      "It is important to be able to identify, map and achieve success in the business world. We, at RaGa, are committed to explore different spectrums and experiment, in order to find the best paths to success for every new chapter.",
    copyright: "© 2026 All Rights Reserved by RaGa Advertisers",
  },
  contact: {
    primaryPhone: CONTACT_CONFIG.primaryPhone,
    primaryPhoneHref: `tel:${CONTACT_CONFIG.primaryPhone}`,
    floatingWidgetPhone: CONTACT_CONFIG.floatingWidgetPhone,
    floatingWidgetPhoneHref: `tel:${CONTACT_CONFIG.floatingWidgetPhone}`,
    whatsappUrl: `https://web.whatsapp.com/send?phone=${CONTACT_CONFIG.whatsappNumber}&text=`,
    email: CONTACT_CONFIG.email,
    emailHref: `mailto:${CONTACT_CONFIG.email}`,
    address: "RaGa Advertiser's Pvt Ltd, SCO 81, Sector 12, Panchkula Haryana 134112",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us/" },
    { label: "Services", href: "/service/" },
    { label: "Academy", href: "/academy/" },
    {
      label: "Pricing",
      children: [
        { label: "PPC Packages", href: "/ppc-packages/" },
        {
          label: "Website Development Packages",
          href: "/website-development-packages/",
        },
        { label: "SEO Packages", href: "/seo-packages/" },
        {
          label: "Digital Marketing Packages",
          href: "/digital-marketing-packages/",
        },
      ],
    },
    { label: "Blogs", href: "/blogs/" },
    { label: "Contact Us", href: "/contact-us/" },
  ],
  footer: {
    services: [
      {
        label: "Search Engine Optimization (SEO)",
        href: "/seo-services-panchkula/",
      },
      {
        label: "Pay-Per-Click & Performance Ads",
        href: "/lead-generation-services-in-panchkula/",
      },
      {
        label: "Website & Web App Development",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "Mobile App Development (iOS & Android)",
        href: "/service/",
      },
      {
        label: "Branding & Creative Strategy",
        href: "/brand-consulting-company-panchkula/",
      },
      {
        label: "Corporate Shoots & Video Production",
        href: "/photography-service-in-panchkula/",
      },
    ],
    quickLinks: [
      { label: "About Us", href: "/about-us/" },
      { label: "Services", href: "/service/" },
      { label: "Academy & Training", href: "/academy/" },
      { label: "Blogs", href: "/blogs/" },
      { label: "Contact Us", href: "/contact-us/" },
    ],
    socials: [
      {
        platform: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/ragaadvertisers/",
      },
      {
        platform: "facebook",
        label: "Facebook",
        href: "https://www.facebook.com/share/16o8AScCj8/",
      },
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/raga-advertisers/?originalSubdomain=in",
      },
    ],
    badges: [
      {
        src: "/images/badges/footer-badge-1.png",
        alt: "GoodFirms Top IT Services Company",
        width: 500,
        height: 500,
      },
      {
        src: "/images/badges/footer-badge-2.png",
        alt: "LinkedIn Marketing Labs Certified Marketing Insider",
        width: 500,
        height: 500,
      },
      {
        src: "/images/badges/footer-badge-3.png",
        alt: "Clutch 4.9 out of 5.0 Rating",
        width: 500,
        height: 500,
      },
      {
        src: "/images/badges/footer-badge-4.png",
        alt: "Google Ads Certified Partner",
        width: 500,
        height: 500,
      },
    ],
  },
  layoutFlags: LAYOUT_FLAGS,
};

export const globalSiteSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "en-US",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      telephone: CONTACT_CONFIG.primaryPhone,
      email: CONTACT_CONFIG.email,
      founder: {
        "@type": "Person",
        name: "Gaurav Jaitley",
        jobTitle: "Managing Director / Founder",
      },
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/brand/raga-logo.png`,
        width: 1011,
        height: 354,
        caption: SITE_NAME,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "SCO 81, Sector 12",
        addressLocality: "Panchkula",
        addressRegion: "Haryana",
        postalCode: "134112",
        addressCountry: "IN",
      },
      sameAs: siteConfig.footer.socials.map((social) => social.href),
    },
  ],
};
