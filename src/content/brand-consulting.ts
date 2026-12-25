import type { HomepageFaqItem } from "@/content/home";
import { siteConfig } from "@/content/site";
import { SITE_URL } from "@/lib/constants";
import type { CtaLink, ImageAsset } from "@/types/content";

export interface BrandConsultingFeatureItem {
  label: string;
  description: string;
}

export interface BrandConsultingServiceBlock {
  id: string;
  heading: string;
  image: ImageAsset;
  intro: string;
  servicesHeading: string;
  services: readonly BrandConsultingFeatureItem[];
}

export interface BrandConsultingRelatedServiceItem {
  label: string;
  href?: string;
}

export const brandConsultingSeo = {
  title: "Best Brand Consulting Company in Panchkula for Businesses",
  description:
    "Raga Advertisers delivers impactful brand consulting in Panchkula, helping businesses build strong identities and drive long-term growth.",
  canonicalPath: "/brand-consulting-company-panchkula/",
  openGraph: {
    title: "Best Brand Consulting Company in Panchkula for Businesses",
    description:
      "Raga Advertisers delivers impactful brand consulting in Panchkula, helping businesses build strong identities and drive long-term growth.",
    url: `${SITE_URL}/brand-consulting-company-panchkula/`,
    type: "website" as const,
  },
  ogImage: {
    url: `${SITE_URL}/images/brand-consulting/brand-messaging-panchkula.webp`,
    width: 1200,
    height: 675,
    alt: "Brand consulting and messaging services in Panchkula by Raga Advertisers",
  },
} as const;

export const brandConsultingSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/brand-consulting-company-panchkula/#webpage`,
      url: `${SITE_URL}/brand-consulting-company-panchkula/`,
      name: brandConsultingSeo.title,
      description: brandConsultingSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/brand-consulting-company-panchkula/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/brand-consulting-company-panchkula/#primaryimage`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/brand-consulting-company-panchkula/#service`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/brand-consulting-company-panchkula/#primaryimage`,
      inLanguage: "en-US",
      url: brandConsultingSeo.ogImage.url,
      contentUrl: brandConsultingSeo.ogImage.url,
      width: brandConsultingSeo.ogImage.width,
      height: brandConsultingSeo.ogImage.height,
      caption:
        "Brand consulting, strategy, identity, messaging, and positioning services in Panchkula by Raga Advertisers",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/brand-consulting-company-panchkula/#breadcrumb`,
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
          name: "Brand Consulting",
          item: `${SITE_URL}/brand-consulting-company-panchkula/`,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/brand-consulting-company-panchkula/#service`,
      name: "Brand Consulting Company in Panchkula",
      serviceType: "Brand Consulting Services",
      description: brandConsultingSeo.description,
      url: `${SITE_URL}/brand-consulting-company-panchkula/`,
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

export const brandConsultingContent = {
  hero: {
    heading: "Brand Consulting Company in Panchkula",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Brand Consulting",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  intro: {
    heading: "Best Brand Consulting Company in Panchkula",
    paragraphs: [
      "At Raga Advertisers, we offer comprehensive brand consulting services in Panchkula to help businesses build strong, recognizable brands. As a dedicated branding agency in Panchkula, our experienced team partners with you to shape a clear brand strategy, visual identity, messaging, and market positioning that set your business apart.",
      "Whether you are an emerging venture looking for a brand strategy consultant in Panchkula or an established organization seeking structured brand development services in Panchkula, we align our consulting work with your audience and business goals.",
    ],
    cta: {
      label: "Talk to an Expert Now!",
      href: "/contact-us/",
    } satisfies CtaLink,
  },
  services: [
    {
      id: "brand-strategy",
      heading: "Brand Strategy Services in Panchkula",
      image: {
        src: "/images/brand-consulting/brand-strategy-panchkula.webp",
        alt: "Brand strategy consulting services in Panchkula.",
        width: 1024,
        height: 519,
      },
      intro:
        "As a brand strategy consultant in Panchkula, we help businesses build a clear, actionable brand strategy that supports lasting growth. A well-defined brand foundation is essential for standing out, and our brand consulting services in Panchkula ensure your brand connects meaningfully with your target audience.",
      servicesHeading: "Our Brand Strategy Services:",
      services: [
        {
          label: "Brand Vision and Mission",
          description:
            "Define your company's core purpose, values, and long-term direction.",
        },
        {
          label: "Brand Positioning",
          description:
            "Identify your unique selling proposition and clearly define your target market.",
        },
        {
          label: "Brand Messaging",
          description:
            "Develop a consistent brand voice and communication framework.",
        },
        {
          label: "Brand Identity",
          description:
            "Create a cohesive visual identity, including logo design, color palette, and typography.",
        },
        {
          label: "Brand Guidelines",
          description:
            "Compile comprehensive brand guidelines to maintain visual and verbal consistency across all channels.",
        },
      ],
    },
    {
      id: "brand-identity",
      heading: "Brand Identity Consulting Services in Panchkula",
      image: {
        src: "/images/brand-consulting/brand-identity-panchkula.webp",
        alt: "Brand identity consulting services in Panchkula.",
        width: 492,
        height: 341,
      },
      intro:
        "A cohesive and memorable visual identity is key to building customer trust, recognition, and loyalty. Through our brand identity consulting services in Panchkula, Raga Advertisers designs distinct identity systems tailored to reflect your business values and stand out across digital and print touchpoints.",
      servicesHeading: "Our Brand Identity Services:",
      services: [
        {
          label: "Logo Design",
          description:
            "Design a distinct, memorable logo that reflects your brand's personality and values.",
        },
        {
          label: "Visual Identity Alignment",
          description:
            "Translate your unique selling proposition and target audience insights into unified visual standards.",
        },
        {
          label: "Color Palette",
          description:
            "Select a strategic color palette that conveys the right tone and strengthens brand recall.",
        },
        {
          label: "Typography",
          description:
            "Choose legible, balanced typefaces that reinforce your brand's aesthetic across platforms.",
        },
        {
          label: "Brand Guidelines",
          description:
            "Deliver comprehensive brand guidelines so every marketing asset remains visually consistent.",
        },
      ],
    },
    {
      id: "brand-messaging",
      heading: "Brand Messaging Services in Panchkula",
      image: {
        src: "/images/brand-consulting/brand-messaging-panchkula.webp",
        alt: "Brand messaging services in Panchkula.",
        width: 1200,
        height: 675,
      },
      intro:
        "Clear, purposeful messaging helps turn first-time visitors into loyal customers. Our brand development services in Panchkula help craft authentic narratives and value propositions that speak directly to your audience's needs across campaigns, websites, and sales collateral.",
      servicesHeading: "Our Brand Messaging Services:",
      services: [
        {
          label: "Brand Story",
          description:
            "Articulate a compelling brand narrative that communicates your purpose and connects with your audience.",
        },
        {
          label: "Key Messaging",
          description:
            "Define your core value pillars and audience-specific talking points.",
        },
        {
          label: "Tagline Creation",
          description:
            "Develop a concise, memorable tagline that captures what your brand stands for.",
        },
        {
          label: "Content Creation",
          description:
            "Craft consistent website copy, articles, and social media communication aligned with your brand voice.",
        },
      ],
    },
    {
      id: "brand-positioning",
      heading: "Brand Positioning Services in Panchkula",
      image: {
        src: "/images/brand-consulting/brand-positioning-panchkula.webp",
        alt: "Brand positioning services in Panchkula.",
        width: 1200,
        height: 686,
      },
      intro:
        "Defining where your brand sits in the market is essential for differentiating it from competitors. As a brand consulting company in Panchkula, Raga Advertisers provides structured brand positioning services in Panchkula to clarify your competitive advantage and strengthen customer perception.",
      servicesHeading: "Our Brand Positioning Services:",
      services: [
        {
          label: "Competitive Analysis",
          description:
            "Evaluate competitor strengths, market gaps, and category conventions.",
        },
        {
          label: "Target Audience Identification",
          description:
            "Profile your ideal customer segments and understand their decision drivers and preferences.",
        },
        {
          label: "Unique Selling Proposition (USP)",
          description:
            "Define a clear, credible USP that distinguishes your offering from alternatives.",
        },
        {
          label: "Brand Positioning Statement",
          description:
            "Craft a focused positioning statement that anchors internal strategy and external marketing.",
        },
      ],
    },
  ] satisfies readonly BrandConsultingServiceBlock[],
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
        href: "/digital-marketing-company-in-panchkula/",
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
      { label: "Brand Consulting" },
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
      {
        label: "Lead Generation Funnels",
        href: "/lead-generation-services-in-panchkula/",
      },
      { label: "Fintech Application & Software Solutions" },
    ] satisfies readonly BrandConsultingRelatedServiceItem[],
  },
  enquiry: {
    bannerHeading: "We're Ready. Are You?",
    bannerDescription:
      "From brand strategy, identity design, and messaging to web development and digital marketing, Raga Advertisers helps businesses in Panchkula build consistent brands that support lasting growth.",
    appointmentCta: {
      label: "Book an Appointment",
      href: "/contact-us/",
    } satisfies CtaLink,
    headOffice: {
      heading: "Head Office",
      intro:
        "Ready to strengthen your brand with Raga Advertisers? We'd love to hear from you!",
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
        question: "What is brand consulting, and why is it important?",
        answer:
          "Brand consulting is a strategic process that helps businesses develop and strengthen their brand identity. It involves analyzing your target audience, defining your brand's unique value proposition, and creating a consistent brand experience across all touchpoints.",
      },
      {
        question: "How does brand consulting help my business?",
        answer:
          "Brand consulting helps your business increase brand awareness, attract and retain customers, build brand loyalty, improve brand reputation, and support long-term sales and revenue growth.",
      },
      {
        question: "What is the brand consulting process like?",
        answer:
          "Our brand consulting process typically moves through five structured stages: brand audit, brand strategy development, brand identity creation, brand messaging and storytelling, and brand implementation and management.",
      },
      {
        question: "How long does a brand consulting project take?",
        answer:
          "The duration of a brand consulting project can vary depending on the scope and complexity of the engagement. Most projects take between 2–6 months depending on specific business requirements.",
      },
      {
        question: "How much does brand consulting cost?",
        answer:
          "The cost of brand consulting services depends on the project scope and required deliverables. Contact Raga Advertisers to discuss tailored options suited to your business needs.",
      },
    ] satisfies readonly HomepageFaqItem[],
  },
} as const;
