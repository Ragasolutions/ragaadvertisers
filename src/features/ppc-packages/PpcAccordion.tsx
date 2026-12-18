"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { PpcFaqItem } from "@/content/ppc-packages";
import { cn } from "@/lib/utils";

interface PpcAccordionProps {
  items: readonly PpcFaqItem[];
}

export function PpcAccordion({ items }: PpcAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="divide-y divide-[var(--color-border-subtle)] overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-card)]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `ppc-faq-trigger-${index}`;
        const panelId = `ppc-faq-panel-${index}`;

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
                  "flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--color-brand-green)] sm:px-6 sm:text-lg",
                  isOpen
                    ? "bg-[var(--color-brand-green-tint)]/65 text-[var(--color-brand-green)]"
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
            </div>
          </div>
        );
      })}
    </div>
  );
}
