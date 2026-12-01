import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Development Packages",
  alternates: { canonical: "/website-development-packages/" },
};

export default function WebsiteDevelopmentPackagesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold text-[#1b1b1b]">
        Website Development Packages
      </h1>
    </main>
  );
}
