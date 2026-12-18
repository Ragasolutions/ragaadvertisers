import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ppcContent } from "@/content/ppc-packages";

export function PpcAdvertisingServicesSection() {
  const { googleAds, metaAds, whyMatters } = ppcContent.advertisingServices;

  const blocks = [
    {
      id: "ppc-google-ads-heading",
      heading: googleAds.heading,
      intro: googleAds.intro,
      bulletsIntro: undefined,
      bullets: googleAds.bullets,
      link: googleAds.link,
    },
    {
      id: "ppc-meta-ads-heading",
      heading: metaAds.heading,
      intro: metaAds.intro,
      bulletsIntro: undefined,
      bullets: metaAds.bullets,
      link: metaAds.link,
    },
    {
      id: "ppc-why-matters-heading",
      heading: whyMatters.heading,
      intro: whyMatters.intro,
      bulletsIntro: whyMatters.bulletsIntro,
      bullets: whyMatters.bullets,
      link: whyMatters.link,
    },
  ] as const;

  return (
    <section
      aria-label="Google Ads, Meta Ads and PPC Benefits Overview"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        {blocks.map((block) => (
          <div
            key={block.id}
            aria-labelledby={block.id}
            className="max-w-4xl rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] p-6 sm:p-8"
          >
            <h2
              id={block.id}
              className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
            >
              {block.heading}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {block.intro}
            </p>

            {block.bulletsIntro && (
              <p className="mt-3 text-base font-semibold text-[var(--color-text-primary)]">
                {block.bulletsIntro}
              </p>
            )}

            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[var(--color-text-primary)] sm:grid-cols-2 sm:text-base">
              {block.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5">
              <Link
                href={block.link.href}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[var(--color-brand-green)] underline underline-offset-4 hover:text-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
              >
                <span>{block.link.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
