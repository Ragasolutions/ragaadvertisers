"use client";

import type { FormEvent } from "react";
import { digitalMarketingCompanyContent } from "@/content/digital-marketing-company";

const inputBaseClass =
  "w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/60 px-4 py-3 text-[15px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/80 transition-colors focus:border-[var(--color-brand-green)] focus:bg-white focus:outline-none";

export function DigitalMarketingEnquiryForm() {
  const { fields, submitLabel } = digitalMarketingCompanyContent.enquiry.form;

  const handlePreventSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form
      noValidate
      onSubmit={handlePreventSubmit}
      className="space-y-4"
      aria-label="Digital marketing enquiry form"
    >
      <div>
        <label htmlFor="dm-company-name" className="sr-only">
          {fields.name.label}
        </label>
        <input
          id="dm-company-name"
          name="your-name"
          type="text"
          autoComplete="name"
          placeholder={fields.name.placeholder}
          className={inputBaseClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="dm-company-email" className="sr-only">
            {fields.email.label}
          </label>
          <input
            id="dm-company-email"
            name="your-email"
            type="email"
            autoComplete="email"
            placeholder={fields.email.placeholder}
            className={inputBaseClass}
          />
        </div>

        <div>
          <label htmlFor="dm-company-phone" className="sr-only">
            {fields.phone.label}
          </label>
          <input
            id="dm-company-phone"
            name="your-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder={fields.phone.placeholder}
            className={inputBaseClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="dm-company-subject" className="sr-only">
          {fields.subject.label}
        </label>
        <input
          id="dm-company-subject"
          name="your-subject"
          type="text"
          placeholder={fields.subject.placeholder}
          className={inputBaseClass}
        />
      </div>

      <div>
        <label htmlFor="dm-company-message" className="sr-only">
          {fields.message.label}
        </label>
        <textarea
          id="dm-company-message"
          name="your-message"
          rows={4}
          placeholder={fields.message.placeholder}
          className={`${inputBaseClass} min-h-[120px] resize-y`}
        />
      </div>

      <div className="pt-1">
        <button
          type="submit"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-brand-green)] bg-[var(--color-brand-green)] px-8 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:border-[var(--color-brand-green-hover)] hover:bg-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
