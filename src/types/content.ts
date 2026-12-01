/**
 * Shared Phase 1 content contracts.
 *
 * Client verification flags carried from reconciliation:
 * - "Satya Estate" appears in the WordPress export Section 4.2 summary while the
 *   15 rendered testimonial items do not include it. Keep flagged for client
 *   verification before altering testimonials or business claims.
 */

export interface CtaLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Flag images whose source alt text needs visual verification before publishing. */
  altNeedsVerification?: boolean;
}

export interface NavChildItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: readonly NavChildItem[];
}

export interface FooterLinkItem {
  label: string;
  href?: string;
}

export interface SocialLinkItem {
  platform: "instagram" | "facebook" | "linkedin";
  label: string;
  href: string;
}

export interface OfficeLocation {
  country: string;
  address: string;
  flag: ImageAsset;
}

export interface TestimonialItem {
  clientName: string;
  quote: string;
  avatar: ImageAsset;
  verificationFlag?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
