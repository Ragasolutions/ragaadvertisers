import type { HomepageFaqItem } from "@/content/home";
import { siteConfig } from "@/content/site";
import { SITE_URL } from "@/lib/constants";
import type { CtaLink, ImageAsset } from "@/types/content";

export interface DmServiceBlock {
  heading: string;
  intro: string;
  listHeading: string;
  bullets: readonly string[];
  closingText: string;
  inlineLink?: {
    prefix: string;
    label: string;
    href: string;
    suffix: string;
  };
}

export interface DmPricingRow {
  packageName: string;
  monthlyPrice: string;
  bestFor: string;
  highlighted?: boolean;
}

export interface DmProcessOrBenefitItem {
  heading: string;
  description: string;
}

export interface DmPromoCallout {
  id: string;
  heading: string;
  cta: CtaLink;
}

export interface DmRelatedServiceItem {
  label: string;
  href?: string;
}

export const digitalMarketingCompanySeo = {
  title: "Digital Marketing Company in Panchkula | RaGa Advertisers",
  description:
    "Grow your business with RaGa Advertisers, a leading digital marketing company in Panchkula offering SEO, Ads, social media & web development.",
  canonicalPath: "/digital-marketing-company-in-panchkula/",
  openGraph: {
    title: "Digital Marketing Company in Panchkula | RaGa Advertisers",
    description:
      "Grow your business with RaGa Advertisers, a leading digital marketing company in Panchkula offering SEO, Ads, social media & web development.",
    url: `${SITE_URL}/digital-marketing-company-in-panchkula/`,
    type: "website" as const,
  },
  ogImage: {
    url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
    width: 1600,
    height: 900,
    alt: "RaGa Advertisers digital marketing studio workspace in Panchkula",
  },
} as const;

export const digitalMarketingCompanySchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/digital-marketing-company-in-panchkula/#webpage`,
      url: `${SITE_URL}/digital-marketing-company-in-panchkula/`,
      name: digitalMarketingCompanySeo.title,
      description: digitalMarketingCompanySeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/digital-marketing-company-in-panchkula/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/digital-marketing-company-in-panchkula/#primaryimage`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/digital-marketing-company-in-panchkula/#service`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/digital-marketing-company-in-panchkula/#primaryimage`,
      inLanguage: "en-US",
      url: digitalMarketingCompanySeo.ogImage.url,
      contentUrl: digitalMarketingCompanySeo.ogImage.url,
      width: digitalMarketingCompanySeo.ogImage.width,
      height: digitalMarketingCompanySeo.ogImage.height,
      caption:
        "Digital marketing, SEO, Google Ads, social media marketing, and web development services in Panchkula by RaGa Advertisers",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/digital-marketing-company-in-panchkula/#breadcrumb`,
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
          name: "Digital Marketing Company",
          item: `${SITE_URL}/digital-marketing-company-in-panchkula/`,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/digital-marketing-company-in-panchkula/#service`,
      name: "Digital Marketing Company in Panchkula",
      serviceType: "Digital Marketing Services",
      description: digitalMarketingCompanySeo.description,
      url: `${SITE_URL}/digital-marketing-company-in-panchkula/`,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: ["Panchkula", "Chandigarh", "Mohali"],
    },
  ],
};

export const digitalMarketingCompanyContent = {
  hero: {
    heading: "Digital Marketing Company in Panchkula",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Digital Marketing Company",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  intro: {
    heading: "Digital Marketing Company in Panchkula – RaGa Advertisers",
    subheading:
      "Transform Your Business with Result-Driven Digital Marketing Services in Panchkula",
    paragraphs: [
      "In today's digital-first market, having a website alone is not enough. As a leading digital marketing company in Panchkula, RaGa Advertisers helps businesses strengthen online visibility, attract qualified leads, increase relevant website traffic, and support steady revenue growth.",
      "Backed by 12+ years of experience as a digital marketing agency in Panchkula, our digital marketing experts in Panchkula combine creativity, technology, and performance marketing across SEO, paid ads, social media, and web development for startups, clinics, institutes, real estate brands, manufacturers, and eCommerce companies.",
    ],
    cta: {
      label: "Contact Us For More Info",
      href: "/contact-us/",
    } satisfies CtaLink,
  },
  whyMatters: {
    heading: "Why Digital Marketing Matters for Modern Businesses",
    intro:
      "Consumers search online before choosing a product, service provider, hospital, restaurant, or educational institute. Digital marketing services in Panchkula play an important role in shaping buyer decisions early in the research process.",
    listHeading: "Digital marketing solutions help businesses:",
    bullets: [
      "Reach Targeted Customers Online",
      "Increase Brand Visibility",
      "Generate Quality Leads",
      "Improve Customer Engagement",
      "Build Trust and Credibility",
      "Increase Website Traffic",
      "Improve Conversion Rates",
      "Achieve Measurable ROI",
      "Expand into New Markets",
    ],
    closingNote:
      "By connecting SEO, social media marketing, paid advertising, content marketing, website optimization, and analytics, an online marketing company in Panchkula helps organizations build sustainable visibility and customer pipelines.",
  },
  trustedPartner: {
    heading: "RaGa Advertisers – Your Trusted Digital Marketing Partner",
    paragraphs: [
      "RaGa Advertisers is recognized as a dependable digital marketing company in Panchkula providing integrated digital marketing solutions in Panchkula under one roof—from strategic planning to execution and performance reporting.",
      "Our experienced team designs tailored campaigns based on your industry, target audience, competition across Panchkula, Chandigarh, and Mohali, and commercial objectives rather than relying on one-size-fits-all templates.",
    ],
    listHeading: "Our digital marketing services help businesses:",
    bullets: [
      "Increase Online Visibility",
      "Generate Quality Leads and Inquiries",
      "Improve Search Engine Rankings",
      "Build Brand Authority",
      "Increase Customer Engagement",
      "Drive Sales and Revenue",
      "Strengthen Customer Relationships",
    ],
    closingNote:
      "Combining strategy, creative production, and disciplined performance marketing helps your business maintain a competitive digital presence.",
  },
  servicesSection: {
    heading: "Our Digital Marketing Services in Panchkula",
    services: [
      {
        heading: "Search Engine Optimization (SEO)",
        intro:
          "SEO builds lasting organic visibility on Google search results. Our SEO services in Panchkula focus on improving keyword rankings, site health, and relevant organic traffic.",
        listHeading: "Our SEO services include:",
        bullets: [
          "Keyword Research",
          "Competitor Analysis",
          "On-Page SEO",
          "Technical SEO",
          "Content Optimization",
          "Local SEO",
          "Link Building",
          "SEO Audits",
          "Performance Tracking",
        ],
        closingText:
          "Coordinated technical and content improvements support sustainable organic discovery and qualified inquiries.",
        inlineLink: {
          prefix: "Explore dedicated organic search capabilities on our ",
          label: "SEO Services in Panchkula",
          href: "/seo-services-panchkula/",
          suffix: " and SEO Packages pages.",
        },
      },
      {
        heading: "Local SEO Services",
        intro:
          "Nearby buyers regularly search on Google Maps and local search before contacting a provider. Our local SEO services in Panchkula improve visibility across regional and city-specific searches.",
        listHeading: "Our Local SEO solutions include:",
        bullets: [
          "Google Business Profile Optimization",
          "Local Citation Building",
          "Review Management",
          "Location-Based Keyword Targeting",
          "Local Link Building",
          "Local Content Marketing",
        ],
        closingText:
          "Whether you serve customers in Panchkula, Chandigarh, Mohali, Zirakpur, or surrounding markets, local SEO strengthens map pack and local search presence.",
      },
      {
        heading: "Google Ads Management",
        intro:
          "Paid search connects your business with active buyers at the exact moment they search. Our Google Ads management in Panchkula focuses on keyword relevance, landing page clarity, and inquiry tracking.",
        listHeading: "Our Google Ads services include:",
        bullets: [
          "Search Ads",
          "Display Ads",
          "Shopping Ads",
          "YouTube Ads",
          "Remarketing Campaigns",
          "Conversion Tracking",
          "Landing Page Optimization",
        ],
        closingText:
          "Continuous bid refinement, negative keyword pruning, and ad testing keep campaigns aligned with cost-per-lead priorities.",
        inlineLink: {
          prefix: "Compare paid advertising plans on our ",
          label: "PPC Packages",
          href: "/ppc-packages/",
          suffix: " page.",
        },
      },
      {
        heading: "Social Media Marketing",
        intro:
          "Active social profiles help businesses engage communities, showcase brand personality, and stay top of mind. Our social media marketing in Panchkula coordinates calendars, visuals, and audience engagement.",
        listHeading: "Our social media marketing services include:",
        bullets: [
          "Facebook Marketing",
          "Instagram Marketing",
          "LinkedIn Marketing",
          "YouTube Marketing",
          "Twitter (X) Marketing",
          "Content Creation",
          "Reel Creation",
          "Social Media Advertising",
          "Community Management",
        ],
        closingText:
          "Consistent organic social publishing supports brand recall, trust, and audience interaction.",
      },
      {
        heading: "Social Media Advertising",
        intro:
          "Targeted paid social campaigns expand reach across demographics, interests, and retargeting lists to support brand discovery and inquiries.",
        listHeading: "Our social media advertising services include:",
        bullets: [
          "Meta Ads Management",
          "Lead Generation Campaigns",
          "Brand Awareness Campaigns",
          "Conversion Campaigns",
          "Remarketing Campaigns",
          "Audience Targeting",
          "Ad Creative Development",
          "Performance Reporting",
        ],
        closingText:
          "Audience segmentation and tailored ad creatives help route interested buyers toward inquiry forms or landing pages.",
        inlineLink: {
          prefix: "Explore dedicated campaign funnels via our ",
          label: "Lead Generation Services in Panchkula",
          href: "/lead-generation-services-in-panchkula/",
          suffix: ".",
        },
      },
      {
        heading: "Content Marketing",
        intro:
          "Useful, clear content builds authority, answers customer questions, and strengthens organic and paid funnel performance.",
        listHeading: "Our content marketing services include:",
        bullets: [
          "Blog Writing",
          "Website Content Writing",
          "SEO Content Creation",
          "Industry Articles",
          "Landing Page Content",
          "Product Descriptions",
          "Press Releases",
          "Email Content",
        ],
        closingText:
          "Structured content marketing services support both search rankings and buyer trust.",
      },
      {
        heading: "Website Design and Development",
        intro:
          "Your website serves as the digital foundation for all campaigns. Our website design and development in Panchkula creates fast, mobile-friendly websites structured for clear user journeys.",
        listHeading: "Our web development services include:",
        bullets: [
          "Business Websites",
          "Corporate Websites",
          "eCommerce Websites",
          "Landing Pages",
          "Custom Web Development",
          "WordPress Development",
          "Website Redesign",
          "Website Maintenance",
        ],
        closingText:
          "Clean layouts and responsive engineering support SEO health and higher campaign conversion potential.",
        inlineLink: {
          prefix: "Review development capabilities on our ",
          label: "Web Development Services in Panchkula",
          href: "/webdevelopment-services-in-panchkula/",
          suffix: " and Website Development Packages pages.",
        },
      },
      {
        heading: "Conversion Rate Optimization (CRO)",
        intro:
          "Generating clicks is only half the work; helping visitors take meaningful action turns existing traffic into genuine inquiries.",
        listHeading: "Our CRO services include:",
        bullets: [
          "Landing Page Optimization",
          "User Experience Analysis",
          "A/B Testing",
          "Call-to-Action Optimization",
          "Funnel Optimization",
          "Heatmap Analysis",
          "Conversion Tracking",
        ],
        closingText:
          "Refining page structure, form friction, and messaging improves marketing efficiency across channels.",
      },
      {
        heading: "Online Reputation Management",
        intro:
          "Reviews and search perception strongly shape buyer confidence before an inquiry is ever made.",
        listHeading: "Our reputation management services include:",
        bullets: [
          "Review Monitoring",
          "Review Generation",
          "Reputation Repair",
          "Brand Monitoring",
          "Customer Feedback Management",
        ],
        closingText:
          "Consistent feedback management reinforces credibility across local search and social channels.",
      },
      {
        heading: "Email Marketing",
        intro:
          "Direct email outreach keeps prospects and past clients informed through structured updates and lifecycle messaging.",
        listHeading: "Our email marketing services include:",
        bullets: [
          "Email Campaign Design",
          "Automation Workflows",
          "Newsletter Marketing",
          "Customer Retention Campaigns",
          "Promotional Campaigns",
          "Performance Tracking",
        ],
        closingText:
          "Thoughtful email communication supports ongoing customer retention and repeat business opportunities.",
      },
    ] satisfies readonly DmServiceBlock[],
  },
  promoCallouts: {
    customStrategy: {
      id: "dm-promo-strategy",
      heading: "Need a customized marketing strategy for your business?",
      cta: {
        label: "Talk to Experts",
        href: "/contact-us/",
      },
    } satisfies DmPromoCallout,
    leadMachine: {
      id: "dm-promo-leads",
      heading: "Let's turn your website into a lead-generating machine",
      cta: {
        label: "Get More Leads",
        href: "/contact-us/",
      },
    } satisfies DmPromoCallout,
    digitalGrowth: {
      id: "dm-promo-growth",
      heading: "Looking for measurable digital growth?",
      cta: {
        label: "Book Free Strategy Call",
        href: "/contact-us/",
      },
    } satisfies DmPromoCallout,
  },
  pricingPlans: {
    heading: "Our Digital Marketing Pricing Plans",
    intro:
      "Compare our core digital marketing packages in Panchkula structured for startups, growing local brands, and established enterprises:",
    rows: [
      {
        packageName: "Starter",
        monthlyPrice: "Starts from ₹33,590/month",
        bestFor: "Startups & Local Businesses",
      },
      {
        packageName: "Growth",
        monthlyPrice: "Starts from ₹46,680/month",
        bestFor: "Small & Growing Businesses",
      },
      {
        packageName: "Business Pro",
        monthlyPrice: "Starts from ₹66,660/month",
        bestFor: "Established Businesses & High-Growth Companies",
        highlighted: true,
      },
      {
        packageName: "Enterprise",
        monthlyPrice: "Custom Pricing",
        bestFor: "Large Businesses, Multi-location Brands & Enterprises",
      },
    ] satisfies readonly DmPricingRow[],
    cta: {
      label: "View Complete Digital Marketing Packages",
      href: "/digital-marketing-packages/",
    } satisfies CtaLink,
  },
  industries: {
    heading: "Industries We Serve",
    intro:
      "RaGa Advertisers delivers tailored digital marketing services in Panchkula across diverse B2B and B2C sectors:",
    items: [
      "Healthcare",
      "Education",
      "Real Estate",
      "Manufacturing",
      "Hospitality",
      "Retail",
      "eCommerce",
      "Travel & Tourism",
      "Automotive",
      "Finance",
      "Technology",
      "Professional Services",
    ],
    closingNote:
      "Cross-industry execution enables our strategists to align keywords, creative messaging, and inquiry funnels with your specific customer journey.",
  },
  process: {
    heading: "Our Digital Marketing Process",
    steps: [
      {
        heading: "Business Analysis",
        description:
          "We review your business objectives, target buyer profiles, local competitors, and current digital footprint to build an actionable foundation.",
      },
      {
        heading: "Strategy Development",
        description:
          "Our digital marketing experts develop a tailored roadmap combining keyword research, channel prioritization, and audience segmentation.",
      },
      {
        heading: "Campaign Execution",
        description:
          "We launch coordinated SEO, Google Ads, Meta Ads, social media, content, and website enhancements to maximize reach and inquiry potential.",
      },
      {
        heading: "Performance Monitoring",
        description:
          "Campaigns are tracked via analytics and conversion attribution to evaluate traffic quality, ad engagement, and lead volume.",
      },
      {
        heading: "Optimization",
        description:
          "Using live campaign insights, we continuously refine keyword targeting, creatives, landing pages, and bid allocations.",
      },
      {
        heading: "Reporting",
        description:
          "Clear reporting keeps you updated on traffic trends, keyword visibility, leads generated, and overall campaign progress.",
      },
    ] satisfies readonly DmProcessOrBenefitItem[],
  },
  benefits: {
    heading: "Benefits of Choosing RaGa Advertisers",
    items: [
      {
        heading: "Experienced Team",
        description:
          "Dedicated SEO specialists, content writers, web developers, paid media managers, and strategists collaborating on your growth.",
      },
      {
        heading: "Customized Strategies",
        description:
          "Campaign plans built specifically around your market competition, audience behavior, and growth priorities.",
      },
      {
        heading: "Transparent Reporting",
        description:
          "Clear visibility into website traffic trends, inquiry counts, keyword progress, and campaign activity.",
      },
      {
        heading: "Result-Oriented Approach",
        description:
          "Focused execution prioritizing relevant search visibility, qualified inquiries, and practical return on investment.",
      },
      {
        heading: "Affordable Solutions",
        description:
          "Structured monthly packages accommodating startups, local SMEs, and multi-location brands.",
      },
      {
        heading: "Comprehensive Services",
        description:
          "SEO, Google Ads, social media marketing, content, branding, and website development coordinated under one roof.",
      },
    ] satisfies readonly DmProcessOrBenefitItem[],
  },
  whyTrust: {
    heading: "Why Businesses in Panchkula Trust RaGa Advertisers",
    paragraphs: [
      "Panchkula and the wider Tricity region (Chandigarh and Mohali) represent a dynamic commercial hub where businesses face steady competition across search and social channels.",
      "Organizations increasingly rely on integrated services—SEO, social media marketing, Google Ads, conversion-focused web development, and content—to capture online demand consistently.",
    ],
    listHeading: "Whether your priority is to build:",
    bullets: [
      "More Website Traffic",
      "Higher Google Rankings",
      "Better Social Media Engagement",
      "Increased Lead Generation",
      "Improved Conversion Rates",
      "Stronger Brand Awareness",
      "Greater Revenue Growth",
    ],
    closingNote:
      "Our team pairs digital strategy, technical skills, and consistent communication to turn marketing priorities into tangible execution.",
  },
  partnerClosing: {
    heading: "Partner with the Best Digital Marketing Company in Panchkula",
    paragraphs: [
      "Digital momentum comes from combining sound strategy, quality creative work, and disciplined measurement. At RaGa Advertisers, we coordinate innovation, messaging, and performance marketing to strengthen your digital presence.",
      "From organic search and paid media to website development and lead generation, our solutions are designed around practical business objectives.",
      "If you are searching for the best digital marketing company in Panchkula focused on transparency, accountability, and sustainable growth, connect with RaGa Advertisers to plan your next campaign.",
    ],
    inlineLink: {
      prefix: "Strengthen your positioning alongside campaigns with our ",
      label: "Brand Consulting Services in Panchkula",
      href: "/brand-consulting-company-panchkula/",
      suffix: ".",
    },
  },
  sidebar: {
    heading: "Related Services",
    allServicesCta: {
      label: "Explore All Services",
      href: "/service/",
    } satisfies CtaLink,
    items: [
      { label: "Media Planning/Media Distribution" },
      { label: "CRM Solutions" },
      {
        label: "Custom Software Development",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "UI/UX Design",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "Application Deployment and Maintenance",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "Cross Platform App Development",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "(CMS) Content Management Systems",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "(SEO) Search Engine Optimization",
        href: "/seo-services-panchkula/",
      },
      {
        label: "(PPC) Pay-per-click Advertising Solution",
        href: "/ppc-packages/",
      },
      { label: "Content Marketing" },
      { label: "Social Media Marketing" },
      { label: "Email Campaigns" },
      { label: "Influencer Marketing" },
      {
        label: "Brand Consulting",
        href: "/brand-consulting-company-panchkula/",
      },
      { label: "ERP Solutions" },
      { label: "Copy Writing" },
      { label: "Video Production" },
      { label: "Collateral Designs" },
      {
        label: "Corporate/Professional Photoshoots",
        href: "/photography-service-in-panchkula/",
      },
      {
        label: "Products Photography",
        href: "/photography-service-in-panchkula/",
      },
      { label: "Crisis Communication" },
      { label: "Social Media PR" },
      { label: "Events Planning & Management" },
      { label: "Voiceover Services" },
      { label: "Email Marketing" },
      {
        label: "Lead Generation Funnels",
        href: "/lead-generation-services-in-panchkula/",
      },
      { label: "Fintech Application & Software Solutions" },
    ] satisfies readonly DmRelatedServiceItem[],
  },
  enquiry: {
    bannerHeading: "We're Ready. Are You?",
    bannerDescription:
      "Partner with RaGa Advertisers for integrated digital marketing services in Panchkula—covering SEO, Google Ads, Meta Ads, social media marketing, and website development built around your business growth.",
    appointmentCta: {
      label: "Book an Appointment today!",
      href: "/contact-us/",
    } satisfies CtaLink,
    headOffice: {
      heading: "Head Office",
      intro:
        "Ready to embark on your digital marketing journey with RaGa Advertisers? We'd love to hear from you!",
      businessName: "RaGa Advertisers Pvt. Ltd.",
      phoneDisplay: siteConfig.contact.primaryPhone,
      phoneHref: "tel:+919115591312",
      email: siteConfig.contact.email,
      emailHref: siteConfig.contact.emailHref,
      address:
        "RaGa Advertisers Pvt. Ltd., SCO 81, Sector 12, Panchkula, Haryana 134112",
      hoursHeading: "Opening Hours",
      hours: [
        { days: "Monday - Saturday", time: "10:00 AM - 6:30 PM" },
        { days: "Sunday", time: "Closed" },
      ],
    },
    form: {
      heading: "Get in touch!",
      fields: {
        name: {
          label: "Name",
          placeholder: "Name *",
        },
        email: {
          label: "Email Address",
          placeholder: "Email Address *",
        },
        phone: {
          label: "Phone",
          placeholder: "Phone *",
        },
        subject: {
          label: "Subject",
          placeholder: "Subject *",
        },
        message: {
          label: "How can we help you? Feel free to get in touch!",
          placeholder: "How can we help you? Feel free to get in touch! *",
        },
      },
      submitLabel: "Submit",
    },
  },
  letsTalk: {
    eyebrow: "We develop digital future",
    heading: "Let's Talk?",
    phoneDisplay: siteConfig.contact.primaryPhone,
    phoneHref: "tel:+919115591312",
    cta: {
      label: "Make an enquiry",
      href: "/contact-us/",
    } satisfies CtaLink,
    backgroundImage: {
      src: "/images/hero/lets-talk-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  faq: {
    heading: "Frequently Asked Questions (FAQs)",
    items: [
      {
        question:
          "Why should I hire a Digital Marketing Company in Panchkula for my business?",
        answer:
          "Hiring a professional digital marketing company in Panchkula helps your business strengthen online visibility, reach targeted buyers, generate qualified inquiries, and support sustainable growth. Experienced specialists coordinate SEO, Google Ads, social media marketing, and content strategies tailored to your market.",
      },
      {
        question:
          "What digital marketing services does RaGa Advertisers offer in Panchkula?",
        answer:
          "RaGa Advertisers provides a comprehensive range of digital marketing services in Panchkula, including Search Engine Optimization (SEO), Local SEO services, Google Ads management, social media marketing and advertising, content marketing, website design and development, online reputation management, email marketing, and conversion rate optimization (CRO).",
      },
      {
        question: "How long does it take to see results from digital marketing?",
        answer:
          "Timelines vary by channel and competition. Paid campaigns such as Google Ads and Meta advertising can start driving targeted traffic and inquiries shortly after launch, while SEO typically builds momentum progressively over 3–6 months. Combining organic and paid channels balances immediate and long-term visibility.",
      },
      {
        question:
          "Can digital marketing help local businesses in Panchkula attract more customers?",
        answer:
          "Yes. Local SEO and Google Business Profile optimization help local businesses appear in map and location-based searches, increasing visibility among nearby customers searching across Panchkula, Chandigarh, Mohali, and surrounding areas.",
      },
      {
        question:
          "Why choose RaGa Advertisers as your Digital Marketing Company in Panchkula?",
        answer:
          "RaGa Advertisers combines 12+ years of industry experience, customized campaign planning, transparent reporting, and multi-channel execution to help businesses build stronger online visibility, capture qualified leads, and improve digital conversions.",
      },
    ] satisfies readonly HomepageFaqItem[],
  },
} as const;
