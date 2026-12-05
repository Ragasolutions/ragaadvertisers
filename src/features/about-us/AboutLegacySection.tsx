import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { aboutUsContent } from "@/content/about-us";

export function AboutLegacySection() {
  const { legacy } = aboutUsContent;

  return (
    <section
      aria-labelledby="about-legacy-heading"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <p className="font-script text-xl text-[var(--color-brand-green)] sm:text-2xl">
              {legacy.eyebrow}
            </p>
            <h2
              id="about-legacy-heading"
              className="text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-4xl"
            >
              {legacy.heading}
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-[17px]">
              {legacy.description}
            </p>

            <ul className="grid w-full grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              {legacy.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[var(--color-text-primary)] sm:text-base"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <ButtonLink href={legacy.cta.href} className="px-8 py-3.5 text-base font-bold">
                <span>{legacy.cta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[var(--color-brand-green)] bg-white shadow-[var(--shadow-card)]">
              <div className="relative aspect-square w-full overflow-hidden bg-white">
                <Image
                  src={legacy.founder.image.src}
                  alt={legacy.founder.image.alt}
                  width={legacy.founder.image.width}
                  height={legacy.founder.image.height}
                  sizes="(min-width: 1024px) 460px, 90vw"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    {legacy.founder.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-neutral-200">
                    {legacy.founder.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
