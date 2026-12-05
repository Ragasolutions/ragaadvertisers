import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { aboutUsContent } from "@/content/about-us";

export function AboutApproachSection() {
  const { approach } = aboutUsContent;

  return (
    <section
      aria-labelledby="about-approach-heading"
      className="bg-[var(--color-bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col items-start gap-4">
            <h2
              id="about-approach-heading"
              className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl lg:text-4xl"
            >
              {approach.heading}
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-text-secondary)]">
              {approach.description}
            </p>

            <h3 className="mt-2 text-lg font-bold text-[var(--color-brand-green)] sm:text-xl">
              {approach.keySuccessHeading}
            </h3>

            <ul className="flex flex-col gap-3">
              {approach.items.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[var(--color-text-primary)]">
                      {item.title}:
                    </strong>{" "}
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <ButtonLink href={approach.cta.href} variant="dark" className="px-7 py-3">
                <span>{approach.cta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border-2 border-[var(--color-brand-green)] bg-white p-2 shadow-[var(--shadow-card)]">
            <Image
              src={approach.image.src}
              alt={approach.image.alt}
              width={approach.image.width}
              height={approach.image.height}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
