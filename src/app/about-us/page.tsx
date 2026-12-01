import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  alternates: { canonical: "/about-us/" },
};

export default function AboutUsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold text-[#1b1b1b]">About Us</h1>
    </main>
  );
}
