import { SITE_URL } from "@/lib/constants";
import type { ImageAsset } from "@/types/content";
import type { PricingPageConfig, PricingSeoConfig } from "@/types/pricing";

export const websiteDevelopmentSeo: PricingSeoConfig = {
  title: "Website Development Packages | Chandigarh | Raga Advertisers",
  description:
    "Explore website development packages in Chandigarh by Raga Advertisers. Get responsive, SEO-friendly business & eCommerce websites today!",
  canonicalPath: "/website-development-packages/",
  ogImage: {
    url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
    width: 1600,
    height: 900,
    alt: "Raga Advertisers digital studio workspace for website development packages in Chandigarh",
  },
};

export const websiteDevelopmentSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/website-development-packages/#webpage`,
      url: `${SITE_URL}/website-development-packages/`,
      name: websiteDevelopmentSeo.title,
      description: websiteDevelopmentSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/website-development-packages/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/website-development-packages/#primaryimage`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/website-development-packages/#primaryimage`,
      inLanguage: "en-US",
      url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      contentUrl: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      width: 1600,
      height: 900,
      caption: websiteDevelopmentSeo.ogImage.alt,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/website-development-packages/#breadcrumb`,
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
          name: "Website Development Packages",
          item: `${SITE_URL}/website-development-packages/`,
        },
      ],
    },
  ],
};

export const websiteDevelopmentContent: PricingPageConfig = {
  idPrefix: "web-dev",
  hero: {
    heading: "Website Development Packages",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Website Development Packages",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  intro: {
    heading: "Website Development Packages in Chandigarh",
    subheading: "Build a High-Performing Website That Grows Your Business",
    paragraphs: [
      "Professional Website Design & Development Solutions for Every Business",
      "Looking to build a website that not only looks great but also generates leads, drives sales, and strengthens your online presence? A professionally developed website is the foundation of every successful digital marketing strategy.",
      "As a dedicated website development company in Chandigarh, Raga Advertisers creates responsive, SEO-friendly, and conversion-focused websites tailored to your business goals. Whether you need a landing page, business website development, eCommerce website development, or a custom web application, our website development services in Chandigarh combine performance, security, and exceptional user experience.",
    ],
    tagline:
      "Launch a Faster Website. Create Better User Experiences. Grow Your Business Online.",
    ctaLabel: "Contact us",
    ctaHref: "/contact-us/",
  },
  packagesIntro: {
    heading: "Website Development Packages Designed for Every Business",
    paragraphs: [
      "Every business has unique goals, audiences, and functionality requirements. That’s why our website development packages are flexible and customized to suit businesses of every size.",
      "Whether you’re a startup looking for your first website, a growing business needing a lead-generation platform, or an enterprise requiring custom web development, we have the right solution for you.",
      "Our websites are built with modern technologies, responsive designs, SEO best practices, and scalable architecture to ensure long-term business growth.",
    ],
    plansHeading: "Our Website Development Pricing Plans",
  },
  summaryTable: {
    caption:
      "Summary of Raga Advertisers website development packages and starting prices",
    headers: ["Package", "Starting Price", "Best For"],
    rows: [
      {
        id: "single-page",
        packageName: "Single Page Website",
        pricePrefix: "Starts from",
        price: "₹12,000",
        bestFor: "Personal Brands, Landing Pages & Small Businesses",
      },
      {
        id: "basic-wordpress",
        packageName: "Basic WordPress Website",
        pricePrefix: "Starts from",
        price: "₹33,000",
        bestFor: "Startups & Small Businesses",
        highlighted: true,
      },
      {
        id: "business-website",
        packageName: "Business Website",
        pricePrefix: "Starts from",
        price: "₹66,000",
        bestFor: "Growing Businesses",
        highlighted: true,
      },
      {
        id: "ecommerce",
        packageName: "eCommerce Website",
        pricePrefix: "Starts from",
        price: "₹91,000 – ₹3,00,000",
        bestFor: "Online Stores & D2C Brands",
      },
      {
        id: "custom-development",
        packageName: "Custom Web Development",
        price: "As Per Requirement",
        bestFor: "Custom Business Solutions",
      },
    ],
  },
  comparisonTable: {
    ariaLabel: "Website development packages feature comparison table",
    caption:
      "Detailed comparison of Single Page, Basic WordPress, Business Website, eCommerce, and Custom Development packages",
    swipeHint: "Swipe horizontally to compare all five website package columns.",
    featureHeader: "Features",
    ctaRowLabel: "Get Started",
    columns: [
      {
        id: "single-page",
        label: "Single Page",
        cta: { label: "Get Started", href: "/contact-us/" },
      },
      {
        id: "basic-wordpress",
        label: "Basic WordPress",
        highlighted: true,
        cta: { label: "Most Popular", href: "/contact-us/" },
      },
      {
        id: "business-website",
        label: "Business Website",
        highlighted: true,
        cta: { label: "Best Value", href: "/contact-us/" },
      },
      {
        id: "ecommerce",
        label: "eCommerce",
        cta: { label: "Shop Now", href: "/contact-us/" },
      },
      {
        id: "custom-development",
        label: "Custom Development",
        cta: { label: "Contact Us", href: "/contact-us/" },
      },
    ],
    rows: [
      {
        feature: "Responsive Design",
        values: ["✔", "✔", "✔", "✔", "✔"],
      },
      {
        feature: "Custom UI/UX",
        values: ["✔", "✔", "✔", "✔", "✔"],
      },
      {
        feature: "CMS (WordPress)",
        values: ["—", "✔", "✔", "Optional", "Custom"],
      },
      {
        feature: "SEO Ready",
        values: ["✔", "✔", "✔", "✔", "✔"],
      },
      {
        feature: "Contact Form",
        values: ["✔", "✔", "✔", "✔", "✔"],
      },
      {
        feature: "WhatsApp Integration",
        values: ["✔", "✔", "✔", "✔", "✔"],
      },
      {
        feature: "Blog Module",
        values: ["—", "✔", "✔", "✔", "Optional"],
      },
      {
        feature: "Payment Gateway",
        values: ["—", "—", "—", "✔", "Custom"],
      },
      {
        feature: "Admin Panel",
        values: ["—", "✔", "✔", "✔", "✔"],
      },
      {
        feature: "API Integration",
        values: ["—", "—", "Optional", "Optional", "✔"],
      },
      {
        feature: "Speed Optimization",
        values: ["✔", "✔", "✔", "✔", "✔"],
      },
      {
        feature: "Security Setup",
        values: ["✔", "✔", "✔", "✔", "Advanced"],
      },
    ],
  },
  packageDetails: {
    heading: "What's Included in Our Website Development Packages?",
    intro:
      "Our website development packages are designed to help businesses establish a strong online presence with modern, responsive, and SEO-friendly websites. Whether you need a simple landing page, a business website, an online store, or a custom web application, we have a solution tailored to your business goals.",
    tiers: [
      {
        id: "single-page",
        title: "Single Page Website – Starts from ₹12,000",
        description:
          "Perfect for personal brands, startups, landing pages, and small businesses looking for a professional online presence.",
        includesHeading: "Includes:",
        features: [
          "Responsive Design",
          "Custom UI/UX Design",
          "Contact Form",
          "SEO-Friendly Structure",
          "WhatsApp Integration",
          "Speed Optimization",
          "Security Setup",
        ],
      },
      {
        id: "basic-wordpress",
        title: "Basic WordPress Website – Starts from ₹33,000",
        description:
          "Ideal for startups and small businesses that need a scalable and easy-to-manage website.",
        includesHeading: "Includes Everything in Single Page Website, Plus:",
        highlighted: true,
        features: [
          "WordPress CMS",
          "Admin Panel",
          "Blog Module",
          "Enhanced SEO Setup",
          "Improved Website Performance",
          "Easy Content Management",
        ],
      },
      {
        id: "business-website",
        title: "Business Website – Starts from ₹66,000",
        description:
          "Designed for growing businesses looking for a professional, lead-generating website with advanced functionality.",
        includesHeading: "Includes Everything in Basic WordPress Website, Plus:",
        highlighted: true,
        features: [
          "Premium Business Website Design",
          "Advanced Admin Panel",
          "Blog Module",
          "Optional API Integrations",
          "Lead Generation Features",
          "Enhanced Performance Optimization",
        ],
      },
      {
        id: "ecommerce",
        title: "eCommerce Website – Starts from ₹91,000 to ₹3,00,000",
        description:
          "Complete online store solution for businesses selling products online.",
        includesHeading: "Includes:",
        features: [
          "Responsive eCommerce Website",
          "WooCommerce/Shopify Development",
          "Payment Gateway Integration",
          "Admin Panel",
          "Product & Order Management",
          "Blog Module",
          "SEO-Ready Store",
          "WhatsApp Integration",
          "Speed Optimization",
          "Security Setup",
        ],
      },
    ],
    callout: {
      heading: "Ready to Build Your Online Success?",
      description:
        "Whether you need a landing page, business website, eCommerce platform, or a custom web application, our experts are here to create a solution that drives growth and delivers results.",
      ctaLabel: "Get a Free Website Consultation",
      ctaHref: "/contact-us/",
    },
  },
  supportingSections: [
    {
      kind: "custom-block",
      id: "custom-web-development",
      heading: "Custom Web Development – As Per Requirement",
      paragraphs: [
        "Tailor-made web applications and enterprise solutions built around your unique business requirements.",
      ],
      listIntro: "Includes:",
      bullets: [
        "Fully Custom Development",
        "Custom CMS",
        "Advanced API Integrations",
        "Custom Admin Dashboard",
        "CRM/ERP Integration",
        "Enterprise-Level Security",
        "Scalable Architecture",
        "Dedicated Project Manager",
        "Ongoing Technical Support",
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
        "Discuss your Single Page, Basic WordPress, Business Website, eCommerce, or Custom Web Development requirements directly with our team. Visit our contact page to request a consultation.",
      primaryCtaLabel: "Contact Us for Website Packages",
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
        question: "Which website package is right for my business?",
        answer:
          "Our packages are designed for businesses of all sizes. Whether you need a landing page, business website, eCommerce store, or custom solution, we’ll recommend the best option based on your goals and budget.",
      },
      {
        question: "Are your websites mobile-friendly and SEO-ready?",
        answer:
          "Yes. Every website we develop is fully responsive, fast-loading, and built with SEO best practices to improve your online visibility and user experience.",
      },
      {
        question: "Can I update my website after it's launched?",
        answer:
          "Absolutely. Our WordPress and Business Website packages include an easy-to-use CMS, allowing you to update content, images, and blogs without technical expertise.",
      },
      {
        question: "How long does it take to develop a website?",
        answer:
          "Development timelines vary by project. A basic website typically takes 7–15 days, while Business, eCommerce, and Custom websites may take 2–6 weeks, depending on the requirements.",
      },
      {
        question:
          "Why choose Raga Advertisers for website development in Chandigarh?",
        answer:
          "We create responsive, secure, SEO-friendly, and conversion-focused websites backed by expert support, helping businesses build a strong online presence and generate more leads.",
      },
    ],
  },
};
