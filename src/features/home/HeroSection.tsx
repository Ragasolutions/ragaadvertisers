import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { homeContent } from "@/content/home";

export function HeroSection() {
  const { hero } = homeContent;

  return (
    <section className="relative flex min-h-[600px] items-center overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] pt-16 pb-12 sm:min-h-[680px] sm:pt-20 sm:pb-14 lg:min-h-[750px]">
      <Image
        src={hero.backgroundImage.src}
        alt={hero.backgroundImage.alt}
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-35 select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-white/55 to-white/85"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="font-heading tracking-tight">
          <span className="block text-5xl leading-[1.06] font-extrabold text-transparent [-webkit-text-stroke:1.5px_#171717] sm:text-6xl sm:[-webkit-text-stroke:2px_#171717] lg:text-[76px]">
            {hero.titleLine1}{" "}
          </span>
          <span className="block text-5xl leading-[1.06] font-extrabold text-transparent [-webkit-text-stroke:1.5px_#171717] sm:text-6xl sm:[-webkit-text-stroke:2px_#171717] lg:text-[76px]">
            {hero.titleLine2}{" "}
          </span>
          <span className="block text-5xl leading-[1.08] font-extrabold text-[var(--color-brand-green)] sm:text-6xl lg:text-[76px]">
            {hero.titleHighlight}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed font-medium text-[var(--color-text-primary)]/90 sm:text-lg">
          {hero.description}
        </p>

        <div className="mt-9 flex justify-center">
          <ButtonLink
            href={hero.cta.href}
            className="px-9 py-4 text-base font-bold"
          >
            <span>{hero.cta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto mt-14 h-10 w-0.5 rounded-full bg-[var(--color-brand-green)]"
        />
      </div>
    </section>
  );
}
