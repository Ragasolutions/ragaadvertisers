import Image from "next/image";
import { Phone, Send } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { homeContent } from "@/content/home";

export function LetsTalkSection() {
  const { letsTalk } = homeContent;

  return (
    <section
      aria-labelledby="lets-talk-heading"
      className="relative overflow-hidden border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-24 sm:py-28"
    >
      <Image
        src={letsTalk.backgroundImage.src}
        alt={letsTalk.backgroundImage.alt}
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-35 select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/60"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-script text-xl text-[var(--color-brand-green)] sm:text-2xl">
          {letsTalk.eyebrow}
        </p>

        <h2
          id="lets-talk-heading"
          className="mt-2 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
        >
          <span className="text-transparent [-webkit-text-stroke:1.5px_#171717] sm:[-webkit-text-stroke:2px_#171717]">
            {letsTalk.headingLine1}{" "}
          </span>
          <span className="text-[var(--color-brand-green)]">
            {letsTalk.headingLine2}
          </span>
        </h2>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink
            href={letsTalk.phoneCta.href}
            className="w-full px-8 py-4 text-base font-bold sm:w-auto"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{letsTalk.phoneCta.label}</span>
          </ButtonLink>

          <ButtonLink
            href={letsTalk.enquiryCta.href}
            variant="secondary"
            className="w-full px-8 py-4 text-base font-bold sm:w-auto"
          >
            <Send
              className="h-4 w-4 text-[var(--color-brand-green)]"
              aria-hidden="true"
            />
            <span>{letsTalk.enquiryCta.label}</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
