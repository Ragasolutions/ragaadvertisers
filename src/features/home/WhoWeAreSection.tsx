import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { homeContent } from "@/content/home";

export function WhoWeAreSection() {
  const { whoWeAre } = homeContent;

  return (
    <section
      aria-labelledby="who-we-are-heading"
      className="bg-[var(--color-bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-2xl border-2 border-[var(--color-brand-green)] bg-white p-2 shadow-[var(--shadow-card)]">
            <Image
              src={whoWeAre.image.src}
              alt={whoWeAre.image.alt}
              width={whoWeAre.image.width}
              height={whoWeAre.image.height}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
          </div>

          <div className="flex flex-col items-start gap-4">
            <p className="font-script text-xl text-[var(--color-brand-green)] sm:text-2xl">
              {whoWeAre.eyebrow}
            </p>
            <h2
              id="who-we-are-heading"
              className="text-2xl font-bold leading-snug tracking-tight text-[var(--color-brand-green)] sm:text-3xl lg:text-4xl"
            >
              {whoWeAre.heading}
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-text-secondary)]">
              {whoWeAre.description}
            </p>
            <div className="pt-2">
              <ButtonLink href={whoWeAre.cta.href} variant="dark" className="px-7 py-3">
                <span>{whoWeAre.cta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
