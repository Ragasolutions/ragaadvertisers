import { Award, BookOpen, Briefcase, Clock, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { academyContent } from "@/content/academy";

function PillarIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <Award className="h-6 w-6" aria-hidden="true" />;
    case 1:
      return <BookOpen className="h-6 w-6" aria-hidden="true" />;
    case 2:
      return <Wrench className="h-6 w-6" aria-hidden="true" />;
    case 3:
      return <Clock className="h-6 w-6" aria-hidden="true" />;
    default:
      return <Briefcase className="h-6 w-6" aria-hidden="true" />;
  }
}

export function AcademyWhyChooseSection() {
  const { whyChoose } = academyContent;

  return (
    <section
      aria-labelledby="why-choose-academy-heading"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            id="why-choose-academy-heading"
            title={whyChoose.heading}
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
            {whyChoose.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {whyChoose.pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className="flex flex-col items-center rounded-[21px] bg-[var(--color-brand-green)] px-5 py-7 text-center text-white shadow-sm transition-colors duration-200 hover:bg-[var(--color-brand-green-hover)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
                <PillarIcon index={index} />
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug text-white">
                {pillar.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/95">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
