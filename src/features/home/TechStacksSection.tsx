import Image from "next/image";
import { Carousel } from "@/components/ui/Carousel";
import { homeContent } from "@/content/home";

export function TechStacksSection() {
  const { techStacks } = homeContent;

  const slides = techStacks.items.map((item) => (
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
      aria-labelledby="techstacks-heading"
      className="bg-[var(--color-bg-primary)] pt-16 pb-8 sm:pt-20 sm:pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="techstacks-heading"
            className="text-2xl font-extrabold tracking-tight text-[var(--color-brand-green)] sm:text-3xl lg:text-4xl"
          >
            {techStacks.heading}
          </h2>
          <h3 className="mt-2 text-lg font-medium text-[var(--color-text-primary)] sm:text-xl">
            {techStacks.subheading}
          </h3>
        </div>

        <div className="mt-10">
          <Carousel
            slides={slides}
            ariaLabel="Technology stacks"
            desktopPerPage={5}
            tabletPerPage={3}
            mobilePerPage={2}
            controlsPosition="sides"
          />
        </div>
      </div>
    </section>
  );
}
