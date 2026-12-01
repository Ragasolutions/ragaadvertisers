import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Marketing Packages",
  alternates: { canonical: "/digital-marketing-packages/" },
};

export default function DigitalMarketingPackagesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold text-[#1b1b1b]">
        Digital Marketing Packages
      </h1>
    </main>
  );
}
