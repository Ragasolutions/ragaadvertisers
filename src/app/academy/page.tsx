import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academy",
  alternates: { canonical: "/academy/" },
};

export default function AcademyPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold text-[#1b1b1b]">Academy</h1>
    </main>
  );
}
