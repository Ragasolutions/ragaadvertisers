"use client";

import type { FormEvent } from "react";
import { photographyContent } from "@/content/photography";

const inputBaseClass =
  "w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/60 px-4 py-3 text-[15px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]/80 transition-colors focus:border-[var(--color-brand-green)] focus:bg-white focus:outline-none";

export function PhotographyEnquiryForm() {
  const { fields, submitLabel } = photographyContent.enquiry.form;

  const handlePreventSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form
      noValidate
      onSubmit={handlePreventSubmit}
      className="space-y-4"
      aria-label="Photography enquiry form"
    >
      <div>
        <label htmlFor="photography-name" className="sr-only">
          {fields.name.label}
        </label>
        <input
          id="photography-name"
          name="your-name"
          type="text"
          autoComplete="name"
          placeholder={fields.name.placeholder}
          className={inputBaseClass}
        />
      </div>

      <div>
        <label htmlFor="photography-email" className="sr-only">
          {fields.email.label}
        </label>
        <input
          id="photography-email"
          name="your-email"
          type="email"
          autoComplete="email"
          placeholder={fields.email.placeholder}
          className={inputBaseClass}
        />
      </div>

      <div>
        <label htmlFor="photography-phone" className="sr-only">
          {fields.phone.label}
        </label>
        <input
          id="photography-phone"
          name="your-phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder={fields.phone.placeholder}
          className={inputBaseClass}
        />
      </div>

      <div>
        <label htmlFor="photography-subject" className="sr-only">
          {fields.subject.label}
        </label>
        <input
          id="photography-subject"
          name="your-subject"
          type="text"
          placeholder={fields.subject.placeholder}
          className={inputBaseClass}
        />
      </div>

      <div>
        <label htmlFor="photography-message" className="sr-only">
          {fields.message.label}
        </label>
        <textarea
          id="photography-message"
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
