import type { HomepageFaqItem } from "@/content/home";
import { siteConfig } from "@/content/site";
import { SITE_URL } from "@/lib/constants";
import type { CtaLink, ImageAsset } from "@/types/content";

export interface LeadGenRichTextSegment {
  text: string;
  href?: string;
}

export interface LeadGenSubsection {
  heading: string;
  paragraphs?: readonly string[];
  listHeading?: string;
  bullets?: readonly string[];
  closingText?: string;
  inlineLink?: {
    prefix: string;
    label: string;
    href: string;
    suffix: string;
  };
}

export interface LeadGenPricingRow {
  packageName: string;
  monthlyFee: string;
  bestFor: string;
}

export interface LeadGenPromoCallout {
  id: string;
  heading: string;
  cta: CtaLink;
}

export interface LeadGenRelatedServiceItem {
  label: string;
  href?: string;
}

export const leadGenerationSeo = {
  title: "Lead Generation Services in Panchkula | Raga Advertisers",
  description:
    "Get quality leads with Raga Advertisers in Panchkula through SEO, Google Ads, social media marketing, and performance marketing services.",
  canonicalPath: "/lead-generation-services-in-panchkula/",
  openGraph: {
    title: "Lead Generation Services in Panchkula | Raga Advertisers",
    description:
      "Get quality leads with Raga Advertisers in Panchkula through SEO, Google Ads, social media marketing, and performance marketing services.",
    url: `${SITE_URL}/lead-generation-services-in-panchkula/`,
    type: "website" as const,
  },
  ogImage: {
    url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
    width: 1600,
    height: 900,
    alt: "Raga Advertisers digital marketing and lead generation team workspace in Panchkula",
  },
} as const;

export const leadGenerationSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/lead-generation-services-in-panchkula/#webpage`,
      url: `${SITE_URL}/lead-generation-services-in-panchkula/`,
      name: leadGenerationSeo.title,
      description: leadGenerationSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/lead-generation-services-in-panchkula/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/lead-generation-services-in-panchkula/#primaryimage`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/lead-generation-services-in-panchkula/#service`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/lead-generation-services-in-panchkula/#primaryimage`,
      inLanguage: "en-US",
      url: leadGenerationSeo.ogImage.url,
      contentUrl: leadGenerationSeo.ogImage.url,
      width: leadGenerationSeo.ogImage.width,
      height: leadGenerationSeo.ogImage.height,
      caption:
        "Lead generation, Google Ads, SEO, and performance marketing services in Panchkula by Raga Advertisers",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/lead-generation-services-in-panchkula/#breadcrumb`,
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
          name: "Lead Generation Services",
          item: `${SITE_URL}/lead-generation-services-in-panchkula/`,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/lead-generation-services-in-panchkula/#service`,
      name: "Lead Generation Services in Panchkula",
      serviceType: "Lead Generation Services",
      description: leadGenerationSeo.description,
      url: `${SITE_URL}/lead-generation-services-in-panchkula/`,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: {
        "@type": "City",
        name: "Panchkula",
      },
    },
  ],
};

export const leadGenerationContent = {
  hero: {
    heading: "Lead Generation Services in Panchkula",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Lead Generation Services",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  intro: {
    heading: "Lead Generation Services in Panchkula – Raga Advertisers",
    paragraphs: [
      [
        {
          text: "In today's competitive digital market, businesses need more than online visibility—they need qualified prospects, genuine inquiries, and consistent sales opportunities. As a dedicated ",
        },
        { text: "lead generation company in Panchkula" },
        {
          text: ", Raga Advertisers delivers structured online lead generation services and ",
        },
        {
          text: "digital marketing services in Panchkula",
          href: "/digital-marketing-company-in-panchkula/",
        },
        {
          text: " designed to attract high-intent buyers and strengthen conversion pipelines.",
        },
      ],
      [
        {
          text: "Whether you are a B2B enterprise seeking B2B lead generation services, a healthcare provider, an educational institute, a real estate developer, or a growing local business, our performance marketing services in Panchkula help connect your brand with the right audience at the right stage of the buying journey.",
        },
      ],
    ] satisfies readonly (readonly LeadGenRichTextSegment[])[],
    cta: {
      label: "Let's Talk Paid Ads",
      href: "/contact-us/",
    } satisfies CtaLink,
  },
  whatAreLeads: {
    heading: "What Are Lead Generation Services?",
    paragraphs: [
      "Lead generation is the process of attracting potential customers who have genuine interest in your products or services and converting their attention into inquiries, consultations, or sales conversations. Effective campaigns focus on capturing users with clear commercial intent rather than merely chasing vanity traffic.",
      "At Raga Advertisers, we help businesses in Panchkula build dependable inquiry pipelines using targeted advertising, landing page optimization, search engine visibility, social media campaigns, and structured conversion tracking.",
    ],
    listHeading: "Our core objectives:",
    bullets: [
      "Generate qualified, high-intent inquiries",
      "Improve cost-per-lead efficiency",
      "Strengthen landing page conversion rates",
      "Align paid and organic channels for measurable ROI",
      "Support sustainable, long-term business growth",
    ],
  },
  whyPanchkulaNeedsLeads: {
    heading: "Why Businesses in Panchkula Need Lead Generation Services",
    paragraphs: [
      "Panchkula has grown into an active commercial and service hub across North India. From clinics and coaching institutes to real estate firms and technology companies, competition continues to intensify across industries where traditional outreach alone rarely provides consistent inquiry volume.",
      "Modern buyers research options on Google, evaluate credibility on websites, and compare businesses on social platforms before reaching out. Structured local lead generation services and online campaigns ensure your business appears when customers are actively searching.",
    ],
    listHeading: "Professional lead generation helps businesses:",
    bullets: [
      "Reach targeted buyers actively looking for solutions",
      "Increase local and regional search visibility",
      "Capture high-intent inquiries via optimized forms and calls",
      "Build brand credibility across digital channels",
      "Scale customer acquisition efficiently",
      "Track campaign performance with clear attribution",
    ],
    closingNote:
      "Without a focused strategy, advertising budgets often go toward broad clicks that rarely convert into qualified business conversations.",
  },
  whyChoose: {
    heading:
      "Why Choose Raga Advertisers for Lead Generation Services in Panchkula?",
    subsections: [
      {
        heading: "1. Customized Lead Generation Strategies",
        paragraphs: [
          "Every business operates with distinct margins, sales cycles, and buyer behavior. As a practical lead generation agency in Panchkula, Raga Advertisers builds tailored campaigns aligned with your industry, audience, and competitive landscape.",
        ],
        listHeading: "We evaluate:",
        bullets: [
          "Target customer demographics and intent",
          "Revenue goals and inquiry priorities",
          "Local and regional competitor positioning",
          "Geographic service boundaries",
          "Audience research and buying behavior",
          "Sales funnel handoff requirements",
        ],
      },
      {
        heading: "2. Quality Leads Instead of Random Traffic",
        paragraphs: [
          "High website traffic holds limited value if visitors never inquire or convert. Our campaigns prioritize qualified prospects demonstrating relevant purchase or consultation intent.",
        ],
        listHeading: "We apply:",
        bullets: [
          "Intent-driven keyword targeting",
          "Segmented audience lists",
          "Location-specific targeting across Panchkula and Tricity",
          "Behavioral signal filtering",
          "Retargeting sequences for high-intent visitors",
          "Landing page conversion optimization",
        ],
      },
      {
        heading: "3. Data-Driven Marketing Approach",
        paragraphs: [
          "Campaign decisions are guided by analytics, conversion tracking, and cost-per-lead insights across channels so budgets focus on what produces qualified inquiries.",
        ],
        listHeading: "Our data-driven methodology helps:",
        bullets: [
          "Reduce wasted ad spend on irrelevant searches",
          "Improve inquiry relevance for sales teams",
          "Refine ad creatives and form conversion rates",
          "Support clearer return on ad spend",
          "Scale winning ad groups and channels methodically",
        ],
      },
      {
        heading: "4. Expertise Across Multiple Industries",
        paragraphs: [
          "We support B2B and B2C businesses seeking online lead generation services across diverse verticals:",
        ],
        bullets: [
          "Healthcare clinics and hospitals",
          "Real estate developers and consultants",
          "Education and coaching institutes",
          "E-commerce and retail brands",
          "Finance and advisory firms",
          "Hospitality, fitness, and legal practices",
          "Startups and Panchkula local service providers",
        ],
      },
      {
        heading: "5. Complete Digital Marketing Support",
        paragraphs: [
          "Consistent lead generation depends on connected touchpoints—not isolated ad campaigns. We coordinate paid ads, search visibility, content, and conversion-focused web pages together.",
        ],
        bullets: [
          "Google Ads and PPC campaign management",
          "Meta Ads and social media lead generation",
          "Search engine optimization (SEO) and local search",
          "Website development and landing page optimization",
          "Content, video, WhatsApp, and email nurturing workflows",
          "Cohesive brand positioning and messaging",
        ],
        inlineLink: {
          prefix: "Looking for an integrated digital growth roadmap? Explore our ",
          label: "Digital Marketing Services in Panchkula",
          href: "/digital-marketing-company-in-panchkula/",
          suffix: " for multi-channel campaign coordination.",
        },
      },
    ] satisfies readonly LeadGenSubsection[],
  },
  process: {
    heading: "Our Lead Generation Process",
    steps: [
      {
        heading: "Step 1: Business Research and Competitor Analysis",
        paragraphs: [
          "We begin by reviewing your business model, ideal customer profile, competitors in Panchkula, and market positioning to identify the strongest channels for qualified leads.",
        ],
      },
      {
        heading: "Step 2: Audience Targeting",
        paragraphs: [
          "Accurate targeting prevents wasted budget. We define target personas based on:",
        ],
        bullets: [
          "Customer demographics and decision-maker roles",
          "Search intent and commercial keywords",
          "Geographic locations across Panchkula and nearby markets",
          "Pain points, service preferences, and buying triggers",
        ],
      },
      {
        heading: "Step 3: Campaign Planning",
        paragraphs: [
          "We structure channel mixes around where your buyers search and engage:",
        ],
        bullets: [
          "Google Search Ads and Display campaigns",
          "Meta Ads (Facebook and Instagram lead generation)",
          "SEO and Local Google Business Profile campaigns",
          "YouTube, LinkedIn B2B campaigns, and remarketing",
        ],
      },
      {
        heading: "Step 4: Landing Page Optimization",
        paragraphs: [
          "Ad clicks convert best on fast, clear landing pages built for inquiries. We refine page structure around clear calls to action, responsive mobile layouts, persuasive service copy, and trust signals.",
        ],
        inlineLink: {
          prefix: "Need dedicated high-converting service pages? Learn about our ",
          label: "Web Development Services in Panchkula",
          href: "/webdevelopment-services-in-panchkula/",
          suffix: ".",
        },
      },
      {
        heading: "Step 5: Lead Tracking and Optimization",
        paragraphs: [
          "Once live, campaigns undergo continuous monitoring to improve inquiry quality and efficiency:",
        ],
        bullets: [
          "Ad copy and creative testing",
          "Keyword pruning and negative keyword management",
          "Audience segment refinement",
          "Form, call, and conversion event tracking",
        ],
      },
    ] satisfies readonly LeadGenSubsection[],
  },
  pricingPlans: {
    heading: "Our PPC Pricing Plans",
    intro:
      "Compare our core PPC management plans for paid search and social lead generation campaigns in Panchkula:",
    rows: [
      {
        packageName: "Starter Lead Generation",
        monthlyFee: "Starts from ₹15,000/month",
        bestFor: "Startups & Small Businesses",
      },
      {
        packageName: "Growth Lead Generation",
        monthlyFee: "Starts from ₹24,000/month",
        bestFor: "Growing Businesses",
      },
      {
        packageName: "Professional Lead Generation",
        monthlyFee: "Starts from ₹33,000/month",
        bestFor: "Medium Businesses & eCommerce",
      },
      {
        packageName: "Enterprise Lead Generation",
        monthlyFee: "Starts from ₹51,000+/month",
        bestFor: "Large Businesses & Multi-location Brands",
      },
    ] satisfies readonly LeadGenPricingRow[],
    cta: {
      label: "View Detailed PPC Packages",
      href: "/ppc-packages/",
    } satisfies CtaLink,
  },
  googleAds: {
    heading: "Google Ads Lead Generation Services in Panchkula",
    paragraphs: [
      "Google Ads is one of the fastest ways to reach prospects actively searching for your products or services. Our Google Ads services in Panchkula and broader PPC services in Panchkula connect your brand with high-intent searchers ready to call or submit an inquiry.",
    ],
    listHeading: "Our Google Ads campaign capabilities include:",
    bullets: [
      "Google Search campaigns targeting high-intent buyer terms",
      "Display and remarketing campaigns for brand recall",
      "Performance Max and YouTube video ad campaigns",
      "Call-focused ads and location-based local search campaigns",
    ],
    secondaryHeading: "Campaign execution priorities:",
    secondaryBullets: [
      "High-converting commercial keyword research",
      "Audience layering and geographic filtering",
      "Structured conversion tracking for calls and forms",
      "Continuous cost-per-lead optimization",
    ],
    inlineLink: {
      prefix: "Explore transparent monthly retainers on our ",
      label: "PPC Packages",
      href: "/ppc-packages/",
      suffix: " page.",
    },
  },
  metaAds: {
    heading: "Social Media & Meta Ads Lead Generation Services",
    paragraphs: [
      "Social media platforms help businesses reach targeted buyer segments even before they actively search on Google. Through our Meta Ads and social media lead generation campaigns, Raga Advertisers builds scroll-stopping creatives and lead-form funnels engineered for qualified inquiries.",
    ],
    listHeading: "Our Meta Ads & social lead generation services cover:",
    bullets: [
      "Facebook Ads and Instagram Ads lead generation campaigns",
      "Native instant lead forms and landing-page conversion funnels",
      "LinkedIn Ads for targeted B2B lead generation services",
      "YouTube video advertising and short-form reel creatives",
      "Custom audience retargeting for website and social engagers",
    ],
    closingNote:
      "Targeted ad creatives paired with clear offers help turn social discovery into measurable consultation requests.",
  },
  promoCallouts: {
    socialStrategy: {
      id: "promo-social-strategy",
      heading:
        "Accelerate Qualified Inquiries with Targeted Lead Generation Campaigns",
      cta: {
        label: "Request a Strategy Call",
        href: "/contact-us/",
      },
    } satisfies LeadGenPromoCallout,
    industryFunnels: {
      id: "promo-industry-funnels",
      heading:
        "Capture High-Intent Inquiries with Structured Paid & Organic Funnels",
      cta: {
        label: "Speak With Our Team",
        href: "/contact-us/",
      },
    } satisfies LeadGenPromoCallout,
    launchCampaigns: {
      id: "promo-launch-campaigns",
      heading:
        "Launch Targeted Lead Generation Campaigns Built Around Your Goals",
      cta: {
        label: "Book an Appointment",
        href: "/contact-us/",
      },
    } satisfies LeadGenPromoCallout,
  },
  seoLeadGen: {
    heading: "SEO Lead Generation Services in Panchkula",
    paragraphs: [
      "Search Engine Optimization builds compounding organic visibility so buyers consistently discover your business when searching for solutions on Google.",
    ],
    listHeading: "Our SEO lead generation deliverables include:",
    bullets: [
      "Commercial keyword research and content planning",
      "On-page SEO and technical site health improvements",
      "Local SEO and Google Business Profile optimization",
      "Service-focused landing content and authority link building",
    ],
    secondaryHeading: "How SEO supports your lead pipeline:",
    secondaryBullets: [
      "Improves sustained organic visibility across search terms",
      "Attracts research-driven buyers with lower ongoing click dependency",
      "Strengthens domain credibility and conversion trust",
    ],
    inlineLink: {
      prefix: "Explore full organic search capabilities on our ",
      label: "SEO Services in Panchkula",
      href: "/seo-services-panchkula/",
      suffix: " page.",
    },
  },
  localLeadGen: {
    heading: "Local Lead Generation Services in Panchkula",
    paragraphs: [
      "Service-based businesses rely on nearby customers finding and trusting them quickly. Our local lead generation services help businesses capture neighborhood calls, direction requests, and consultation inquiries across Panchkula and the Tricity area.",
    ],
    listHeading: "We optimize:",
    bullets: [
      "Google Business Profile categories, services, and updates",
      "Local SEO landing pages for Panchkula search intent",
      "Location-targeted Google Ads and Meta radius campaigns",
      "Google Maps visibility and local citation accuracy",
    ],
  },
  industries: {
    realEstate: {
      heading: "Lead Generation for Real Estate Businesses",
      paragraphs: [
        "Property developers, builders, and real estate consultants require qualified buyer and investor inquiries rather than broad clicks. Raga Advertisers designs segmented digital campaigns tailored for residential, commercial, and plotted real estate projects.",
      ],
      listHeading: "Our real estate lead generation services include:",
      bullets: [
        "Project-specific search and display advertising campaigns",
        "Facebook and Instagram property lead-form funnels",
        "High-converting project landing pages",
        "Property walkthrough video ads and remarketing",
        "Location targeting for homebuyers and NRI investors",
      ],
    },
    healthcare: {
      heading: "Lead Generation for Healthcare Businesses",
      paragraphs: [
        "Patient acquisition relies heavily on trust, clarity, and accessible local search presence. We help hospitals, specialty clinics, dental practices, and diagnostic centers generate consistent patient appointment inquiries.",
      ],
      listHeading: "Our healthcare lead generation solutions include:",
      bullets: [
        "Local SEO for clinics, doctors, and healthcare centers",
        "High-intent Google Search appointment campaigns",
        "Educational social media campaigns for specialty treatments",
        "Mobile-friendly consultation and appointment funnels",
        "Google Business Profile optimization for patient discovery",
      ],
    },
    education: {
      heading: "Lead Generation for Educational Institutes",
      paragraphs: [
        "Schools, colleges, coaching centers, and skill academies depend on timely student and parent inquiries during key admission cycles. Our structured campaigns help institutions reach prospective learners effectively.",
      ],
      listHeading: "We offer:",
      bullets: [
        "Admission and enrollment search campaigns",
        "Meta Ads targeting students and parents by interests and location",
        "Course-focused landing pages and inquiry forms",
        "Video campaigns and remarketing across admission windows",
        "SEO services for academic program discovery",
      ],
    },
  },
  benefits: {
    heading: "Benefits of Professional Lead Generation Services",
    items: [
      {
        heading: "Increased Revenue Opportunities",
        paragraphs: [
          "Consistent qualified inquiries keep your sales pipeline active and give your team more genuine buyer conversations.",
        ],
      },
      {
        heading: "Better Marketing ROI",
        paragraphs: [
          "Performance-focused audience targeting and keyword filtering help reduce wasted clicks and improve budget efficiency.",
        ],
      },
      {
        heading: "Structured Business Growth",
        paragraphs: [
          "Dependable digital lead channels make it easier to plan sales capacity, expand services, and enter new local segments.",
        ],
      },
      {
        heading: "Improved Brand Visibility",
        paragraphs: [
          "Coordinated search and social campaigns strengthen brand recall among prospective buyers across Panchkula.",
        ],
        inlineLink: {
          prefix: "Pair performance campaigns with cohesive messaging via our ",
          label: "Brand Consulting Services in Panchkula",
          href: "/brand-consulting-company-panchkula/",
          suffix: ".",
        },
      },
      {
        heading: "Measurable Campaign Insights",
        paragraphs: [
          "Call, form, and campaign tracking clarify which channels and creatives generate qualified leads so campaigns improve continuously.",
        ],
      },
    ] satisfies readonly LeadGenSubsection[],
  },
  whyStandsOut: {
    heading: "Why Raga Advertisers Stands Out",
    paragraphs: [
      "At Raga Advertisers, we combine strategy, ad creatives, landing page design, and analytics to build reliable lead generation campaigns for businesses across Panchkula.",
    ],
    listHeading: "What sets our team apart:",
    bullets: [
      "Experienced Google Ads, Meta Ads, and SEO specialists",
      "Customized strategies built around your target buyers",
      "Balanced focus on lead quality alongside inquiry volume",
      "Transparent campaign tracking and clear reporting",
      "Industry familiarity across B2B, healthcare, real estate, and education",
      "End-to-end execution across creative, landing pages, and media",
    ],
    closingNote:
      "We focus on building practical, long-term client partnerships centered on clear communication and measurable business progress.",
  },
  futureTrends: {
    heading: "Future of Lead Generation in Panchkula",
    paragraphs: [
      "Digital lead generation continues moving toward sharper personalization, stronger landing experiences, and privacy-conscious data tracking. Businesses that combine clear positioning with disciplined performance marketing stay ahead as customer acquisition costs evolve.",
    ],
    listHeading: "Key trends shaping online lead generation:",
    bullets: [
      "Intent-based search and automated ad bidding strategies",
      "Hyper-local Panchkula and Tricity audience targeting",
      "Short-form video creative testing across Meta and YouTube",
      "Friction-free mobile forms and fast landing pages",
      "First-party lead data management and nurturing",
    ],
  },
  conclusion: {
    heading: "Conclusion",
    paragraphs: [
      "Consistent inquiry flow is essential for sustainable growth in today's competitive digital marketplace. Professional lead generation services in Panchkula empower businesses to connect with high-intent buyers, strengthen conversion funnels, and use marketing budgets purposefully.",
      "At Raga Advertisers, we bring together SEO, Google Ads, Meta Ads, local search optimization, and conversion-focused landing pages to support startups, local service brands, healthcare practices, educational institutes, real estate firms, and B2B organizations.",
      "Ready to strengthen your lead pipeline with a dedicated lead generation company in Panchkula? Connect with our team to plan campaigns tailored to your business goals.",
    ],
    cta: {
      label: "Book an Appointment",
      href: "/contact-us/",
    } satisfies CtaLink,
  },
  sidebar: {
    heading: "Related Services",
    allServicesCta: {
      label: "Explore All Services",
      href: "/service/",
    } satisfies CtaLink,
    items: [
      {
        label: "Media Planning/Media Distribution",
        href: "/digital-marketing-company-in-panchkula/",
      },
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
      {
        label: "Content Marketing",
        href: "/digital-marketing-company-in-panchkula/",
      },
      {
        label: "Social Media Marketing",
        href: "/digital-marketing-company-in-panchkula/",
      },
      {
        label: "Email Campaigns",
        href: "/digital-marketing-company-in-panchkula/",
      },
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
      {
        label: "Email Marketing",
        href: "/digital-marketing-company-in-panchkula/",
      },
      { label: "Lead Generation Funnels" },
      { label: "Fintech Application & Software Solutions" },
    ] satisfies readonly LeadGenRelatedServiceItem[],
  },
  enquiry: {
    bannerHeading: "We're Ready. Are You?",
    bannerDescription:
      "From Google Ads and Meta Ads to SEO, local lead generation, and conversion-ready websites, Raga Advertisers builds structured digital campaigns tailored to your inquiry goals.",
    appointmentCta: {
      label: "Book an Appointment",
      href: "/contact-us/",
    } satisfies CtaLink,
    headOffice: {
      heading: "Head Office",
      intro:
        "Ready to launch targeted lead generation campaigns with Raga Advertisers? We'd love to hear from you!",
      businessName: "Raga Advertisers Pvt. Ltd.",
      phoneDisplay: siteConfig.contact.primaryPhone,
      phoneHref: "tel:+919115591312",
      email: siteConfig.contact.email,
      emailHref: siteConfig.contact.emailHref,
      address:
        "Raga Advertisers Pvt. Ltd., SCO 81, Sector 12, Panchkula, Haryana 134112",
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
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "What are lead generation services?",
        answer:
          "Lead generation services help businesses attract potential customers who are genuinely interested in their products or services. Campaigns combine SEO, Google Ads services in Panchkula, Meta Ads, social media marketing, and landing page optimization to turn prospects into qualified inquiries.",
      },
      {
        question:
          "Why should I choose Raga Advertisers for lead generation services in Panchkula?",
        answer:
          "Raga Advertisers delivers customized online lead generation services designed around your target audience, service area, and inquiry goals. Our team aligns ad targeting, landing pages, and conversion tracking to improve lead relevance and marketing efficiency.",
      },
      {
        question:
          "Which industries can benefit from lead generation services in Panchkula?",
        answer:
          "A wide range of businesses benefit from lead generation services in Panchkula, including real estate developers, healthcare clinics and hospitals, educational institutes, finance, e-commerce, B2B organizations, and local service providers.",
      },
      {
        question:
          "How long does it take to see results from lead generation campaigns?",
        answer:
          "Timelines depend on the marketing channels selected and market competition. Paid search and social campaigns such as Google Ads and Meta Ads can begin generating inquiries quickly once live, whereas SEO builds sustained organic traffic progressively over time.",
      },
      {
        question:
          "Do you provide SEO and social media marketing along with lead generation services?",
        answer:
          "Yes. Raga Advertisers provides integrated digital marketing services in Panchkula, including SEO services, Google Ads management, Meta Ads, social media lead generation, website development, landing page optimization, and performance marketing.",
      },
    ] satisfies readonly HomepageFaqItem[],
  },
} as const;
