import Image from "next/image";
import { homeContent } from "@/content/home";

export function StatsSection() {
  const { stats } = homeContent;

  return (
    <section
      aria-labelledby="stats-heading"
      className="relative overflow-hidden bg-[var(--color-brand-green)] py-12 text-white sm:py-16"
    >
      <Image
        src={stats.backgroundImage.src}
        alt={stats.backgroundImage.alt}
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-15 mix-blend-multiply select-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="stats-heading" className="sr-only">
          Key Agency Metrics
        </h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {stats.items.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center px-3 py-2 text-center"
            >
              <p className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-white/95 sm:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
