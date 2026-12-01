"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import type { HomepageFaqItem } from "@/content/home";
import { cn } from "@/lib/utils";

interface AccordionProps {
  items: readonly HomepageFaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="divide-y divide-[var(--color-border-subtle)] overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-card)]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `faq-trigger-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div key={item.question}>
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleIndex(index)}
                className={cn(
                  "flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold transition-colors sm:px-6 sm:text-lg focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--color-brand-green)]",
                  isOpen
                    ? "bg-[var(--color-brand-green-tint)]/60 text-[var(--color-brand-green)]"
                    : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]"
                )}
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isOpen
                      ? "border-[var(--color-brand-green)] bg-[var(--color-brand-green)] text-white"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]"
                  )}
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="border-t border-[var(--color-border-subtle)] bg-white px-5 py-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:px-6 sm:text-base"
            >
              <p>{item.answer}</p>
              {item.serviceChips && item.serviceChips.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.serviceChips.map((chip) => (
                    <li key={chip.label}>
                      {chip.href ? (
                        <Link
                          href={chip.href}
                          className="inline-flex min-h-[36px] items-center rounded-full border border-[var(--color-brand-green)]/40 bg-[var(--color-brand-green-tint)] px-3.5 py-1 text-xs font-semibold text-[var(--color-brand-green)] transition-colors hover:bg-[var(--color-brand-green)] hover:text-white"
                        >
                          {chip.label}
                        </Link>
                      ) : (
                        <span className="inline-flex min-h-[36px] items-center rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] px-3.5 py-1 text-xs font-medium text-[var(--color-text-primary)]">
                          {chip.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
