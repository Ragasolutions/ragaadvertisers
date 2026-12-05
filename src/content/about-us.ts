import { homeContent, type HomepageFaqItem, type ServiceCardData } from "@/content/home";
import { siteConfig } from "@/content/site";
import { CONTACT_CONFIG, SITE_URL } from "@/lib/constants";
import type { CtaLink, ImageAsset } from "@/types/content";

export interface BulletPointItem {
  title: string;
  description: string;
}

export const aboutUsSeo = {
  title: "About RaGa Advertisers | Digital Marketing Agency in Panchkula",
  description:
    "Discover RaGa Advertisers, a digital marketing and advertising agency in Panchkula offering SEO, web development, branding and creative solutions to grow your business.",
  canonicalPath: "/about-us/",
  ogImage: {
    url: `${SITE_URL}/images/sections/founder-gaurav-jaitley.jpg`,
    width: 800,
    height: 800,
    alt: "Gaurav Jaitley, Managing Director and Founder of Raga Advertisers",
  },
} as const;

export const aboutUsSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["WebPage", "AboutPage"],
      "@id": `${SITE_URL}/about-us/#webpage`,
      url: `${SITE_URL}/about-us/`,
      name: aboutUsSeo.title,
      description: aboutUsSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/about-us/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/about-us/#founderimage`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/about-us/#founderimage`,
      inLanguage: "en-US",
      url: `${SITE_URL}/images/sections/founder-gaurav-jaitley.jpg`,
      contentUrl: `${SITE_URL}/images/sections/founder-gaurav-jaitley.jpg`,
      width: 800,
      height: 800,
      caption: "Gaurav Jaitley, Managing Director and Founder of Raga Advertisers",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/about-us/#breadcrumb`,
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
          name: "About Us",
          item: `${SITE_URL}/about-us/`,
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Raga Advertisers",
      inLanguage: "en-US",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Raga Advertisers",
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
        caption: "Raga Advertisers",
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

export const aboutUsContent = {
  hero: {
    heading: "About Us",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "About Us",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  legacy: {
    eyebrow: "Creative Agency",
    heading: "A Legacy of Innovation",
    description:
      "At Raga Advertisers, we are a dynamic IT and digital marketing agency that helps businesses navigate the digital world with confidence and success. With a passion for technology and a strong understanding of digital marketing trends, we focus on practical solutions that help businesses grow, innovate, and achieve their goals.",
    pillars: [
      "Branding Strategy",
      "Digital Experiences",
      "Social Media",
      "IT Solutions",
    ] as const,
    cta: {
      label: "Our Services",
      href: "/service/",
    } satisfies CtaLink,
    founder: {
      name: "Gaurav Jaitley",
      role: "Managing Director / Founder",
      image: {
        src: "/images/sections/founder-gaurav-jaitley.jpg",
        alt: "Gaurav Jaitley, Managing Director and Founder at Raga Advertisers",
        width: 800,
        height: 800,
      } satisfies ImageAsset,
    },
  },
  expertise: {
    heading: "Experts in IT, Digital Marketing, and Web Solutions",
    intro:
      "Raga Advertisers is a seasoned digital solutions provider backed by 12+ years of experience. With a deep-rooted commitment to excellence, we have delivered reliable IT, web, and marketing solutions to a diverse clientele.",
    listHeading: "Our Expertise",
    items: [
      {
        title: "Digital Marketing",
        description:
          "Elevate your brand’s online presence through strategic digital marketing campaigns.",
      },
      {
        title: "Web Development",
        description:
          "Craft modern websites that are both visually engaging and functionally dependable.",
      },
      {
        title: "Application Development",
        description:
          "Develop tailored software solutions aligned with your operational requirements.",
      },
      {
        title: "Creative Services",
        description:
          "Strengthen brand identity through cohesive branding, design, and content creation services.",
      },
      {
        title: "Public Relations",
        description:
          "Build strong relationships with media channels and support consistent brand reputation.",
      },
      {
        title: "IT Services",
        description:
          "Optimise IT infrastructure and support seamless day-to-day digital operations.",
      },
    ] satisfies readonly BulletPointItem[],
    phoneCta: {
      label: CONTACT_CONFIG.primaryPhone,
      href: siteConfig.contact.primaryPhoneHref,
    } satisfies CtaLink,
    enquiryCta: {
      label: "Make an Enquiry",
      href: "/contact-us/",
    } satisfies CtaLink,
  },
  focus: {
    heading: "Our Focus: Customer Loyalty and Retention",
    intro:
      "We believe that a strong, loyal customer base is the cornerstone of any successful business. Our focus on customer satisfaction and retention drives our efforts to deliver dependable results. We achieve this by:",
    items: [
      {
        title: "Understanding Your Needs",
        description:
          "We take the time to understand your unique business goals and challenges.",
      },
      {
        title: "Tailored Solutions",
        description:
          "We develop customised solutions that address your specific needs.",
      },
      {
        title: "Exceptional Service",
        description: "We provide responsive customer service and ongoing support.",
      },
      {
        title: "Data-Driven Insights",
        description:
          "We leverage analytics to make informed decisions and optimise marketing campaigns.",
      },
      {
        title: "Innovative Strategies",
        description:
          "We keep pace with modern platforms, technologies, and digital marketing trends.",
      },
    ] satisfies readonly BulletPointItem[],
    closingLine:
      "Partner with Raga Advertisers to unlock your business’s full potential.",
  },
  approach: {
    heading: "Our Approach",
    description:
      "We believe in a collaborative approach built on close communication and active participation with our clients. Our team works closely with you to understand your business objectives and craft tailored strategies aimed at measurable results.",
    keySuccessHeading: "Key to Our Success",
    items: [
      {
        title: "In-depth Market Research",
        description:
          "We conduct market research to identify your target audience and shape effective strategies.",
      },
      {
        title: "Data-Driven Insights",
        description:
          "We use performance analytics to measure outcomes and refine ongoing campaigns.",
      },
      {
        title: "Creative Excellence",
        description:
          "Our creative team develops clear, engaging visuals and content for every channel.",
      },
      {
        title: "Client-Centric Approach",
        description:
          "We prioritise your business priorities and collaborate closely toward shared goals.",
      },
    ] satisfies readonly BulletPointItem[],
    cta: {
      label: "Discover More",
      href: "/service/",
    } satisfies CtaLink,
    image: homeContent.whoWeAre.image,
  },
  whatWeOffer: {
    eyebrow: "What We Offer",
    heading:
      "Where Strategy Meets Digital. Your Success Story Begins with Raga Advertisers.",
    cards: [
      {
        id: "web-mobile",
        title: "Web & Mobile Solutions",
        href: "/webdevelopment-services-in-panchkula/",
        description:
          "Web Development: Crafting digital experiences at Raga Advertisers that combine responsive design, usability, and dependable performance for growing businesses.",
        cta: {
          label: "Explore Web Services",
          href: "/webdevelopment-services-in-panchkula/",
        },
        iconKey: "laptop",
      },
      {
        id: "digital-solutions",
        title: "Digital Solutions",
        href: "/digital-marketing-company-in-panchkula/",
        description:
          "Digital Marketing: Backed by 12+ years of experience in SEO, paid advertising, and social media marketing, Raga Advertisers helps brands build visibility and attract qualified leads.",
        cta: {
          label: "Explore Digital Marketing",
          href: "/digital-marketing-company-in-panchkula/",
        },
        iconKey: "megaphone",
      },
      {
        id: "it-solutions",
        title: "IT Solutions",
        href: "/service/",
        description:
          "Applications & Software Development: Building tailored web applications and custom software solutions designed to improve workflow efficiency and user experience.",
        cta: {
          label: "Explore IT Solutions",
          href: "/service/",
        },
        iconKey: "code",
      },
    ] satisfies readonly ServiceCardData[],
  },
  stacks: {
    techHeading: "TECHSTACKS",
    techSubheading: "Core technologies & development stacks",
    techItems: homeContent.techStacks.items,
    digitalHeading: "Digital stacks",
    digitalItems: homeContent.digitalStacks.items,
    phoneCta: {
      label: CONTACT_CONFIG.primaryPhone,
      href: siteConfig.contact.primaryPhoneHref,
    } satisfies CtaLink,
    enquiryCta: {
      label: "Make an Enquiry",
      href: "/contact-us/",
    } satisfies CtaLink,
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "What services does Raga Advertisers offer?",
        answer:
          "Raga Advertisers offers a comprehensive range of digital marketing and technology services, including:",
        serviceChips: [
          {
            label: "Search Engine Optimization (SEO)",
            href: "/seo-services-panchkula/",
          },
          {
            label: "Pay-Per-Click (PPC) Advertising",
            href: "/lead-generation-services-in-panchkula/",
          },
          { label: "ERP" },
          { label: "CRM" },
          {
            label: "Social Media Marketing",
            href: "/digital-marketing-company-in-panchkula/",
          },
          { label: "Content Marketing" },
          { label: "Email Marketing" },
          { label: "FINTECH" },
          { label: "HRM" },
          {
            label: "Web Design and Development",
            href: "/webdevelopment-services-in-panchkula/",
          },
          {
            label: "Brand Consulting",
            href: "/brand-consulting-company-panchkula/",
          },
          { label: "Public Relations" },
          { label: "Creative Services" },
          { label: "UI/UX" },
          { label: "Mobile Applications" },
          {
            label: "Video Production",
            href: "/photography-service-in-panchkula/",
          },
          { label: "IT Services", href: "/service/" },
        ],
      },
      {
        question: "How can Raga Advertisers help my business grow?",
        answer:
          "Raga Advertisers can help your business grow by increasing your online visibility, generating more qualified leads and sales, building brand awareness, improving return on investment (ROI), and enhancing customer experience.",
      },
      {
        question: "What is the cost of your services?",
        answer:
          "The cost of our services varies depending on the specific needs of your business. We offer flexible pricing plans to suit different budgets. Please contact us for a customised quote.",
      },
      {
        question: "How long does it take to see results from your services?",
        answer:
          "The time it takes to see results varies depending on the specific services you choose and the complexity of your project. We focus on delivering meaningful progress as quickly as possible.",
      },
      {
        question: "Do you offer any guarantees?",
        answer:
          "While we cannot guarantee specific ranking or revenue outcomes, we are committed to delivering quality work and collaborating closely with clients to achieve their marketing goals.",
      },
      {
        question: "How can I get in touch with you?",
        answer:
          "You can contact us by phone, email, or through our website Contact Us page. We are happy to answer any questions you may have.",
      },
      {
        question: "How does Raga Advertisers ensure the quality of its services?",
        answer:
          "We follow a structured quality assurance process using industry best practices and continuous review so every deliverable meets high standards.",
      },
      {
        question: "Can Raga Advertisers help with international projects?",
        answer:
          "Yes. With global client experience across India, UAE, the UK, Spain, Zambia, and Tanzania, our team supports projects across multiple regions and markets.",
      },
      {
        question:
          "How does Raga Advertisers communicate with clients during a project?",
        answer:
          "We prioritise transparent, consistent communication through regular progress updates and direct collaboration with our team.",
      },
      {
        question:
          "What makes Raga Advertisers different from other IT and digital marketing companies?",
        answer:
          "We focus on long-term client relationships built on trust, clear communication, and customised IT and digital marketing solutions aligned with each client’s business goals.",
      },
    ] satisfies readonly HomepageFaqItem[],
  },
} as const;
