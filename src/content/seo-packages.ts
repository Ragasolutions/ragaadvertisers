import { SITE_URL } from "@/lib/constants";
import type { ImageAsset } from "@/types/content";
import type { PricingPageConfig, PricingSeoConfig } from "@/types/pricing";

export const seoPackagesSeo: PricingSeoConfig = {
  title: "Affordable SEO Packages in Panchkula | Raga Advertisers",
  description:
    "Affordable SEO packages in Panchkula by Raga Advertisers. Improve rankings, increase organic traffic, generate leads, & grow your business.",
  canonicalPath: "/seo-packages/",
  ogImage: {
    url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
    width: 1600,
    height: 900,
    alt: "Raga Advertisers digital studio workspace for SEO packages in Panchkula and Chandigarh",
  },
};

export const seoPackagesSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/seo-packages/#webpage`,
      url: `${SITE_URL}/seo-packages/`,
      name: seoPackagesSeo.title,
      description: seoPackagesSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/seo-packages/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/seo-packages/#primaryimage`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/seo-packages/#primaryimage`,
      inLanguage: "en-US",
      url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      contentUrl: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      width: 1600,
      height: 900,
      caption: seoPackagesSeo.ogImage.alt,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/seo-packages/#breadcrumb`,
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
          name: "SEO Packages",
          item: `${SITE_URL}/seo-packages/`,
        },
      ],
    },
  ],
};

export const seoPackagesContent: PricingPageConfig = {
  idPrefix: "seo",
  hero: {
    heading: "SEO Packages",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "SEO Packages",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  intro: {
    heading: "Affordable SEO Packages in Panchkula & Chandigarh",
    subheading: "Boost Your Google Rankings with Result-Driven SEO Packages",
    paragraphs: [
      "Every business has different goals, which is why a one-size-fits-all SEO strategy doesn’t work. At Raga Advertisers, we offer flexible and affordable SEO packages tailored for startups, local businesses, eCommerce brands, healthcare providers, educational institutions, manufacturers, and enterprises.",
      "Our SEO solutions are designed to increase your website’s visibility, drive qualified organic traffic, improve keyword rankings, and generate more leads. Whether you’re targeting customers in Panchkula & Chandigarh, across India, or internationally, we have an SEO package that aligns with your business objectives and budget.",
    ],
    tagline: "Rank Higher. Get Found. Grow Faster with Raga Advertisers.",
    ctaLabel: "Contact us",
    ctaHref: "/contact-us/",
  },
  preTableSection: {
    id: "why-invest-seo",
    heading: "Why Invest in SEO?",
    intro:
      "Your customers are searching for products and services online every day. If your website isn’t appearing on the first page of Google, you’re missing valuable opportunities and losing potential customers to your competitors.",
    listIntro: "Search Engine Optimization (SEO) helps your business:",
    bullets: [
      "Increase Organic Website Traffic",
      "Improve Google Rankings",
      "Generate Quality Leads",
      "Build Brand Credibility",
      "Improve User Experience",
      "Deliver Long-Term Business Growth",
      "Reduce Dependency on Paid Advertising",
    ],
    closingNote:
      "SEO is not just about achieving higher rankings—it’s about attracting the right audience, increasing qualified traffic, and converting website visitors into loyal customers for long-term business success.",
  },
  packagesIntro: {
    plansHeading: "Our SEO Packages",
  },
  summaryTable: {
    caption:
      "Summary of Raga Advertisers SEO packages and monthly pricing in Panchkula & Chandigarh",
    headers: ["Package", "Monthly Price", "Best For"],
    rows: [
      {
        id: "starter-seo",
        packageName: "Starter SEO",
        pricePrefix: "Starts from",
        price: "₹15,000/month",
        bestFor: "Small Businesses & Startups",
      },
      {
        id: "growth-seo",
        packageName: "Growth SEO",
        pricePrefix: "Starts from",
        price: "₹24,000/month",
        bestFor: "Growing Businesses",
        highlighted: true,
      },
      {
        id: "professional-seo",
        packageName: "Professional SEO",
        pricePrefix: "Starts from",
        price: "₹33,000/month",
        bestFor: "Medium Businesses, eCommerce & Competitive Markets",
        highlighted: true,
      },
      {
        id: "enterprise-seo",
        packageName: "Enterprise SEO",
        pricePrefix: "Starts from",
        price: "₹51,000/month",
        bestFor: "Large Businesses, Multi-location & Enterprise Brands",
      },
    ],
  },
  comparisonTable: {
    ariaLabel: "SEO packages feature comparison table",
    caption:
      "Detailed comparison of Starter SEO, Growth SEO, Professional SEO, and Enterprise SEO packages",
    swipeHint: "Swipe horizontally to compare all four SEO package columns.",
    featureHeader: "Package",
    ctaRowLabel: "Get Started",
    columns: [
      {
        id: "starter-seo",
        label: "Starter SEO",
        cta: { label: "Get Started", href: "/contact-us/" },
      },
      {
        id: "growth-seo",
        label: "Growth SEO",
        highlighted: true,
        cta: { label: "Most Popular", href: "/contact-us/" },
      },
      {
        id: "professional-seo",
        label: "Professional SEO",
        highlighted: true,
        cta: { label: "Best Value", href: "/contact-us/" },
      },
      {
        id: "enterprise-seo",
        label: "Enterprise SEO",
        cta: { label: "Contact Us", href: "/contact-us/" },
      },
    ],
    rows: [
      {
        id: "price-row",
        feature: "Price",
        isPriceRow: true,
        values: [
          "₹15,000/month",
          "₹24,000/month",
          "₹33,000/month",
          "₹51,000/month",
        ],
      },
      {
        feature: "Keyword Research",
        values: ["✔", "✔", "✔", "✔"],
      },
      {
        feature: "On-Page SEO",
        values: ["✔", "✔", "✔", "✔"],
      },
      {
        feature: "Technical SEO",
        values: ["Basic", "Advanced", "Advanced", "Enterprise"],
      },
      {
        feature: "Local SEO",
        values: ["✔", "✔", "✔", "Multi-Location"],
      },
      {
        feature: "Google Business Profile",
        values: ["✔", "✔", "✔", "✔"],
      },
      {
        feature: "Content Optimization",
        values: ["—", "✔", "✔", "✔"],
      },
      {
        feature: "Link Building",
        values: ["Basic", "Standard", "Premium", "Authority"],
      },
      {
        feature: "Blog Optimization",
        values: ["—", "—", "✔", "✔"],
      },
      {
        feature: "Schema Markup",
        values: ["—", "—", "✔", "✔"],
      },
      {
        feature: "Core Web Vitals",
        values: ["—", "Basic", "✔", "✔"],
      },
      {
        feature: "Monthly Reports",
        values: ["✔", "✔", "✔", "Weekly + Dashboard"],
      },
      {
        feature: "Dedicated SEO Manager",
        values: ["—", "—", "—", "✔"],
      },
    ],
  },
  packageDetails: {
    heading: "What's Included in Our SEO Packages?",
    intro:
      "Every SEO package at Raga Advertisers is strategically designed to help businesses improve search engine rankings, increase organic traffic, and generate high-quality leads. As your business grows, our SEO solutions scale with advanced optimization, premium strategies, and dedicated support to maximize long-term online success.",
    tiers: [
      {
        id: "starter-seo",
        title: "Starter SEO – ₹15,000/month",
        description:
          "Perfect for startups and small businesses looking to establish a strong online presence and build a solid SEO foundation.",
        includesHeading: "Includes:",
        features: [
          "Keyword Research",
          "On-Page SEO",
          "Basic Technical SEO",
          "Local SEO",
          "Google Business Profile Optimization",
          "Basic Link Building",
          "Monthly Performance Reports",
        ],
      },
      {
        id: "growth-seo",
        title: "Growth SEO – ₹24,000/month",
        description:
          "Ideal for businesses looking to increase website traffic, improve keyword rankings, and generate more qualified leads.",
        includesHeading: "Includes Everything in Starter SEO, Plus:",
        highlighted: true,
        features: [
          "Advanced Technical SEO",
          "Content Optimization",
          "Standard Link Building",
          "Local Citation & Local SEO Enhancement",
          "Core Web Vitals (Basic Optimization)",
          "Monthly SEO Strategy & Performance Reports",
        ],
      },
      {
        id: "professional-seo",
        title: "Professional SEO – ₹33,000/month",
        description:
          "Designed for businesses targeting competitive markets and aiming for sustainable long-term growth through advanced SEO strategies.",
        includesHeading: "Includes Everything in Growth SEO, Plus:",
        highlighted: true,
        features: [
          "Premium Link Building",
          "Blog Optimization",
          "Schema Markup Implementation",
          "Advanced Technical SEO",
          "Complete Core Web Vitals Optimization",
          "Conversion-Focused Content Optimization",
          "Competitor Analysis",
          "Detailed Monthly Performance Reports",
        ],
      },
      {
        id: "enterprise-seo",
        title: "Enterprise SEO – Starting from ₹51,000/month",
        description:
          "A comprehensive SEO solution for large businesses, enterprise websites, and multi-location brands with advanced SEO requirements.",
        includesHeading: "Includes Everything in Professional SEO, Plus:",
        features: [
          "Enterprise-Level Technical SEO",
          "Multi-Location SEO Strategy",
          "Authority Link Building",
          "Dedicated SEO Manager",
          "Weekly Performance Monitoring",
          "Custom SEO Dashboard & Reports",
          "Customized SEO Strategy Based on Business Goals",
        ],
      },
    ],
    callout: {
      heading: "Ready to Grow Your Business?",
      description:
        "Whether you're looking to improve local visibility or dominate competitive search results, we have an SEO package tailored to your business needs.",
      ctaLabel: "Get Free SEO Audit",
      ctaHref: "/contact-us/",
    },
  },
  supportingSections: [
    {
      kind: "feature-grid",
      id: "core-seo-services",
      heading: "Core SEO Services Included",
      intro:
        "Every SEO package includes a carefully selected combination of services based on the plan you choose, ensuring your business receives the right level of optimization to improve rankings, increase traffic, and achieve sustainable growth.",
      columns: 2,
      items: [
        {
          title: "Keyword Research",
          description:
            "We identify high-intent keywords your target customers are actively searching for and develop a data-driven SEO strategy around them.",
        },
        {
          title: "On-Page SEO",
          description:
            "Our team optimizes page titles, meta descriptions, headings, images, URLs, internal linking, and website content to improve search engine visibility and user experience.",
        },
        {
          title: "Technical SEO",
          description:
            "We enhance website speed, crawlability, indexing, mobile responsiveness, XML sitemaps, structured data, and Core Web Vitals to ensure your website meets modern SEO standards.",
        },
        {
          title: "Content Optimization",
          description:
            "Our SEO-friendly content optimization helps search engines better understand your business while providing valuable, engaging information to your audience.",
        },
        {
          title: "Local SEO",
          description:
            "Improve your local search visibility through Google Business Profile optimization, citation management, local keyword targeting, and customer review optimization.",
          link: {
            label: "Explore SEO Services in Panchkula",
            href: "/seo-services-panchkula/",
          },
        },
        {
          title: "Link Building",
          description:
            "We build high-quality, authoritative backlinks using ethical white-hat techniques to strengthen your domain authority and improve search rankings.",
        },
        {
          title: "Performance Monitoring",
          description:
            "Receive transparent monthly performance reports covering keyword rankings, organic traffic, lead generation, completed SEO activities, and actionable insights for continuous improvement.",
        },
      ],
    },
    {
      kind: "checklist",
      id: "why-choose-seo",
      heading: "Why Choose Raga Advertisers for SEO?",
      leadLines: [
        "Businesses choose Raga Advertisers because we focus on sustainable, long-term growth through ethical SEO practices—not shortcuts. Our proven strategies are designed to improve search visibility, generate qualified traffic, and deliver measurable business results.",
        "Our SEO specialists follow Google’s latest guidelines and use white-hat optimization techniques to ensure your website achieves lasting rankings while maintaining search engine compliance.",
      ],
      listIntro: "When you partner with us, you benefit from:",
      bullets: [
        "Customized SEO Strategies",
        "Experienced SEO Professionals",
        "Transparent Monthly Reporting",
        "Dedicated Account Management",
        "AI-Assisted Keyword Research",
        "Data-Driven Optimization",
        "Continuous Performance Improvements",
        "Affordable Pricing with Measurable ROI",
      ],
    },
    {
      kind: "feature-grid",
      id: "seo-benefits",
      heading: "Benefits of Our SEO Packages",
      intro:
        "Our SEO solutions are designed to improve your online visibility, attract qualified customers, and deliver sustainable business growth through proven search engine optimization strategies.",
      columns: 3,
      items: [
        {
          title: "Increase Organic Traffic",
          description:
            "Reach customers who are actively searching for your products and services through higher search engine visibility.",
        },
        {
          title: "Improve Search Rankings",
          description:
            "Secure higher positions on Google’s first page for relevant keywords to increase website traffic and brand exposure.",
        },
        {
          title: "Generate More Leads",
          description:
            "Drive qualified visitors to your website who are more likely to convert into paying customers.",
        },
        {
          title: "Build Brand Authority",
          description:
            "Strong search rankings enhance credibility, build customer trust, and strengthen your online reputation.",
        },
        {
          title: "Long-Term Growth",
          description:
            "SEO continues delivering long-term results even after implementation, making it one of the most cost-effective digital marketing investments for sustainable business success.",
        },
      ],
    },
    {
      kind: "checklist",
      id: "who-can-benefit-seo",
      heading: "Who Can Benefit from Our SEO Services?",
      leadLines: [
        "Our SEO packages are designed to help businesses of all sizes improve their online visibility, attract qualified traffic, and achieve sustainable growth. They are ideal for:",
      ],
      bullets: [
        "Small Businesses",
        "Startups",
        "E-commerce Websites",
        "Healthcare Clinics & Hospitals",
        "Educational Institutions",
        "Real Estate Companies",
        "Manufacturers",
        "Restaurants & Cafés",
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
        "Discuss your Starter SEO, Growth SEO, Professional SEO, or Enterprise SEO goals directly with our specialists. Visit our contact page to request a consultation.",
      primaryCtaLabel: "Contact Us for SEO Packages",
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
        question: "How long does SEO take to show results?",
        answer:
          "Most businesses begin seeing measurable improvements within 3–6 months, depending on competition and website condition.",
      },
      {
        question: "Do you guarantee first-page rankings?",
        answer:
          "No ethical SEO agency can guarantee rankings. We focus on proven, white-hat SEO strategies that improve long-term visibility.",
      },
      {
        question: "Are your SEO packages suitable for small businesses?",
        answer:
          "Yes. We offer scalable SEO packages for businesses of every size.",
      },
      {
        question: "Will I receive monthly reports?",
        answer:
          "Yes. Every package includes detailed monthly SEO reports.",
      },
      {
        question: "Can I upgrade my package later?",
        answer:
          "Absolutely. Your package can be upgraded anytime as your business grows.",
      },
    ],
  },
};
