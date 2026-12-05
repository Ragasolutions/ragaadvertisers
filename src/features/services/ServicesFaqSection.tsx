import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesContent } from "@/content/services";

export function ServicesFaqSection() {
  const { faq } = servicesContent;

  return (
    <section
      aria-labelledby="services-faq-heading"
      className="bg-[var(--color-bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="services-faq-heading"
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
