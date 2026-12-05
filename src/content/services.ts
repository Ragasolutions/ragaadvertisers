import type { HomepageFaqItem } from "@/content/home";
import { SITE_URL } from "@/lib/constants";
import type { CtaLink, ImageAsset } from "@/types/content";

export type ServiceCardIconKey =
  | "code"
  | "megaphone"
  | "award"
  | "palette"
  | "laptop"
  | "camera"
  | "newspaper"
  | "mic"
  | "target"
  | "monitor"
  | "users"
  | "spark"
  | "heart-pulse"
  | "building"
  | "gem";

export interface DirectoryServiceCard {
  id: string;
  title: string;
  description: string;
  href?: string;
  cta: CtaLink;
  iconKey: ServiceCardIconKey;
}

export const servicesSeo = {
  title: "IT, Digital Solutions & Web Services | Raga Advertisers",
  description:
    "Explore RaGa Advertisers services: IT Solutions, Digital Marketing, Web & Mobile Development, Brand Consulting, Photography, and Lead Generation.",
  canonicalPath: "/service/",
  ogImage: {
    url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
    width: 1600,
    height: 900,
    alt: "RaGa Advertisers IT, Digital Marketing, and Web Services studio",
  },
} as const;

export const servicesSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/service/#webpage`,
      url: `${SITE_URL}/service/`,
      name: servicesSeo.title,
      description: servicesSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/service/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/service/#primaryimage`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/service/#primaryimage`,
      inLanguage: "en-US",
      url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      contentUrl: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      width: 1600,
      height: 900,
      caption: "RaGa Advertisers IT, Digital Marketing, and Web Services",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/service/#breadcrumb`,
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
          name: "Our Services",
          item: `${SITE_URL}/service/`,
        },
      ],
    },
  ],
};

export interface ServicesPageContent {
  hero: {
    heading: string;
    breadcrumbHomeLabel: string;
    breadcrumbCurrentLabel: string;
    backgroundImage: ImageAsset;
  };
  intro: {
    heading: string;
    description: string;
    primaryCta: CtaLink;
  };
  directory: {
    heading: string;
    subheading: string;
    cards: readonly DirectoryServiceCard[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
  };
  faq: {
    heading: string;
    items: readonly HomepageFaqItem[];
  };
}

export const servicesContent: ServicesPageContent = {
  hero: {
    heading: "Our Services",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Our Services",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    },
  },
  intro: {
    heading: "Experts in IT, Digital Marketing, and Web Solutions",
    description:
      "Backed by 12+ years of experience, RaGa Advertisers supports businesses across IT software engineering, digital marketing, brand consulting, creative production, and specialized industry campaigns.",
    primaryCta: {
      label: "Make an Enquiry",
      href: "/contact-us/",
    },
  },
  directory: {
    heading: "Service Categories & Capabilities",
    subheading:
      "Explore our 15 core digital, creative, outdoor, and industry-focused marketing capabilities.",
    cards: [
      {
        id: "it-solutions",
        title: "IT Solutions",
        description:
          "Applications & Software Development: RaGa Advertisers develops scalable applications and custom software that improve efficiency, enhance user experiences, and support business success.",
        cta: { label: "Enquire About IT Solutions", href: "/contact-us/" },
        iconKey: "code",
      },
      {
        id: "digital-solutions",
        title: "Digital Solutions",
        href: "/digital-marketing-company-in-panchkula/",
        description:
          "Digital Marketing: With 12+ years of experience in digital marketing, RaGa Advertisers delivers strategic solutions that increase brand visibility, attract qualified leads, and drive measurable business results.",
        cta: {
          label: "Explore Digital Marketing",
          href: "/digital-marketing-company-in-panchkula/",
        },
        iconKey: "megaphone",
      },
      {
        id: "brand-consulting",
        title: "Brand Consulting",
        href: "/brand-consulting-company-panchkula/",
        description:
          "RaGa Advertisers: Elevating Brands, Driving Success. We work closely with businesses to strengthen brand identity, clarify positioning, and build lasting brand awareness.",
        cta: {
          label: "Explore Brand Consulting",
          href: "/brand-consulting-company-panchkula/",
        },
        iconKey: "award",
      },
      {
        id: "creative-services",
        title: "Creative Services",
        description:
          "Creative Services: Fueling Your Brand's Imagination. Where creativity meets strategy to craft visual identity assets and compelling campaign messaging tailored to your brand.",
        cta: { label: "Enquire About Creative Services", href: "/contact-us/" },
        iconKey: "palette",
      },
      {
        id: "web-mobile-solutions",
        title: "Web & Mobile Solutions",
        href: "/webdevelopment-services-in-panchkula/",
        description:
          "Web Development: Crafting Powerful Digital Experiences. RaGa Advertisers creates modern, responsive, and user-friendly websites that strengthen your online presence and support business growth.",
        cta: {
          label: "Explore Web Solutions",
          href: "/webdevelopment-services-in-panchkula/",
        },
        iconKey: "laptop",
      },
      {
        id: "photography-services",
        title: "Photography Services",
        href: "/photography-service-in-panchkula/",
        description:
          "Capture Timeless Moments with Professional Photoshoot Services in Panchkula. Creative brand shoots and corporate visual production designed to showcase your business with clarity.",
        cta: {
          label: "Explore Photography Services",
          href: "/photography-service-in-panchkula/",
        },
        iconKey: "camera",
      },
      {
        id: "public-relations",
        title: "Public Relations",
        description:
          "Public Relations: Amplifying Your Brand's Voice. Strategic public communication built to strengthen reputation, reach relevant audiences, and represent your brand consistently.",
        cta: { label: "Enquire About Public Relations", href: "/contact-us/" },
        iconKey: "newspaper",
      },
      {
        id: "voiceover-services",
        title: "Voiceover Services",
        description:
          "Voiceover Services: Your Voice, Your Brand. Professional regional-language voiceover production tailored to bring clarity and local authenticity to brand campaigns.",
        cta: { label: "Enquire About Voiceover", href: "/contact-us/" },
        iconKey: "mic",
      },
      {
        id: "lead-generation-services",
        title: "Lead Generation Services",
        href: "/lead-generation-services-in-panchkula/",
        description:
          "Lead Generation Services: Generate Quality Leads and Drive Conversions. Targeted digital acquisition campaigns built to attract qualified prospects for your business.",
        cta: {
          label: "Explore Lead Generation",
          href: "/lead-generation-services-in-panchkula/",
        },
        iconKey: "target",
      },
      {
        id: "hoardings-outdoor-advertising",
        title: "Hoardings and Outdoor Advertising",
        description:
          "Make a lasting impression with eye-catching hoarding and outdoor advertising solutions planned for high-visibility offline brand reach.",
        cta: { label: "Enquire About Outdoor Ads", href: "/contact-us/" },
        iconKey: "monitor",
      },
      {
        id: "influencer-partnerships",
        title: "Influencer Partnerships",
        description:
          "Influencer Partnerships: Collaborate with influential creators and voices to amplify your brand's message and reach a wider audience.",
        cta: { label: "Enquire About Partnerships", href: "/contact-us/" },
        iconKey: "users",
      },
      {
        id: "advertising-solutions",
        title: "Advertising Solutions",
        description:
          "At RaGa Advertisers, we craft integrated advertising solutions designed to resonate with your target audience and support brand recall across channels.",
        cta: { label: "Enquire About Advertising", href: "/contact-us/" },
        iconKey: "spark",
      },
      {
        id: "healthcare-marketing-solutions",
        title: "Healthcare Marketing Solutions",
        description:
          "At RaGa Advertisers, we deliver performance-focused healthcare digital marketing solutions that build trust, strengthen credibility, and attract quality patients to help your brand grow effectively.",
        cta: { label: "Enquire About Healthcare Marketing", href: "/contact-us/" },
        iconKey: "heart-pulse",
      },
      {
        id: "real-estate-marketing-solutions",
        title: "Real Estate Marketing Solutions",
        description:
          "At RaGa Advertisers, we craft precision-driven real estate digital marketing strategies that elevate your brand presence, attract high-intent buyers, and support sales conversions.",
        cta: { label: "Enquire About Real Estate Marketing", href: "/contact-us/" },
        iconKey: "building",
      },
      {
        id: "luxury-brand-marketing-solutions",
        title: "Luxury Brand Marketing Solutions",
        description:
          "At RaGa Advertisers, we craft refined digital marketing strategies for luxury brands that elevate brand perception, engage discerning audiences, and build long-term exclusive value.",
        cta: { label: "Enquire About Luxury Branding", href: "/contact-us/" },
        iconKey: "gem",
      },
    ],
  },
  testimonials: {
    eyebrow: "What Clients Say?",
    heading: "Client Testimonials",
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "What services does RaGa Advertisers offer?",
        answer:
          "RaGa Advertisers offers a comprehensive range of digital marketing and technology services, including:",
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
          { label: "IT Services" },
        ],
      },
      {
        question: "How can RaGa Advertisers help my business grow?",
        answer:
          "RaGa Advertisers can help your business grow by increasing your online visibility, generating more leads and sales, building brand awareness, improving your return on investment (ROI), and enhancing your customer experience.",
      },
      {
        question: "What is the cost of your services?",
        answer:
          "The cost of our services varies depending on the specific needs of your business. We offer flexible pricing plans to suit different budgets. Please contact us for a customised quote.",
      },
      {
        question: "How long does it take to see results from your services?",
        answer:
          "The time it takes to see results varies depending on the specific services you choose and the complexity of your project. However, we strive to deliver results as quickly as possible.",
      },
      {
        question: "Do you offer any guarantees?",
        answer:
          "While we cannot guarantee specific results, we are confident in our ability to deliver high-quality services and help support your marketing goals. We work closely with our clients to ensure campaigns stay aligned with business priorities.",
      },
      {
        question: "How can I get in touch with you?",
        answer:
          "You can contact us by phone, email, or through our Contact Us page. We are happy to answer any questions you may have.",
        serviceChips: [
          {
            label: "Go to Contact Us",
            href: "/contact-us/",
          },
        ],
      },
      {
        question: "How does RaGa Advertisers ensure the quality of its services?",
        answer:
          "We uphold a rigorous quality assurance process, using industry best practices and continuous testing to ensure all solutions meet high standards. Our team works diligently to deliver dependable results for our clients.",
      },
      {
        question: "Can RaGa Advertisers help with international projects?",
        answer:
          "Yes. With our international footprint across multiple regions, we work with international clients to deliver tailored IT and digital marketing solutions suited to diverse markets.",
      },
      {
        question: "How does RaGa Advertisers communicate with clients during a project?",
        answer:
          "We prioritise transparency and clear communication. Clients receive regular progress updates, reporting visibility, and direct coordination throughout each stage of the project.",
      },
      {
        question:
          "What makes RaGa Advertisers different from other IT and digital marketing companies?",
        answer:
          "At RaGa Advertisers, we focus on building long-term relationships based on trust, transparency, and consistent execution. We tailor strategies to each client's business goals across both digital and creative disciplines.",
      },
    ],
  },
};
