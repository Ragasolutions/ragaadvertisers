import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ppcContent } from "@/content/ppc-packages";
import { cn } from "@/lib/utils";

export function PpcPackagesPricingSection() {
  const { packagesIntro, summaryTable, comparisonTable } = ppcContent;

  return (
    <section
      aria-labelledby="ppc-designed-heading"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section 4: PPC Packages Introduction */}
        <div className="max-w-4xl">
          <h2
            id="ppc-designed-heading"
            className="font-heading text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
          >
            {packagesIntro.heading}
          </h2>

          <div className="mt-4 space-y-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
            {packagesIntro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h2 className="mt-9 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            <Link
              href={packagesIntro.plansHref}
              className="inline-flex items-center gap-2 text-[var(--color-brand-green)] underline-offset-4 transition-colors hover:text-[var(--color-brand-green-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
            >
              <span>{packagesIntro.plansHeading}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </h2>
        </div>

        {/* Section 5: Summary Pricing Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-card)]">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm sm:text-base">
            <caption className="sr-only">
              Summary of Raga Advertisers PPC management packages and monthly fees
            </caption>
            <thead>
              <tr className="bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]">
                {summaryTable.headers.map((header, idx) => (
                  <th
                    key={header}
                    scope="col"
                    className={cn(
                      "border-b border-[var(--color-border-subtle)] px-4 py-4 font-bold sm:px-6",
                      idx < summaryTable.headers.length - 1 &&
                        "border-r border-[var(--color-border-subtle)]"
                    )}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {summaryTable.rows.map((row, idx) => {
                const isRecommended = idx === 1 || idx === 2;
                return (
                  <tr
                    key={row.packageName}
                    className={cn(
                      "transition-colors",
                      isRecommended
                        ? "bg-[var(--color-brand-green-tint)]/35 hover:bg-[var(--color-brand-green-tint)]/60"
                        : "bg-white hover:bg-[var(--color-bg-secondary)]/70"
                    )}
                  >
                    <td className="border-r border-[var(--color-border-subtle)] px-4 py-4 font-semibold text-[var(--color-text-primary)] sm:px-6">
                      {row.packageName}
                    </td>
                    <td className="border-r border-[var(--color-border-subtle)] px-4 py-4 sm:px-6">
                      <span className="block text-xs font-medium text-[var(--color-text-secondary)] sm:text-sm">
                        Starts from
                      </span>
                      <span className="mt-1.5 inline-block rounded-md border border-[var(--color-brand-green)]/30 bg-[var(--color-brand-green-tint)] px-3 py-1 font-bold text-[#3D8201]">
                        {row.monthlyFee}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[var(--color-text-secondary)] sm:px-6">
                      {row.bestFor}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Section 6: Full Feature Comparison Table */}
        <div className="mt-12">
          <p className="mb-2 text-xs font-medium text-[var(--color-text-secondary)] lg:hidden">
            Swipe horizontally to compare all four PPC package columns.
          </p>
          <div
            role="region"
            aria-label="PPC packages feature comparison table"
            tabIndex={0}
            className="overflow-x-auto rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
          >
            <table className="w-full min-w-[680px] border-collapse text-sm sm:text-base">
              <caption className="sr-only">
                Detailed comparison of Starter, Growth, Professional, and Enterprise PPC package features
              </caption>
              <thead>
                <tr>
                  {comparisonTable.headers.map((header, index) => {
                    const isHighlightedCol = index === 2 || index === 3;
                    return (
                      <th
                        key={header}
                        scope="col"
                        className={cn(
                          "border-b border-[var(--color-border-subtle)] px-4 py-4 font-bold sm:px-5",
                          index === 0
                            ? "sticky left-0 z-10 border-r border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] text-left text-[var(--color-text-primary)] sm:px-6"
                            : isHighlightedCol
                              ? "border-r border-[var(--color-border-subtle)] border-t-2 border-t-[var(--color-brand-green)] bg-[var(--color-brand-green-tint)] text-center text-[#3D8201]"
                              : index < comparisonTable.headers.length - 1
                                ? "border-r border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] text-center text-[var(--color-text-primary)]"
                                : "bg-[var(--color-bg-secondary)] text-center text-[var(--color-text-primary)]"
                        )}
                      >
                        {header}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle)]">
                {comparisonTable.rows.map((row) => (
                  <tr key={row.feature} className="bg-white transition-colors hover:bg-[var(--color-bg-secondary)]/50">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-r border-[var(--color-border-subtle)] bg-white px-4 py-3.5 text-left font-semibold text-[var(--color-text-primary)] sm:px-6"
                    >
                      {row.feature}
                    </th>
                    <td className="border-r border-[var(--color-border-subtle)] px-4 py-3.5 text-center font-medium text-[var(--color-text-primary)]">
                      <span
                        className={
                          row.starter === "✔"
                            ? "font-bold text-[#3D8201]"
                            : row.starter === "—"
                              ? "text-[var(--color-text-secondary)]"
                              : "text-[var(--color-text-primary)]"
                        }
                      >
                        {row.starter}
                      </span>
                    </td>
                    <td className="border-r border-[var(--color-border-subtle)] bg-[var(--color-brand-green-tint)]/30 px-4 py-3.5 text-center font-medium text-[var(--color-text-primary)]">
                      <span
                        className={
                          row.growth === "✔"
                            ? "font-bold text-[#3D8201]"
                            : row.growth === "—"
                              ? "text-[var(--color-text-secondary)]"
                              : "font-semibold text-[var(--color-text-primary)]"
                        }
                      >
                        {row.growth}
                      </span>
                    </td>
                    <td className="border-r border-[var(--color-border-subtle)] bg-[var(--color-brand-green-tint)]/30 px-4 py-3.5 text-center font-medium text-[var(--color-text-primary)]">
                      <span
                        className={
                          row.professional === "✔"
                            ? "font-bold text-[#3D8201]"
                            : row.professional === "—"
                              ? "text-[var(--color-text-secondary)]"
                              : "font-semibold text-[var(--color-text-primary)]"
                        }
                      >
                        {row.professional}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center font-medium text-[var(--color-text-primary)]">
                      <span
                        className={
                          row.enterprise === "✔"
                            ? "font-bold text-[#3D8201]"
                            : row.enterprise === "—"
                              ? "text-[var(--color-text-secondary)]"
                              : "font-semibold text-[var(--color-text-primary)]"
                        }
                      >
                        {row.enterprise}
                      </span>
                    </td>
                  </tr>
                ))}

                {/* CTA Row */}
                <tr className="bg-[var(--color-bg-secondary)]">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-r border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] px-4 py-4 text-left font-semibold text-[var(--color-text-primary)] sm:px-6"
                  >
                    Get Started
                  </th>
                  {comparisonTable.ctas.map((cta, index) => {
                    const isPrimaryHighlight = index === 1 || index === 2;
                    return (
                      <td
                        key={cta.label}
                        className={cn(
                          "px-3 py-4 text-center",
                          index < comparisonTable.ctas.length - 1 &&
                            "border-r border-[var(--color-border-subtle)]",
                          isPrimaryHighlight && "bg-[var(--color-brand-green-tint)]/45"
                        )}
                      >
                        <Link
                          href={cta.href}
                          className={cn(
                            "inline-flex min-h-[44px] items-center justify-center rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]",
                            isPrimaryHighlight
                              ? "bg-[var(--color-brand-green)] text-white hover:bg-[var(--color-brand-green-hover)] shadow-xs"
                              : "border border-[var(--color-border-subtle)] bg-white text-[var(--color-text-primary)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)]"
                          )}
                        >
                          {cta.label}
                        </Link>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
