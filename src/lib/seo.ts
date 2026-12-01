import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import type { SeoConfig } from "@/types/seo";

export function buildMetadata(config: SeoConfig): Metadata {
  const canonicalUrl =
    config.canonicalPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${config.canonicalPath}`;

  return {
    title: config.useAbsoluteTitle ? { absolute: config.title } : config.title,
    description: config.description,
    alternates: {
      canonical: config.canonicalPath,
    },
    robots: config.robots ?? {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: config.title,
      description: config.description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type: config.openGraphType ?? "website",
    },
    twitter: {
      card: "summary_large_image",
      title: config.title,
      description: config.description,
    },
  };
}
