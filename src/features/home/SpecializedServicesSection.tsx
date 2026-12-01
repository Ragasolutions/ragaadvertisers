import { ArrowRight, Building2, Gem, HeartPulse } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { homeContent, type ServiceCardData } from "@/content/home";
import { cn } from "@/lib/utils";

function IndustryIcon({ iconKey }: { iconKey: ServiceCardData["iconKey"] }) {
  switch (iconKey) {
    case "gem":
      return <Gem className="h-8 w-8" aria-hidden="true" />;
    case "building":
      return <Building2 className="h-8 w-8" aria-hidden="true" />;
    default:
      return <HeartPulse className="h-8 w-8" aria-hidden="true" />;
  }
}

export function SpecializedServicesSection() {
  const { specializedServices } = homeContent;

  return (
    <section
      aria-labelledby="specialized-marketing-heading"
      className="bg-[var(--color-bg-primary)] pt-4 pb-16 sm:pt-6 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="specialized-marketing-heading" className="sr-only">
          Specialized Industry Marketing Solutions
        </h2>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {specializedServices.map((card, index) => (
            <div
              key={card.id}
              className={cn(
                "flex h-full flex-col",
                index === 2 &&
                  "md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.875rem)] lg:col-span-1 lg:max-w-none"
              )}
            >
              <article className="flex flex-1 flex-col items-center rounded-[21px] bg-[var(--color-brand-green)] px-7 py-9 text-center text-white shadow-sm transition-colors duration-200 hover:bg-[var(--color-brand-green-hover)]">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <IndustryIcon iconKey={card.iconKey} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {card.title}
                </h3>

                <p className="mt-3.5 text-sm leading-relaxed text-white/95 sm:text-[15px]">
                  {card.description}
                </p>
              </article>

              <div className="mt-4 flex justify-center">
                <ButtonLink href={card.cta.href} variant="dark" className="px-7">
                  <span>{card.cta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
