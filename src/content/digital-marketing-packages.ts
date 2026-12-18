import { SITE_URL } from "@/lib/constants";
import type { ImageAsset } from "@/types/content";
import type { PricingPageConfig, PricingSeoConfig } from "@/types/pricing";

export const digitalMarketingSeo: PricingSeoConfig & {
  openGraphDescription: string;
} = {
  title: "Digital Marketing Packages in Panchkula | RaGa Advertisers",
  description:
    "Explore digital marketing packages in Panchkula for SEO, social media and PPC. Choose the right plan to generate leads and grow your business.",
  openGraphDescription:
    "Explore digital marketing packages covering SEO, social media marketing and PPC to grow your business with RaGa Advertisers.",
  canonicalPath: "/digital-marketing-packages/",
  ogImage: {
    url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
    width: 1600,
    height: 900,
    alt: "RaGa Advertisers digital studio workspace for digital marketing packages in Panchkula and Chandigarh",
  },
};

export const digitalMarketingSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/digital-marketing-packages/#webpage`,
      url: `${SITE_URL}/digital-marketing-packages/`,
      name: digitalMarketingSeo.title,
      description: digitalMarketingSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/digital-marketing-packages/#service`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/digital-marketing-packages/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/digital-marketing-packages/#primaryimage`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/digital-marketing-packages/#primaryimage`,
      inLanguage: "en-US",
      url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      contentUrl: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      width: 1600,
      height: 900,
      caption: digitalMarketingSeo.ogImage.alt,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/digital-marketing-packages/#service`,
      name: "Digital Marketing Packages in Panchkula",
      serviceType: "Digital Marketing Services",
      description:
        "Digital marketing packages in Panchkula & Chandigarh covering SEO, social media marketing, Google Ads, Meta Ads, and content marketing tailored to business goals.",
      url: `${SITE_URL}/digital-marketing-packages/`,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: ["Panchkula", "Chandigarh"],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/digital-marketing-packages/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Digital Marketing Packages",
          item: `${SITE_URL}/digital-marketing-packages/`,
        },
      ],
    },
  ],
};

export const digitalMarketingContent: PricingPageConfig = {
  idPrefix: "dm",
  hero: {
    heading: "Digital Marketing Packages in Panchkula",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Digital Marketing Packages",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  intro: {
    heading: "Digital Marketing Packages in Panchkula & Chandigarh",
    subheading:
      "Affordable Digital Marketing Packages Designed to Grow Your Business",
    paragraphs: [
      "Growing your business online requires more than just running ads or posting on social media—it requires the right strategy, the right channels, and the right team. As an experienced digital marketing company in Panchkula, RaGa Advertisers offers customized digital marketing packages in Panchkula & Chandigarh covering SEO, social media marketing, Google Ads, Meta Ads, and content marketing to increase visibility, generate qualified leads, and support measurable business growth.",
      "Whether you are looking for digital marketing solutions for startups, online marketing packages for small businesses, or integrated PPC and SEO packages for established enterprises, our digital marketing services in Panchkula deliver structured business growth marketing services aligned with your goals and budget.",
    ],
    tagline:
      "Drive More Traffic. Generate More Leads. Grow Your Revenue with RaGa Advertisers.",
    ctaLabel: "Contact RaGa Advertisers",
    ctaHref: "/contact-us/",
  },
  packagesIntro: {
    heading: "Choose the Right Digital Marketing Plan for Your Business",
    paragraphs: [
      "Every business has unique marketing goals, which is why our SEO and social media marketing packages remain flexible across stages of growth. From improving your search rankings to managing targeted advertising and brand communication, our online marketing packages support measurable digital growth.",
    ],
    plansHeading: "Digital Marketing Pricing Plans",
  },
  summaryTable: {
    caption:
      "Summary of Raga Advertisers digital marketing packages and monthly pricing in Panchkula & Chandigarh",
    headers: ["Package", "Monthly Price", "Best For"],
    rows: [
      {
        id: "starter",
        packageName: "Starter",
        pricePrefix: "Starts from",
        price: "₹33,590/month",
        bestFor: "Startups & Local Businesses",
      },
      {
        id: "growth",
        packageName: "Growth",
        pricePrefix: "Starts from",
        price: "₹46,680/month",
        bestFor: "Small & Growing Businesses",
        highlighted: true,
      },
      {
        id: "business-pro",
        packageName: "Business Pro",
        pricePrefix: "Starts from",
        price: "₹66,660/month",
        bestFor: "Established Businesses & High-Growth Companies",
        highlighted: true,
      },
      {
        id: "enterprise",
        packageName: "Enterprise",
        price: "Custom Pricing",
        bestFor: "Large Businesses, Multi-location Brands & Enterprises",
      },
    ],
  },
  comparisonTable: {
    ariaLabel: "Digital marketing packages feature comparison table",
    caption:
      "Detailed comparison of Starter, Growth, Business Pro, and Enterprise digital marketing packages",
    swipeHint:
      "Swipe horizontally to compare all four digital marketing package columns.",
    featureHeader: "Features",
    ctaRowLabel: "Get Started",
    columns: [
      {
        id: "starter",
        label: "Starter",
        cta: { label: "Get Started", href: "/contact-us/" },
      },
      {
        id: "growth",
        label: "Growth",
        highlighted: true,
        cta: { label: "Most Popular", href: "/contact-us/" },
      },
      {
        id: "business-pro",
        label: "Business Pro",
        highlighted: true,
        cta: { label: "Best Value", href: "/contact-us/" },
      },
      {
        id: "enterprise",
        label: "Enterprise",
        cta: { label: "Contact Us", href: "/contact-us/" },
      },
    ],
    rows: [
      {
        id: "price-row",
        feature: "Price",
        isPriceRow: true,
        values: [
          "₹33,590/month",
          "₹46,680/month",
          "₹66,660/month",
          "Custom Pricing",
        ],
      },
      {
        feature: "Search Engine Optimization (SEO)",
        values: ["✔", "✔", "✔", "✔"],
      },
      {
        feature: "Google Business Profile",
        values: ["✔", "✔", "✔", "✔"],
      },
      {
        feature: "Social Media Management",
        values: ["2 Platforms", "3 Platforms", "4 Platforms", "Multi-platform"],
      },
      {
        feature: "Google Ads",
        values: ["Basic", "Advanced", "✔", "✔"],
      },
      {
        feature: "Meta Ads",
        values: ["—", "✔", "✔", "✔"],
      },
      {
        feature: "Content Calendar",
        values: ["✔", "✔", "✔", "✔"],
      },
      {
        feature: "Blog Writing",
        values: ["—", "✔", "✔", "✔"],
      },
      {
        feature: "Email Marketing",
        values: ["—", "—", "✔", "✔"],
      },
      {
        feature: "Technical SEO",
        values: ["—", "✔", "✔", "✔"],
      },
      {
        feature: "Performance Max Campaigns",
        values: ["—", "—", "✔", "✔"],
      },
      {
        feature: "Competitor Analysis",
        values: ["—", "Basic", "✔", "✔"],
      },
      {
        feature: "Reputation Management",
        values: ["—", "—", "✔", "✔"],
      },
      {
        feature: "AI Campaign Optimization",
        values: ["—", "—", "✔", "✔"],
      },
      {
        feature: "Monthly Reports",
        values: ["✔", "✔", "✔", "✔"],
      },
      {
        feature: "Weekly Strategy Calls",
        values: ["—", "✔", "✔", "✔"],
      },
      {
        feature: "Dedicated Account Manager",
        values: ["—", "—", "✔", "✔"],
      },
    ],
  },
  packageDetails: {
    heading: "What's Included in Our Digital Marketing Packages?",
    intro:
      "Our digital marketing packages are designed to help businesses build a strong online presence, generate quality leads, and achieve measurable growth through a strategic mix of SEO, paid advertising, social media, and content marketing. Whether you’re a startup or an established enterprise, we have a solution tailored to your business goals.",
    tiers: [
      {
        id: "starter",
        title: "Starter Package – ₹33,590/month",
        description:
          "Perfect for startups and local businesses looking to establish a strong digital presence.",
        includesHeading: "Includes:",
        features: [
          "Search Engine Optimization (SEO)",
          "Google Business Profile Optimization",
          "Social Media Management (2 Platforms)",
          "Basic Google Ads Management",
          "Content Calendar",
          "Keyword Research",
          "Monthly Performance Reports",
        ],
      },
      {
        id: "growth",
        title: "Growth Package – ₹46,680/month",
        description:
          "Designed for businesses looking to increase brand visibility, traffic, and qualified leads.",
        includesHeading: "Includes Everything in Starter Package, Plus:",
        highlighted: true,
        features: [
          "Advanced Google Ads Management",
          "Meta Ads (Facebook & Instagram)",
          "Social Media Management (3 Platforms)",
          "Blog Writing",
          "Technical SEO",
          "Basic Competitor Analysis",
          "Weekly Strategy Calls",
          "Monthly Performance Reports",
        ],
      },
      {
        id: "business-pro",
        title: "Business Pro Package – ₹66,660/month",
        description:
          "Ideal for established businesses focused on scaling their digital presence and maximizing ROI.",
        includesHeading: "Includes Everything in Growth Package, Plus:",
        highlighted: true,
        features: [
          "Social Media Management (4 Platforms)",
          "Advanced SEO",
          "Performance Max Campaigns",
          "Email Marketing",
          "Advanced Competitor Analysis",
          "Reputation Management",
          "AI-Powered Campaign Optimization",
          "Dedicated Account Manager",
          "Weekly Strategy Calls",
        ],
      },
      {
        id: "enterprise",
        title: "Enterprise Package – Custom Pricing",
        description:
          "Tailored for large businesses, multi-location brands, and enterprises with aggressive growth goals.",
        includesHeading: "Includes Everything in Business Pro Package, Plus:",
        features: [
          "Multi-Platform Digital Marketing",
          "Enterprise-Level SEO & PPC Strategy",
          "Multi-Location Marketing",
          "Custom Landing Pages",
          "Advanced AI Campaign Optimization",
          "Dedicated Account Manager",
          "Weekly Strategy Reviews",
          "Advanced Analytics Dashboard",
          "Ongoing Campaign Optimization",
        ],
      },
    ],
    callout: {
      heading: "Ready to Grow Your Business?",
      description:
        "Whether you're looking to increase brand awareness, generate quality leads, or boost online sales, our customized digital marketing solutions are designed to help your business achieve measurable growth and long-term success.",
      ctaLabel: "Get Free Digital Marketing Consultation",
      ctaHref: "/contact-us/",
    },
  },
  supportingSections: [
    {
      kind: "checklist",
      id: "why-invest-digital-marketing",
      heading: "Benefits of Investing in Digital Marketing",
      listIntro: "A well-planned digital marketing strategy helps your business:",
      bullets: [
        "Increase Website Traffic",
        "Improve Google Rankings",
        "Generate Qualified Leads",
        "Build Brand Awareness",
        "Increase Online Sales",
        "Reach Your Target Audience",
        "Improve Customer Engagement",
        "Maximize Marketing ROI",
      ],
      closingNote:
        "Digital marketing isn’t just about getting noticed—it’s about reaching the right audience and turning visitors into loyal customers.",
      relatedLinks: [
        { label: "SEO Services", href: "/seo-services-panchkula/" },
        { label: "SEO Packages", href: "/seo-packages/" },
        { label: "PPC Packages", href: "/ppc-packages/" },
        {
          label: "Website Development Packages",
          href: "/website-development-packages/",
        },
      ],
    },
    {
      kind: "checklist",
      id: "why-choose-digital-marketing",
      heading: "Why Choose RaGa Advertisers for Digital Marketing?",
      leadLines: [
        "At RaGa Advertisers, we focus on creating strategies that deliver measurable business results. As a trusted digital marketing company in Panchkula, our team combines creativity, data-driven insights, and structured PPC and SEO packages to help businesses grow sustainably across Panchkula & Chandigarh.",
      ],
      listIntro: "When you partner with us, you receive:",
      bullets: [
        "Customized Marketing Strategies",
        "Certified Digital Marketing Experts",
        "Transparent Reporting",
        "Dedicated Account Manager (Business Pro & Enterprise)",
        "AI-Assisted Campaign Optimization",
        "SEO, PPC & Social Media Under One Roof",
        "Affordable Pricing",
        "Measurable ROI",
      ],
      relatedLinks: [
        { label: "Contact RaGa Advertisers", href: "/contact-us/" },
      ],
    },
    {
      kind: "checklist",
      id: "industries-we-serve",
      heading: "Industries We Serve",
      listIntro: "Our digital marketing solutions are ideal for:",
      bullets: [
        "Startups",
        "Small Businesses",
        "eCommerce Brands",
        "Healthcare Clinics & Hospitals",
        "Educational Institutions",
        "Real Estate Companies",
        "Restaurants & Cafés",
        "Manufacturers",
        "Professional Service Providers",
        "Corporate Enterprises",
      ],
    },
  ],
  enquiry: {
    heading: "We're Ready. Are You?",
    description:
      "From IT solutions to web development to sales & leads generation to digital marketing, we’ve got you covered. Our comprehensive IT solutions are designed to help you achieve your business goals.",
    subCallout: "Book an Appointment today!",
    headOfficeHeading: "Head Office",
    headOfficeIntro:
      "Ready to embark on your digital marketing journey with Raga? We'd love to hear from you!",
    phoneDisplay: "+91-9115591312",
    phoneHref: "tel:+919115591312",
    email: "info@ragaadvertisers.com",
    emailHref: "mailto:info@ragaadvertisers.com",
    address:
      "RaGa Advertiser's Pvt Ltd, SCO 81, Sector 12, Panchkula, Haryana 134112",
    hoursHeading: "Opening Hours",
    hours: [
      { days: "Monday - Saturday", time: "10:00 AM - 6:30 PM" },
      { days: "Sunday", time: "Closed" },
    ],
    ctaPanel: {
      heading: "Get in touch!",
      description:
        "Discuss your Starter, Growth, Business Pro, or Enterprise digital marketing goals directly with our specialists. Visit our contact page to request a consultation.",
      primaryCtaLabel: "Contact Us for Digital Marketing",
      primaryCtaHref: "/contact-us/",
      secondaryLabel: "Call +91-9115591312",
      secondaryHref: "tel:+919115591312",
    },
  },
  letsTalk: {
    eyebrow: "We develop digital future",
    headingLine1: "Let's",
    headingLine2: "Talk?",
    phoneLabel: "+91-9115591312",
    phoneHref: "tel:+919115591312",
    enquiryLabel: "Make an enquiry",
    enquiryHref: "/contact-us/",
    backgroundImage: {
      src: "/images/hero/lets-talk-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  faq: {
    heading: "Frequently Asked Questions About Digital Marketing Packages",
    items: [
      {
        question: "What digital marketing packages are available in Panchkula?",
        answer:
          "RaGa Advertisers offers four digital marketing packages in Panchkula & Chandigarh: Starter, Growth, Business Pro, and Enterprise, covering combinations of SEO, Google Business Profile optimization, social media management, Google Ads, Meta Ads, content marketing, and performance reporting.",
      },
      {
        question: "How much do digital marketing packages cost?",
        answer:
          "Our digital marketing packages start from ₹33,590/month for the Starter package, ₹46,680/month for Growth, ₹66,660/month for Business Pro, and Custom Pricing for the Enterprise package based on your business goals and marketing requirements.",
      },
      {
        question:
          "Which digital marketing package is suitable for small businesses?",
        answer:
          "Our Starter package is structured for startups and local businesses, while our Growth package is suited for small and growing businesses that also need Meta Ads, blog writing, technical SEO, and weekly strategy calls.",
      },
      {
        question:
          "Do digital marketing packages include SEO and social media marketing?",
        answer:
          "Yes. Search Engine Optimization (SEO), Google Business Profile optimization, a content calendar, and social media management are included across Starter (2 platforms), Growth (3 platforms), Business Pro (4 platforms), and Enterprise (multi-platform) packages.",
      },
      {
        question:
          "How long does it take to see results from digital marketing?",
        answer:
          "Paid advertising campaigns can generate results within days, while SEO and organic marketing typically show measurable improvements within 3–6 months.",
      },
      {
        question: "Can I customize my digital marketing package?",
        answer:
          "Yes. Every business is unique, and we offer customized digital marketing plans tailored to your objectives and budget—including our custom-priced Enterprise package.",
      },
      {
        question: "Do you provide Google Ads and Meta Ads management?",
        answer:
          "Yes. Starter includes basic Google Ads management, Growth includes advanced Google Ads and Meta Ads (Facebook & Instagram), and Business Pro and Enterprise include Google Ads, Meta Ads, and Performance Max campaigns.",
      },
      {
        question:
          "Will I receive monthly digital marketing performance reports?",
        answer:
          "Yes. Every package includes detailed performance reports covering traffic, leads, campaign performance, keyword rankings, and ROI.",
      },
      {
        question: "Do you provide a dedicated account manager?",
        answer:
          "A dedicated account manager is included with our Business Pro and Enterprise packages, while Starter and Growth plans are managed by our specialist digital marketing team with regular performance reporting and support.",
      },
    ],
  },
};
