import Image from "next/image";
import { Phone, Send } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Carousel } from "@/components/ui/Carousel";
import { aboutUsContent } from "@/content/about-us";
import type { StackItem } from "@/content/home";

function renderStackTiles(items: readonly StackItem[]) {
  return items.map((item) => (
    <div
      key={item.name}
      className="mx-auto flex h-36 w-full max-w-[195px] items-center justify-center rounded-2xl border border-[var(--color-text-primary)]/20 bg-white p-4 text-center shadow-xs transition-colors hover:border-[var(--color-brand-green)]"
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        sizes="(min-width: 1024px) 195px, 33vw"
        className="max-h-24 w-auto object-contain"
      />
      <span className="sr-only">{item.name}</span>
    </div>
  ));
}

export function AboutStacksSection() {
  const { stacks } = aboutUsContent;

  return (
    <section
      aria-labelledby="about-techstacks-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="about-techstacks-heading"
            className="text-2xl font-extrabold tracking-tight text-[var(--color-brand-green)] sm:text-3xl lg:text-4xl"
          >
            {stacks.techHeading}
          </h2>
          <h3 className="mt-2 text-lg font-medium text-[var(--color-text-primary)] sm:text-xl">
            {stacks.techSubheading}
          </h3>
        </div>

        <div className="mt-10">
          <Carousel
            slides={renderStackTiles(stacks.techItems)}
            ariaLabel="Technology stacks"
            desktopPerPage={5}
            tabletPerPage={3}
            mobilePerPage={2}
            controlsPosition="sides"
          />
        </div>

        <div className="mt-14">
          <h2
            id="about-digital-stacks-heading"
            className="text-center text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
          >
            {stacks.digitalHeading}
          </h2>

          <div className="mt-8">
            <Carousel
              slides={renderStackTiles(stacks.digitalItems)}
              ariaLabel="Digital marketing stacks"
              desktopPerPage={5}
              tabletPerPage={3}
              mobilePerPage={2}
              controlsPosition="sides"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href={stacks.phoneCta.href} className="w-full px-8 sm:w-auto">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{stacks.phoneCta.label}</span>
          </ButtonLink>
          <ButtonLink
            href={stacks.enquiryCta.href}
            variant="dark"
            className="w-full px-8 sm:w-auto"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{stacks.enquiryCta.label}</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
