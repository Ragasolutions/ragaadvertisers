"use client";

import type { FormEvent } from "react";
import { contactUsContent } from "@/content/contact-us";

const inputBaseClass =
  "w-full border-0 border-b border-[var(--color-border-subtle)] bg-transparent px-0 py-3 text-[15px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/75 transition-colors focus:border-b-2 focus:border-[var(--color-brand-green)] focus:outline-none";

const labelClass =
  "block text-sm font-semibold text-[var(--color-text-primary)]";

export function ContactEnquiryForm() {
  const { fields, submitLabel } = contactUsContent.form;

  const handlePreventSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form
      noValidate
      onSubmit={handlePreventSubmit}
      className="space-y-6"
      aria-label="Enquiry form"
    >
      <div>
        <label htmlFor="contact-first-name" className={labelClass}>
          {fields.firstName.label}
        </label>
        <input
          id="contact-first-name"
          name="firstName"
          type="text"
          autoComplete="given-name"
          placeholder={fields.firstName.placeholder}
          className={inputBaseClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {fields.email.label}{" "}
            <span aria-hidden="true" className="text-red-600">
              *
            </span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={fields.email.placeholder}
            className={inputBaseClass}
          />
        </div>

        <div>
          <label htmlFor="contact-mobile" className={labelClass}>
            {fields.mobile.label}{" "}
            <span aria-hidden="true" className="text-red-600">
              *
            </span>
          </label>
          <input
            id="contact-mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder={fields.mobile.placeholder}
            className={inputBaseClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          {fields.subject.label}
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder={fields.subject.placeholder}
          className={inputBaseClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          {fields.message.label}{" "}
          <span aria-hidden="true" className="text-red-600">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder={fields.message.placeholder}
          className={`${inputBaseClass} min-h-[120px] resize-none`}
        />
      </div>

      <div className="pt-2 text-left">
        <button
          type="submit"
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--color-brand-green)] px-7 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[var(--color-brand-green-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
