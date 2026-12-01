import Image from "next/image";
import { Phone, Send } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Carousel } from "@/components/ui/Carousel";
import { homeContent } from "@/content/home";

export function DigitalStacksSection() {
  const { digitalStacks } = homeContent;

  const slides = digitalStacks.items.map((item) => (
    <div
      key={item.name}
      className="flex h-36 flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-4 text-center shadow-xs transition-colors hover:border-[var(--color-brand-green)]"
    >
      <div className="flex h-20 w-full items-center justify-center">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          sizes="(min-width: 1024px) 180px, 33vw"
          className="max-h-20 w-auto object-contain"
        />
      </div>
      <p className="text-xs font-semibold text-[var(--color-text-primary)]">
        {item.name}
      </p>
    </div>
  ));

  return (
    <section
      aria-labelledby="digital-stacks-heading"
      className="bg-[var(--color-bg-primary)] pt-6 pb-16 sm:pt-8 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="digital-stacks-heading"
          className="text-center text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
        >
          {digitalStacks.heading}
        </h2>

        <div className="mt-8">
          <Carousel
            slides={slides}
            ariaLabel="Digital marketing stacks"
            desktopPerPage={5}
            tabletPerPage={3}
            mobilePerPage={2}
            controlsPosition="sides"
          />
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href={digitalStacks.phoneCta.href} className="px-8">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{digitalStacks.phoneCta.label}</span>
          </ButtonLink>
          <ButtonLink href={digitalStacks.consultationCta.href} variant="dark" className="px-8">
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{digitalStacks.consultationCta.label}</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
