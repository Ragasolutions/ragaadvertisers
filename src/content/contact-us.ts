import { siteConfig } from "@/content/site";
import { SITE_URL } from "@/lib/constants";
import type { ImageAsset } from "@/types/content";

export interface ContactLocationItem {
  label: string;
}

export const contactUsSeo = {
  title: "Contact Raga Advertisers in Panchkula | Get in Touch",
  description:
    "Get in touch with Raga Advertisers for digital marketing, SEO, web development and branding services in Panchkula. Contact our team today.",
  canonicalPath: "/contact-us/",
  openGraph: {
    title: "Contact Raga Advertisers | Get in Touch",
    description:
      "Connect with Raga Advertisers for digital marketing, SEO, website development and branding solutions.",
    url: `${SITE_URL}/contact-us/`,
    type: "website" as const,
  },
  ogImage: {
    url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
    width: 1600,
    height: 900,
    alt: "Raga Advertisers digital studio workspace in Sector 12, Panchkula",
  },
} as const;

export const contactUsSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["WebPage", "ContactPage"],
      "@id": `${SITE_URL}/contact-us/#webpage`,
      url: `${SITE_URL}/contact-us/`,
      name: contactUsSeo.title,
      description: contactUsSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/contact-us/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/contact-us/#primaryimage`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/contact-us/#primaryimage`,
      inLanguage: "en-US",
      url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      contentUrl: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      width: 1600,
      height: 900,
      caption: contactUsSeo.ogImage.alt,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/contact-us/#breadcrumb`,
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
          name: "Contact Us",
          item: `${SITE_URL}/contact-us/`,
        },
      ],
    },
  ],
};

export const contactUsContent = {
  hero: {
    heading: "Contact Us",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Contact Us",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  intro: {
    heading:
      "Get in Touch for Expert IT, Web Solutions, and Digital Marketing Services",
  },
  headOffice: {
    heading: "Head Office",
    intro:
      "Ready to embark on your digital marketing journey with Raga? We’d love to hear from you!",
    phoneDisplay: siteConfig.contact.primaryPhone,
    phoneHref: `tel:+919115591312`,
    email: siteConfig.contact.email,
    emailHref: siteConfig.contact.emailHref,
    address:
      "RaGa Advertiser's Pvt Ltd, SCO 81, Sector 12, Panchkula, Haryana 134112",
    hoursHeading: "Opening Hours",
    hours: [
      { days: "Monday - Saturday", time: "10:00 AM - 6:30 PM" },
      { days: "Sunday", time: "Closed" },
    ],
  },
  form: {
    heading: "Get In Touch!",
    fields: {
      firstName: {
        label: "First Name",
        placeholder: "First Name",
      },
      email: {
        label: "Email",
        placeholder: "Email Address",
      },
      mobile: {
        label: "Mobile No.",
        placeholder: "Mobile Number",
      },
      subject: {
        label: "Subject",
        placeholder: "Subject",
      },
      message: {
        label: "Your Message",
        placeholder: "Your Message",
      },
    },
    submitLabel: "Submit Form",
  },
  map: {
    title: "Raga Advertisers Head Office Location - Sector 12, Panchkula",
    embedUrl:
      "https://maps.google.com/maps?q=Raga%20Advertisers%20sector%2012&t=m&z=14&output=embed&iwloc=near",
  },
  locations: {
    heading: "Locations",
    items: [
      { label: "Mumbai, India" },
      { label: "Delhi, India" },
      { label: "UK" },
      { label: "Zambia" },
      { label: "Dubai, UAE" },
      { label: "Spain" },
      { label: "Tanzania" },
    ] satisfies readonly ContactLocationItem[],
  },
} as const;
