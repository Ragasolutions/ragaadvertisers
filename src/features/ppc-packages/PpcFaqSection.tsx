import { SectionHeading } from "@/components/ui/SectionHeading";
import { ppcContent } from "@/content/ppc-packages";
import { PpcAccordion } from "@/features/ppc-packages/PpcAccordion";

export function PpcFaqSection() {
  const { faq } = ppcContent;

  return (
    <section
      aria-labelledby="ppc-faq-heading"
      className="bg-[var(--color-bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="ppc-faq-heading"
          title={faq.heading}
          showDivider={false}
        />

        <div className="mt-10">
          <PpcAccordion items={faq.items} />
        </div>
      </div>
    </section>
  );
}
