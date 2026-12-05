import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutUsContent } from "@/content/about-us";

export function AboutFaqSection() {
  const { faq } = aboutUsContent;

  return (
    <section
      aria-labelledby="about-faq-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-faq-heading"
          title={faq.heading}
          showDivider={false}
        />

        <div className="mt-10">
          <Accordion items={faq.items} />
        </div>
      </div>
    </section>
  );
}
