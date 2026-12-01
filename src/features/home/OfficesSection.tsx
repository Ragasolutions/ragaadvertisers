import Image from "next/image";
import { homeContent } from "@/content/home";

export function OfficesSection() {
  const { offices } = homeContent;

  return (
    <section
      aria-labelledby="global-offices-heading"
      className="bg-[var(--color-bg-primary)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="global-offices-heading" className="sr-only">
          {offices.heading}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {offices.items.map((office) => (
            <article
              key={office.country}
              className="flex h-full flex-col items-center rounded-xl border border-[var(--color-brand-green)] bg-white p-5 text-center shadow-xs transition-colors hover:bg-[var(--color-brand-green-tint)]/35"
            >
              <div className="w-24 overflow-hidden rounded-lg border border-[var(--color-border-subtle)] shadow-2xs">
                <Image
                  src={office.flag.src}
                  alt={office.flag.alt}
                  width={office.flag.width}
                  height={office.flag.height}
                  sizes="96px"
                  className="aspect-[2/1] h-auto w-full object-cover"
                />
              </div>

              <h3 className="mt-4 text-sm font-extrabold tracking-wide text-[var(--color-text-primary)]">
                {office.country}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                {office.address}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
