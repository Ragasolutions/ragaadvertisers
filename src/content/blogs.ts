import { SITE_URL } from "@/lib/constants";
import type { ImageAsset } from "@/types/content";

export const blogsSeo = {
  title:
    "Blogs | Digital Marketing Tips, SEO & Business Insights – Raga Advertisers",
  description:
    "Explore expert blogs from Raga Advertisers on SEO, digital marketing, web development, branding and lead generation to grow your business online.",
  canonicalPath: "/blogs/",
  openGraph: {
    title: "Blogs – Raga Advertisers",
    description:
      "Explore digital marketing, SEO and business growth insights from Raga Advertisers.",
    url: `${SITE_URL}/blogs/`,
    type: "website" as const,
  },
  ogImage: {
    url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
    width: 1600,
    height: 900,
    alt: "Raga Advertisers digital studio workspace for Digital Marketing Insights and Blogs",
  },
} as const;

export const blogsSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/blogs/#webpage`,
      url: `${SITE_URL}/blogs/`,
      name: blogsSeo.title,
      description: blogsSeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/blogs/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/blogs/#primaryimage`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/blogs/#primaryimage`,
      inLanguage: "en-US",
      url: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      contentUrl: `${SITE_URL}/images/hero/about-hero-bg.jpg`,
      width: 1600,
      height: 900,
      caption: blogsSeo.ogImage.alt,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/blogs/#breadcrumb`,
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
          name: "Blogs",
          item: `${SITE_URL}/blogs/`,
        },
      ],
    },
  ],
};

export const blogsPageContent = {
  hero: {
    heading: "Blogs – Digital Marketing Insights & Business Tips",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Blogs",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  listing: {
    sectionHeading: "Latest Blogs & Insights",
  },
} as const;
