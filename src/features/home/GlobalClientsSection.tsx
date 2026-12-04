import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent, type ClientLogoItem } from "@/content/home";

function renderClientCard(item: ClientLogoItem) {
  return (
    <div
      key={item.name}
      className="flex h-28 items-center justify-center rounded-2xl border border-[var(--color-brand-green)]/40 bg-white p-3 shadow-2xs transition-colors hover:border-[var(--color-brand-green)]"
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        sizes="(min-width: 1024px) 180px, 33vw"
        className="max-h-20 w-auto object-contain"
      />
    </div>
  );
}

export function GlobalClientsSection() {
  const { globalClients } = homeContent;

  return (
    <section
      aria-labelledby="global-clients-heading"
      className="border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border-2 border-[var(--color-brand-green)] bg-white p-5 shadow-[var(--shadow-card)] sm:p-10">
          <SectionHeading
            id="global-clients-heading"
            title={globalClients.heading}
            showDivider={false}
          />

          <div className="mt-10 flex flex-col gap-6">
            <Carousel
              slides={globalClients.rowOne.map(renderClientCard)}
              ariaLabel="Global clients row 1"
              desktopPerPage={5}
              tabletPerPage={3}
              mobilePerPage={2}
              controlsPosition="sides"
            />

            <Carousel
              slides={globalClients.rowTwo.map(renderClientCard)}
              ariaLabel="Global clients row 2"
              desktopPerPage={5}
              tabletPerPage={3}
              mobilePerPage={2}
              controlsPosition="sides"
            />
          </div>

          <div className="mt-10 flex justify-center">
            <ButtonLink href={globalClients.cta.href} className="px-8">
              <span>{globalClients.cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
