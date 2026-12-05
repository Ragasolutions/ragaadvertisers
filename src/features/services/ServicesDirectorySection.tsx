import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Camera,
  Code2,
  Gem,
  HeartPulse,
  Laptop,
  Megaphone,
  Mic,
  Monitor,
  Newspaper,
  Palette,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesContent, type ServiceCardIconKey } from "@/content/services";
import { cn } from "@/lib/utils";

function DirectoryServiceIcon({ iconKey }: { iconKey: ServiceCardIconKey }) {
  switch (iconKey) {
    case "code":
      return <Code2 className="h-7 w-7" aria-hidden="true" />;
    case "megaphone":
      return <Megaphone className="h-7 w-7" aria-hidden="true" />;
    case "award":
      return <Award className="h-7 w-7" aria-hidden="true" />;
    case "palette":
      return <Palette className="h-7 w-7" aria-hidden="true" />;
    case "laptop":
      return <Laptop className="h-7 w-7" aria-hidden="true" />;
    case "camera":
      return <Camera className="h-7 w-7" aria-hidden="true" />;
    case "newspaper":
      return <Newspaper className="h-7 w-7" aria-hidden="true" />;
    case "mic":
      return <Mic className="h-7 w-7" aria-hidden="true" />;
    case "target":
      return <Target className="h-7 w-7" aria-hidden="true" />;
    case "monitor":
      return <Monitor className="h-7 w-7" aria-hidden="true" />;
    case "users":
      return <Users className="h-7 w-7" aria-hidden="true" />;
    case "spark":
      return <Sparkles className="h-7 w-7" aria-hidden="true" />;
    case "heart-pulse":
      return <HeartPulse className="h-7 w-7" aria-hidden="true" />;
    case "building":
      return <Building2 className="h-7 w-7" aria-hidden="true" />;
    case "gem":
      return <Gem className="h-7 w-7" aria-hidden="true" />;
  }
}

export function ServicesDirectorySection() {
  const { directory } = servicesContent;

  return (
    <section
      aria-labelledby="services-directory-heading"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            id="services-directory-heading"
            title={directory.heading}
          />
          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
            {directory.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {directory.cards.map((card, index) => (
            <div
              key={card.id}
              className={cn(
                "flex h-full flex-col",
                index === directory.cards.length - 1 &&
                  directory.cards.length % 2 === 1 &&
                  "md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.875rem)] lg:col-span-1 lg:max-w-none"
              )}
            >
              <article className="flex flex-1 flex-col items-center rounded-[21px] bg-[var(--color-brand-green)] px-7 py-9 text-center text-white shadow-sm transition-colors duration-200 hover:bg-[var(--color-brand-green-hover)]">
                <div className="flex h-15 w-15 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <DirectoryServiceIcon iconKey={card.iconKey} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {card.href ? (
                    <Link
                      href={card.href}
                      className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {card.title}
                    </Link>
                  ) : (
                    card.title
                  )}
                </h3>

                <p className="mt-3.5 text-sm leading-relaxed text-white/95 sm:text-[15px]">
                  {card.description}
                </p>
              </article>

              <div className="mt-4 flex justify-center">
                <ButtonLink href={card.cta.href} variant="dark" className="px-6">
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
