import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import type { SocialLinkItem } from "@/types/content";

function SocialIcon({ platform }: { platform: SocialLinkItem["platform"] }) {
  switch (platform) {
    case "instagram":
      return (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
  }
}

export function Footer() {
  const { brand, contact, footer } = siteConfig;

  return (
    <footer className="bg-[var(--color-footer-bg)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col items-start gap-5">
            <Link
              href="/"
              className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
              aria-label="Raga Advertisers Home"
            >
              <Image
                src={brand.logo.src}
                alt={brand.logo.alt}
                width={brand.logo.width}
                height={brand.logo.height}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-300">
              {brand.footerBlurb}
            </p>
            <div className="flex items-center gap-3">
              {footer.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-brand-green)] text-white transition-colors duration-150 hover:bg-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h2 className="text-lg font-bold text-white">Services</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {footer.services.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand-green)]"
                  />
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="rounded text-sm leading-relaxed text-neutral-300 transition-colors hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-sm leading-relaxed text-neutral-300">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info & Verified Badges */}
          <div>
            <h2 className="text-lg font-bold text-white">Contact Info</h2>
            <div className="mt-5 flex flex-col gap-3.5 text-sm">
              <p className="leading-relaxed text-neutral-300">
                {contact.address}
              </p>
              <a
                href={contact.primaryPhoneHref}
                className="inline-flex w-fit items-center text-lg font-bold text-[var(--color-brand-green)] transition-opacity hover:opacity-90"
              >
                {contact.primaryPhone}
              </a>
              <a
                href={contact.emailHref}
                className="inline-flex w-fit break-all border-b border-[var(--color-brand-green)] pb-0.5 text-sm text-white transition-colors hover:text-[var(--color-brand-green)]"
              >
                {contact.email}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {footer.badges.map((badge) => (
                <div
                  key={badge.src}
                  className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--color-brand-green)]/70 bg-white p-1"
                >
                  <Image
                    src={badge.src}
                    alt={badge.alt}
                    width={badge.width}
                    height={badge.height}
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Quick Links (Approved Routes Only) */}
          <div>
            <h2 className="text-lg font-bold text-white">Quick Links</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {footer.quickLinks.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand-green)]"
                  />
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="rounded text-sm leading-relaxed text-neutral-300 transition-colors hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-sm leading-relaxed text-neutral-300">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[var(--color-footer-bottom)]">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4 pt-5 pb-20 text-center sm:justify-center sm:px-20 sm:pb-6 lg:justify-end lg:pr-24 2xl:px-8">
          <p className="text-xs text-neutral-400">{brand.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
