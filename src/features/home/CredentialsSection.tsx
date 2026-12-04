import Image from "next/image";
import { Carousel } from "@/components/ui/Carousel";
import { homeContent } from "@/content/home";

export function CredentialsSection() {
  const { credentials } = homeContent;

  const slides = credentials.map((item) => (
    <div
      key={item.id}
      className="mx-auto flex h-32 w-full max-w-[190px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-text-primary)]/65 bg-white p-3.5 transition-colors hover:border-[var(--color-brand-green)]"
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        sizes="(min-width: 1024px) 190px, 33vw"
        className="max-h-24 w-auto object-contain"
      />
    </div>
  ));

  return (
    <section
      aria-labelledby="credentials-heading"
      className="bg-[var(--color-bg-primary)] pt-2 pb-14 sm:pt-4 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="credentials-heading" className="sr-only">
          Certifications and Partner Credentials
        </h2>
        <div className="rounded-2xl border-2 border-[var(--color-brand-green)] bg-white px-4 py-6 shadow-xs sm:px-8 sm:py-7">
          <Carousel
            slides={slides}
            ariaLabel="Partner credentials"
            desktopPerPage={5}
            tabletPerPage={3}
            mobilePerPage={1}
            controlsPosition="sides"
          />
        </div>

        <div
          aria-hidden="true"
          className="mx-auto mt-12 h-1 w-24 rounded-full bg-[var(--color-brand-green)]"
        />
      </div>
    </section>
  );
}
