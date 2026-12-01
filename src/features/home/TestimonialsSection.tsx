import Image from "next/image";
import { Quote } from "lucide-react";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

export function TestimonialsSection() {
  const { testimonials } = homeContent;

  const slides = testimonials.items.map((item) => (
    <article
      key={item.clientName}
      className="flex h-full flex-col justify-between rounded-xl bg-[var(--color-brand-green)] p-7 text-white shadow-sm sm:p-9"
    >
      <div>
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white"
        >
          <Quote className="h-5 w-5" />
        </span>

        <p className="mt-5 text-sm leading-relaxed text-white/95 sm:text-base">
          {item.quote}
        </p>
      </div>

      <div className="mt-7 flex items-center gap-3.5 border-t border-white/25 pt-5">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-xs">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            sizes="56px"
            className="h-full w-full rounded-full object-contain"
          />
        </div>
        <h3 className="text-base font-bold text-white sm:text-lg">
          {item.clientName}
        </h3>
      </div>
    </article>
  ));

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[var(--color-bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="testimonials-heading"
          title={testimonials.heading}
        />

        <div className="mt-12">
          <Carousel
            slides={slides}
            ariaLabel="Client testimonials"
            desktopPerPage={2}
            tabletPerPage={1}
            mobilePerPage={1}
          />
        </div>
      </div>
    </section>
  );
}
