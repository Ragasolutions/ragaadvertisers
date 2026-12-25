import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { blogsSchema, blogsSeo } from "@/content/blogs";
import { BlogsLayoutSection } from "@/features/blogs/BlogsLayoutSection";
import { buildMetadata } from "@/lib/seo";

const baseMetadata = buildMetadata({
  title: blogsSeo.title,
  description: blogsSeo.description,
  canonicalPath: blogsSeo.canonicalPath,
  useAbsoluteTitle: true,
  openGraphType: blogsSeo.openGraph.type,
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: blogsSeo.openGraph.title,
    description: blogsSeo.openGraph.description,
    url: blogsSeo.openGraph.url,
    images: [
      {
        url: blogsSeo.ogImage.url,
        width: blogsSeo.ogImage.width,
        height: blogsSeo.ogImage.height,
        alt: blogsSeo.ogImage.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [blogsSeo.ogImage.url],
  },
};

export default function BlogsPage() {
  return (
    <main>
      <JsonLd data={blogsSchema} />
      <BlogsLayoutSection />
    </main>
  );
}
