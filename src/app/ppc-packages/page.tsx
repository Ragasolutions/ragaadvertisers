import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PPC Packages",
  alternates: { canonical: "/ppc-packages/" },
};

export default function PpcPackagesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold text-[#1b1b1b]">PPC Packages</h1>
    </main>
  );
}
