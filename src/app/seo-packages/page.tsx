import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Packages",
  alternates: { canonical: "/seo-packages/" },
};

export default function SeoPackagesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold text-[#1b1b1b]">SEO Packages</h1>
    </main>
  );
}
