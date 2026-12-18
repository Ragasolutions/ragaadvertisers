import { SITE_URL } from "@/lib/constants";
import type { ImageAsset } from "@/types/content";

export interface PpcSummaryRow {
  packageName: string;
  monthlyFee: string;
  bestFor: string;
}

export interface PpcComparisonRow {
  feature: string;
  starter: string;
  growth: string;
  professional: string;
  enterprise: string;
}

export interface PpcComparisonCta {
  label: string;
  href: string;
}

export interface PpcDetailedPackage {
  id: string;
  title: string;
  description: string;
  includesHeading: string;
  features: readonly string[];
}

export interface PpcCoreServiceItem {
  title: string;
  description: string;
  bullets?: readonly string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface PpcBenefitItem {
  title: string;
  description: string;
}

export interface PpcFaqItem {
  question: string;
  answer: string;
}

export const ppcSeo = {
  title: "PPC Packages in Panchkula & Chandigarh | Raga Advertisers",
  description:
    "Explore PPC packages in Panchkula and Chandigarh for Google Ads, Meta Ads and YouTube advertising. Generate quality leads with Raga Advertisers.",
  canonicalPath: "/ppc-packages/",
  ogImage: {
    url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
    width: 1600,
    height: 900,
    alt: "PPC Packages in Panchkula and Chandigarh by Raga Advertisers",
  },
} as const;

export const ppcSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/ppc-packages/#webpage`,
      url: `${SITE_URL}/ppc-packages/`,
      name: ppcSeo.title,
      description: ppcSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/ppc-packages/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/ppc-packages/#primaryimage`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/ppc-packages/#primaryimage`,
      inLanguage: "en-US",
      url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      contentUrl: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      width: 1600,
      height: 900,
      caption: "PPC Packages in Panchkula and Chandigarh by Raga Advertisers",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/ppc-packages/#breadcrumb`,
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
          name: "PPC Packages",
          item: `${SITE_URL}/ppc-packages/`,
        },
      ],
    },
  ],
};

export const ppcContent = {
  hero: {
    heading: "PPC Packages",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "PPC Packages",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  intro: {
    heading: "PPC Packages in Panchkula",
    subheading:
      "Drive Instant Traffic, Qualified Leads & Higher ROI with Performance-Driven PPC Campaigns",
    paragraphs: [
      "Looking for faster business growth? Paid advertising services and PPC campaign management offer one of the quickest ways to reach customers actively searching for your products or services across Panchkula, Chandigarh, and wider markets.",
      "At Raga Advertisers, we create customized PPC packages in Panchkula and PPC packages in Chandigarh that help businesses generate quality leads, support sales growth, and optimize their advertising budget. Whether you need Google Ads, Meta Ads, YouTube Ads, or eCommerce advertising, our PPC management services in Panchkula focus on measurable campaign progress—not just clicks.",
    ],
    tagline:
      "Launch Smarter Campaigns. Reach the Right Audience. Grow Your Business Faster.",
    ctaLabel: "Contact us",
    ctaHref: "/contact-us/",
  },
  packagesIntro: {
    heading: "PPC Packages Designed for Every Business",
    paragraphs: [
      "Every business has different advertising goals, target audiences, and budgets across Panchkula, Chandigarh, and India. That is why our PPC management packages remain flexible and structured around your real business priorities.",
      "Whether you are a startup launching your first paid campaigns or an established multi-location brand scaling customer acquisition, our structured plans provide clarity at every stage.",
    ],
    plansHeading: "PPC Management Pricing Plans",
    plansHref: "/lead-generation-services-in-panchkula/",
  },
  summaryTable: {
    headers: ["Package", "Monthly Management Fee", "Best For"] as const,
    rows: [
      {
        packageName: "Starter Lead Generation",
        monthlyFee: "₹15,000/month",
        bestFor: "Startups & Small Businesses",
      },
      {
        packageName: "Growth Lead Generation",
        monthlyFee: "₹24,000/month",
        bestFor: "Growing Businesses",
      },
      {
        packageName: "Professional Lead Generation",
        monthlyFee: "₹33,000/month",
        bestFor: "Medium Businesses & eCommerce",
      },
      {
        packageName: "Enterprise Lead Generation",
        monthlyFee: "₹51,000+/month",
        bestFor: "Large Businesses & Multi-location Brands",
      },
    ] satisfies readonly PpcSummaryRow[],
  },
  comparisonTable: {
    headers: ["Features", "Starter", "Growth", "Professional", "Enterprise"] as const,
    rows: [
      {
        feature: "Google Search Ads",
        starter: "✔",
        growth: "✔",
        professional: "✔",
        enterprise: "✔",
      },
      {
        feature: "Meta Ads (Facebook & Instagram)",
        starter: "—",
        growth: "✔",
        professional: "✔",
        enterprise: "✔",
      },
      {
        feature: "Google Display Ads",
        starter: "—",
        growth: "✔",
        professional: "✔",
        enterprise: "✔",
      },
      {
        feature: "YouTube Ads",
        starter: "—",
        growth: "—",
        professional: "✔",
        enterprise: "✔",
      },
      {
        feature: "Performance Max Campaigns",
        starter: "—",
        growth: "—",
        professional: "✔",
        enterprise: "✔",
      },
      {
        feature: "Keyword Research",
        starter: "✔",
        growth: "✔",
        professional: "✔",
        enterprise: "✔",
      },
      {
        feature: "Ad Copy Creation",
        starter: "✔",
        growth: "✔",
        professional: "✔",
        enterprise: "✔",
      },
      {
        feature: "Audience Targeting",
        starter: "✔",
        growth: "Advanced",
        professional: "Advanced",
        enterprise: "Enterprise",
      },
      {
        feature: "Conversion Tracking",
        starter: "✔",
        growth: "✔",
        professional: "Advanced",
        enterprise: "Advanced",
      },
      {
        feature: "Remarketing Campaigns",
        starter: "—",
        growth: "✔",
        professional: "✔",
        enterprise: "✔",
      },
      {
        feature: "Landing Page Recommendations",
        starter: "Basic",
        growth: "✔",
        professional: "✔",
        enterprise: "✔",
      },
      {
        feature: "Campaign Optimization",
        starter: "Weekly",
        growth: "Weekly",
        professional: "Advanced",
        enterprise: "Weekly + AI",
      },
      {
        feature: "Performance Reports",
        starter: "Monthly",
        growth: "Monthly",
        professional: "Detailed",
        enterprise: "Custom Dashboard",
      },
      {
        feature: "Dedicated PPC Manager",
        starter: "—",
        growth: "—",
        professional: "—",
        enterprise: "✔",
      },
    ] satisfies readonly PpcComparisonRow[],
    ctas: [
      { label: "Get Started", href: "/contact-us/" },
      { label: "Most Popular", href: "/contact-us/" },
      { label: "Best Value", href: "/contact-us/" },
      { label: "Contact Us", href: "/contact-us/" },
    ] satisfies readonly PpcComparisonCta[],
  },
  packageDetails: {
    heading: "What's Included in Our PPC Packages?",
    intro:
      "Our PPC Management Packages are designed to help businesses generate high-quality leads, support campaign ROI, and scale advertising campaigns across Google, Meta, YouTube, and other platforms. Whether you are a startup or an enterprise, we have a package aligned with your business goals and advertising budget.",
    tiers: [
      {
        id: "starter",
        title: "Starter Lead Generation – ₹15,000/month",
        description:
          "Perfect for startups and small businesses looking to launch effective PPC campaigns.",
        includesHeading: "Includes:",
        features: [
          "Google Search Ads",
          "Keyword Research",
          "Ad Copy Creation",
          "Audience Targeting",
          "Conversion Tracking",
          "Weekly Campaign Optimization",
          "Monthly Performance Reports",
        ],
      },
      {
        id: "growth",
        title: "Growth Lead Generation – ₹24,000/month",
        description:
          "Ideal for growing businesses aiming to increase leads and improve campaign performance.",
        includesHeading: "Includes Everything in Starter, Plus:",
        features: [
          "Meta Ads (Facebook & Instagram)",
          "Google Display Ads",
          "Advanced Audience Targeting",
          "Remarketing Campaigns",
          "Landing Page Recommendations",
          "Weekly Campaign Optimization",
          "Monthly Performance Reports",
        ],
      },
      {
        id: "professional",
        title: "Professional Lead Generation – ₹33,000/month",
        description:
          "Designed for businesses targeting competitive markets with multi-platform advertising.",
        includesHeading: "Includes Everything in Growth, Plus:",
        features: [
          "YouTube Ads",
          "Performance Max Campaigns",
          "Advanced Conversion Tracking",
          "Advanced Campaign Optimization",
          "Detailed Performance Reports",
          "Multi-Platform Campaign Management",
        ],
      },
      {
        id: "enterprise",
        title: "Enterprise Lead Generation – Starting from ₹51,000/month",
        description:
          "Built for enterprises and multi-location businesses requiring advanced PPC management and scalable campaign oversight.",
        includesHeading: "Includes Everything in Professional, Plus:",
        features: [
          "Enterprise-Level Audience Targeting",
          "AI-Powered Campaign Optimization",
          "Dedicated PPC Manager",
          "Weekly Performance Reviews",
          "Custom Performance Dashboard",
          "Multi-Platform Advertising Strategy",
          "Priority Campaign Management",
        ],
      },
    ] satisfies readonly PpcDetailedPackage[],
    callout: {
      heading: "Ready to Generate More Leads?",
      description:
        "Choose the PPC package that best fits your business goals and connect with our team to build structured campaigns focused on measurable campaign results.",
      ctaLabel: "Book Free PPC Consultation",
      ctaHref: "/contact-us/",
    },
  },
  coreServices: {
    heading: "PPC Management Services Included",
    intro:
      "Every package in our PPC management services in Panchkula includes a tailored combination of core PPC campaign management practices depending on your selected plan.",
    items: [
      {
        title: "Campaign Strategy",
        description:
          "We understand your business goals, competitors, audience, and objectives before launching structured Google Ads management services and paid campaigns.",
      },
      {
        title: "Keyword Research",
        description:
          "We identify high-intent keywords that help connect your ads with customers actively ready to take action.",
      },
      {
        title: "Ad Copy Creation",
        description:
          "Our specialists write clear, compelling ads designed to strengthen engagement, click-through relevance, and lead quality.",
      },
      {
        title: "Audience Targeting",
        description: "Reach the right customers based on:",
        bullets: [
          "Location",
          "Interests",
          "Demographics",
          "Search Intent",
          "Buying Behaviour",
        ],
      },
      {
        title: "Conversion Tracking",
        description: "Track every valuable action including:",
        bullets: [
          "Phone Calls",
          "Form Submissions",
          "Website Purchases",
          "WhatsApp Enquiries",
          "Appointment Bookings",
        ],
      },
      {
        title: "Landing Page Recommendations",
        description:
          "We recommend practical page usability and messaging improvements to help convert more ad visitors into enquiries.",
        link: {
          label: "Explore Website Development Services",
          href: "/webdevelopment-services-in-panchkula/",
        },
      },
      {
        title: "Continuous Optimization",
        description: "As part of ongoing PPC campaign management, our specialists regularly optimize:",
        bullets: [
          "Keywords",
          "Bids",
          "Ad Creatives",
          "Audience Segments",
          "Budget Allocation",
          "Campaign Performance",
        ],
      },
    ] satisfies readonly PpcCoreServiceItem[],
  },
  whyChoose: {
    heading: "Why Choose Raga Advertisers for PPC Management?",
    leadLines: [
      "Running ads is easy.",
      "Running profitable campaigns requires expertise.",
      "As a dedicated PPC company in Panchkula and trusted PPC advertising company in Chandigarh, our team delivers structured paid advertising services and PPC campaign management focused on measurable campaign progress.",
    ],
    listIntro: "When you partner with Raga Advertisers, you receive:",
    bullets: [
      "Certified PPC Experts",
      "Customized Advertising Strategy",
      "Transparent Budget Management",
      "Real-Time Campaign Monitoring",
      "Advanced Conversion Tracking",
      "AI-Assisted Campaign Optimization",
      "Weekly Performance Reviews",
      "Dedicated Account Manager",
    ],
  },
  benefits: {
    heading: "Benefits of Our PPC Advertising Packages",
    items: [
      {
        title: "Instant Online Visibility",
        description:
          "Appear across Google search and social media platforms shortly after your approved paid campaign goes live.",
      },
      {
        title: "Generate Quality Leads",
        description:
          "Accelerate lead generation through PPC by reaching prospects actively searching for your products or services.",
      },
      {
        title: "Better Return on Investment",
        description:
          "Focus spend on relevant intent signals to improve advertising efficiency and reduce wasted budget.",
      },
      {
        title: "Complete Budget Control",
        description:
          "Set daily and monthly media budgets aligned cleanly with your business capacity and regional targets.",
      },
      {
        title: "Measurable Results",
        description:
          "Monitor impressions, clicks, qualified leads, phone enquiries, and overall campaign performance through structured reports.",
      },
      {
        title: "Scalable Campaigns",
        description:
          "Adjust ad spend, geographic reach, and platform coverage as your business expands.",
      },
    ] satisfies readonly PpcBenefitItem[],
  },
  industries: {
    heading: "Industries We Serve",
    intro: "Our PPC solutions are ideal for:",
    items: [
      "Healthcare & Hospitals",
      "Real Estate",
      "Educational Institutions",
      "Restaurants & Cafés",
      "eCommerce Stores",
      "Manufacturing Companies",
      "Automobile Businesses",
      "Professional Services",
      "Fashion & Apparel Brands",
      "Startups & SMEs",
    ],
  },
  advertisingServices: {
    googleAds: {
      heading: "Google Ads Management Services",
      intro:
        "Partner with a focused Google Ads agency in Panchkula for structured campaign setup and ongoing optimization. Our Google Ads management services include:",
      bullets: [
        "Search Ads",
        "Display Ads",
        "Shopping Ads",
        "Video Ads",
        "Performance Max Campaigns",
        "Local Campaigns",
        "Remarketing Campaigns",
      ],
      link: {
        label: "Explore Paid Lead Generation Services",
        href: "/lead-generation-services-in-panchkula/",
      },
    },
    metaAds: {
      heading: "Meta Ads Management Services",
      intro:
        "Grow your brand with targeted Meta Ads management services covering Facebook and Instagram advertising. Our Meta advertising services include:",
      bullets: [
        "Lead Generation Campaigns",
        "Brand Awareness Campaigns",
        "Traffic Campaigns",
        "Engagement Campaigns",
        "Conversion Campaigns",
        "Catalogue Sales Campaigns",
        "Remarketing Ads",
      ],
      link: {
        label: "Explore Digital Marketing Services",
        href: "/digital-marketing-company-in-panchkula/",
      },
    },
    whyMatters: {
      heading: "Why PPC Advertising Matters",
      intro:
        "Unlike organic SEO, which builds long-term search visibility over time, paid advertising services support immediate traffic and lead generation through PPC with structured PPC campaign management.",
      bulletsIntro: "With the right strategy, PPC allows you to:",
      bullets: [
        "Launch products faster",
        "Increase enquiries",
        "Boost online sales",
        "Target specific locations",
        "Promote seasonal offers",
        "Reach customers at the perfect buying moment",
      ],
      link: {
        label: "Explore SEO Packages & Long-Term Organic Growth",
        href: "/seo-packages/",
      },
    },
  },
  enquiry: {
    heading: "We're Ready. Are You?",
    description:
      "From IT solutions to web development to sales & leads generation to digital marketing, we’ve got you covered. Our comprehensive digital and IT solutions are designed to help you achieve your business goals.",
    subCallout: "Book an Appointment today!",
    headOfficeHeading: "Head Office",
    headOfficeIntro:
      "Ready to embark on your digital marketing journey with Raga Advertisers? We'd love to hear from you!",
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
        "Discuss your Starter, Growth, Professional, or Enterprise PPC goals directly with our specialists. Visit our contact page to request a tailored campaign consultation.",
      primaryCtaLabel: "Contact Us for PPC Packages",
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
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "How soon can PPC campaigns start generating leads?",
        answer:
          "Most campaigns begin receiving traffic shortly after platform approval, with qualified leads often starting within the first few days depending on your industry, targeting, and advertising budget.",
      },
      {
        question: "Which platforms do you manage?",
        answer:
          "We manage advertising campaigns across Google Ads, Facebook, Instagram, YouTube, and the Google Display Network.",
      },
      {
        question: "Do I need a large advertising budget?",
        answer:
          "No. We recommend advertising budgets based on your business goals, local market competition, and industry.",
      },
      {
        question: "Will I receive campaign reports?",
        answer:
          "Yes. Reporting frequency and detail depend on your selected PPC package—providing monthly performance reports for Starter and Growth plans, detailed performance reports for Professional, and custom dashboards with weekly reviews for Enterprise—covering impressions, clicks, conversions, and cost per lead.",
      },
      {
        question: "Can I increase my advertising budget later?",
        answer:
          "Absolutely. Our PPC campaigns are scalable so you can adjust ad spend and target reach as your business grows.",
      },
    ] satisfies readonly PpcFaqItem[],
  },
} as const;
