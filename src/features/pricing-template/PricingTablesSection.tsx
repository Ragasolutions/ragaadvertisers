import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  PricingComparisonTableConfig,
  PricingPackagesIntroConfig,
  PricingPreTableSectionConfig,
  PricingSectionSurface,
  PricingSummaryTableConfig,
} from "@/types/pricing";

interface PricingTablesSectionProps {
  idPrefix: string;
  preTableSection?: PricingPreTableSectionConfig;
  preTableSurface?: PricingSectionSurface;
  packagesIntro: PricingPackagesIntroConfig;
  summaryTable: PricingSummaryTableConfig;
  comparisonTable: PricingComparisonTableConfig;
  tablesSurface?: PricingSectionSurface;
}

function getComparisonValueClass(value: string, isHighlightedColumn?: boolean): string {
  if (value === "✔") {
    return "font-bold text-[#3D8201]";
  }
  if (value === "—") {
    return "text-[var(--color-text-secondary)]";
  }
  if (isHighlightedColumn) {
    return "font-semibold text-[var(--color-text-primary)]";
  }
  return "text-[var(--color-text-primary)]";
}

export function PricingTablesSection({
  idPrefix,
  preTableSection,
  preTableSurface = "primary",
  packagesIntro,
  summaryTable,
  comparisonTable,
  tablesSurface = "primary",
}: PricingTablesSectionProps) {
  const preTableHeadingId = `${idPrefix}-pre-table-heading`;
  const designedHeadingId = `${idPrefix}-designed-heading`;
  const plansHeadingId = `${idPrefix}-plans-heading`;
  const hasPackagesIntro =
    Boolean(packagesIntro.heading) ||
    Boolean(packagesIntro.paragraphs && packagesIntro.paragraphs.length > 0);
  const isWideMatrix = comparisonTable.columns.length >= 5;

  return (
    <>
      {preTableSection && (
        <section
          aria-labelledby={preTableHeadingId}
          className={cn(
            "border-b border-[var(--color-border-subtle)] py-14 sm:py-16",
            preTableSurface === "secondary"
              ? "bg-[var(--color-bg-secondary)]"
              : "bg-[var(--color-bg-primary)]"
          )}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <h2
                id={preTableHeadingId}
                className="font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl"
              >
                {preTableSection.heading}
              </h2>

              {preTableSection.intro && (
                <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
                  {preTableSection.intro}
                </p>
              )}

              {preTableSection.listIntro && (
                <p className="mt-5 text-base font-semibold text-[var(--color-text-primary)]">
                  {preTableSection.listIntro}
                </p>
              )}

              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {preTableSection.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border border-[var(--color-border-subtle)] px-4 py-3 text-sm font-medium text-[var(--color-text-primary)] sm:text-base",
                      preTableSurface === "secondary"
                        ? "bg-white"
                        : "bg-[var(--color-bg-secondary)]"
                    )}
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[var(--color-brand-green)]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {preTableSection.closingNote && (
                <p className="mt-5 text-base leading-relaxed text-[var(--color-text-secondary)]">
                  {preTableSection.closingNote}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <section
        aria-labelledby={packagesIntro.heading ? designedHeadingId : plansHeadingId}
        className={cn(
          "border-b border-[var(--color-border-subtle)] py-14 sm:py-16",
          tablesSurface === "secondary"
            ? "bg-[var(--color-bg-secondary)]"
            : "bg-[var(--color-bg-primary)]"
        )}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {packagesIntro.heading && (
              <h2
                id={designedHeadingId}
                className="font-heading text-2xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
              >
                {packagesIntro.heading}
              </h2>
            )}

            {packagesIntro.paragraphs && packagesIntro.paragraphs.length > 0 && (
              <div className="mt-4 space-y-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
                {packagesIntro.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}

            <h2
              id={plansHeadingId}
              className={cn(
                "font-heading text-2xl font-bold tracking-tight text-[var(--color-brand-green)] sm:text-3xl",
                hasPackagesIntro && "mt-9"
              )}
            >
              {packagesIntro.plansHref ? (
                <Link
                  href={packagesIntro.plansHref}
                  className="inline-flex items-center gap-2 text-[var(--color-brand-green)] underline-offset-4 transition-colors hover:text-[var(--color-brand-green-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                >
                  <span>{packagesIntro.plansHeading}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              ) : (
                <span>{packagesIntro.plansHeading}</span>
              )}
            </h2>
          </div>

          {/* Summary Pricing Table */}
          <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-card)]">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm sm:text-base">
              <caption className="sr-only">{summaryTable.caption}</caption>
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
                {summaryTable.rows.map((row) => (
                  <tr
                    key={row.id}
                    className={cn(
                      "transition-colors",
                      row.highlighted
                        ? "bg-[var(--color-brand-green-tint)]/35 hover:bg-[var(--color-brand-green-tint)]/60"
                        : "bg-white hover:bg-[var(--color-bg-secondary)]/70"
                    )}
                  >
                    <td className="border-r border-[var(--color-border-subtle)] px-4 py-4 font-semibold text-[var(--color-text-primary)] sm:px-6">
                      {row.packageName}
                    </td>
                    <td className="border-r border-[var(--color-border-subtle)] px-4 py-4 sm:px-6">
                      {row.pricePrefix && (
                        <span className="block text-xs font-medium text-[var(--color-text-secondary)] sm:text-sm">
                          {row.pricePrefix}
                        </span>
                      )}
                      <span
                        className={cn(
                          "inline-block rounded-md border border-[var(--color-brand-green)]/30 bg-[var(--color-brand-green-tint)] px-3 py-1 font-bold text-[#3D8201]",
                          row.pricePrefix && "mt-1.5"
                        )}
                      >
                        {row.price}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[var(--color-text-secondary)] sm:px-6">
                      {row.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Dynamic N-Column Comparison Matrix */}
          <div className="mt-12">
            <p className="mb-2 text-xs font-medium text-[var(--color-text-secondary)] lg:hidden">
              {comparisonTable.swipeHint ??
                `Swipe horizontally to compare all ${comparisonTable.columns.length} package columns.`}
            </p>
            <div
              role="region"
              aria-label={comparisonTable.ariaLabel}
              tabIndex={0}
              className="overflow-x-auto rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
            >
              <table
                className={cn(
                  "w-full border-collapse text-sm sm:text-base",
                  isWideMatrix ? "min-w-[820px]" : "min-w-[680px]"
                )}
              >
                <caption className="sr-only">{comparisonTable.caption}</caption>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="sticky left-0 z-10 border-b border-r border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] px-4 py-4 text-left font-bold text-[var(--color-text-primary)] sm:px-6"
                    >
                      {comparisonTable.featureHeader}
                    </th>
                    {comparisonTable.columns.map((column, index) => (
                      <th
                        key={column.id}
                        scope="col"
                        className={cn(
                          "border-b border-[var(--color-border-subtle)] px-4 py-4 text-center font-bold sm:px-5",
                          index < comparisonTable.columns.length - 1 &&
                            "border-r border-[var(--color-border-subtle)]",
                          column.highlighted
                            ? "border-t-2 border-t-[var(--color-brand-green)] bg-[var(--color-brand-green-tint)] text-[#3D8201]"
                            : "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]"
                        )}
                      >
                        {column.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-subtle)]">
                  {comparisonTable.rows.map((row) => (
                    <tr
                      key={row.id ?? row.feature}
                      className={cn(
                        "transition-colors",
                        row.isPriceRow
                          ? "bg-[var(--color-bg-secondary)]/70"
                          : "bg-white hover:bg-[var(--color-bg-secondary)]/50"
                      )}
                    >
                      <th
                        scope="row"
                        className={cn(
                          "sticky left-0 z-10 border-r border-[var(--color-border-subtle)] px-4 py-3.5 text-left font-semibold text-[var(--color-text-primary)] sm:px-6",
                          row.isPriceRow ? "bg-[var(--color-bg-secondary)]" : "bg-white"
                        )}
                      >
                        {row.feature}
                      </th>
                      {comparisonTable.columns.map((column, colIndex) => {
                        const cellValue = row.values[colIndex] ?? "—";
                        return (
                          <td
                            key={`${row.id ?? row.feature}-${column.id}`}
                            className={cn(
                              "px-4 py-3.5 text-center font-medium",
                              colIndex < comparisonTable.columns.length - 1 &&
                                "border-r border-[var(--color-border-subtle)]",
                              column.highlighted &&
                                "bg-[var(--color-brand-green-tint)]/30"
                            )}
                          >
                            {row.isPriceRow ? (
                              <span className="font-bold text-[#3D8201]">
                                {cellValue}
                              </span>
                            ) : (
                              <span
                                className={getComparisonValueClass(
                                  cellValue,
                                  column.highlighted
                                )}
                              >
                                {cellValue}
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* Bottom CTA Row */}
                  <tr className="bg-[var(--color-bg-secondary)]">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-r border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] px-4 py-4 text-left font-semibold text-[var(--color-text-primary)] sm:px-6"
                    >
                      {comparisonTable.ctaRowLabel ?? "Get Started"}
                    </th>
                    {comparisonTable.columns.map((column, index) => (
                      <td
                        key={`${column.id}-cta`}
                        className={cn(
                          "px-3 py-4 text-center",
                          index < comparisonTable.columns.length - 1 &&
                            "border-r border-[var(--color-border-subtle)]",
                          column.highlighted && "bg-[var(--color-brand-green-tint)]/45"
                        )}
                      >
                        <Link
                          href={column.cta.href}
                          className={cn(
                            "inline-flex min-h-[44px] items-center justify-center rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]",
                            column.highlighted
                              ? "bg-[var(--color-brand-green)] text-white shadow-xs hover:bg-[var(--color-brand-green-hover)]"
                              : "border border-[var(--color-border-subtle)] bg-white text-[var(--color-text-primary)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)]"
                          )}
                        >
                          {column.cta.label}
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
