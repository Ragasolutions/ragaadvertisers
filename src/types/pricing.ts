import type { FaqItem, ImageAsset } from "@/types/content";

export type PricingSectionSurface = "primary" | "secondary";

export interface PricingSeoConfig {
  title: string;
  description: string;
  canonicalPath: `/${string}/`;
  ogImage: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}

export interface PricingHeroConfig {
  heading: string;
  breadcrumbHomeLabel: string;
  breadcrumbCurrentLabel: string;
  backgroundImage: ImageAsset;
}

export interface PricingIntroConfig {
  heading: string;
  subheading: string;
  paragraphs: readonly string[];
  tagline?: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface PricingPreTableSectionConfig {
  id: string;
  heading: string;
  intro?: string;
  listIntro?: string;
  bullets: readonly string[];
  closingNote?: string;
}

export interface PricingPackagesIntroConfig {
  heading?: string;
  paragraphs?: readonly string[];
  plansHeading: string;
  /** Optional link target when the plans heading links to a verified route; omit for unlinked headings. */
  plansHref?: string;
}

export interface PricingSummaryRow {
  id: string;
  packageName: string;
  /** Optional prefix such as "Starts from" rendered above the price pill. */
  pricePrefix?: string;
  price: string;
  bestFor: string;
  highlighted?: boolean;
}

export interface PricingSummaryTableConfig {
  caption: string;
  headers: readonly [string, string, string];
  rows: readonly PricingSummaryRow[];
}

export interface PricingTierColumn {
  id: string;
  label: string;
  highlighted?: boolean;
  cta: {
    label: string;
    href: string;
  };
}

export interface PricingComparisonRow {
  id?: string;
  feature: string;
  /** Positional values aligning 1:1 with `comparisonTable.columns`. */
  values: readonly string[];
  isPriceRow?: boolean;
}

export interface PricingComparisonTableConfig {
  ariaLabel: string;
  caption: string;
  swipeHint?: string;
  featureHeader: string;
  ctaRowLabel?: string;
  columns: readonly PricingTierColumn[];
  rows: readonly PricingComparisonRow[];
}

export interface PricingDetailedTier {
  id: string;
  title: string;
  description: string;
  includesHeading: string;
  features: readonly string[];
  highlighted?: boolean;
}

export interface PricingCalloutConfig {
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface PricingPackageDetailsConfig {
  heading: string;
  intro: string;
  tiers: readonly PricingDetailedTier[];
  callout: PricingCalloutConfig;
}

export interface PricingServiceCardItem {
  title: string;
  description: string;
  bullets?: readonly string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface PricingPlatformPanel {
  id: string;
  heading: string;
  intro: string;
  bulletsIntro?: string;
  bullets: readonly string[];
  link?: {
    label: string;
    href: string;
  };
}

export type PricingSupportingSectionConfig =
  | {
      kind: "feature-grid";
      id: string;
      heading: string;
      intro?: string;
      columns?: 2 | 3;
      items: readonly PricingServiceCardItem[];
    }
  | {
      kind: "checklist";
      id: string;
      heading: string;
      leadLines?: readonly string[];
      listIntro?: string;
      bullets: readonly string[];
      closingNote?: string;
      /** Optional contextual internal links rendered beneath the checklist when needed. */
      relatedLinks?: readonly {
        label: string;
        href: string;
      }[];
    }
  | {
      kind: "custom-block";
      id: string;
      heading: string;
      paragraphs: readonly string[];
      listIntro?: string;
      bullets: readonly string[];
      cta?: {
        label: string;
        href: string;
      };
    }
  | {
      kind: "platform-showcase";
      id: string;
      ariaLabel: string;
      panels: readonly PricingPlatformPanel[];
    };

export interface PricingHoursItem {
  days: string;
  time: string;
}

export interface PricingEnquiryConfig {
  heading: string;
  description: string;
  subCallout: string;
  headOfficeHeading: string;
  headOfficeIntro: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  hoursHeading: string;
  hours: readonly PricingHoursItem[];
  ctaPanel: {
    heading: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export interface PricingLetsTalkConfig {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  phoneLabel: string;
  phoneHref: string;
  enquiryLabel: string;
  enquiryHref: string;
  backgroundImage: ImageAsset;
}

export interface PricingFaqConfig {
  heading: string;
  items: readonly FaqItem[];
}

export interface PricingPageConfig {
  /** Stable identifier prefix used for deterministic ARIA IDs across accordion and heading elements. */
  idPrefix: string;
  hero: PricingHeroConfig;
  intro: PricingIntroConfig;
  /** Optional content section displayed before the pricing tables (e.g., Why Invest in SEO). */
  preTableSection?: PricingPreTableSectionConfig;
  packagesIntro: PricingPackagesIntroConfig;
  summaryTable: PricingSummaryTableConfig;
  comparisonTable: PricingComparisonTableConfig;
  packageDetails: PricingPackageDetailsConfig;
  /** Ordered page-specific sections rendered after package details and callout. */
  supportingSections: readonly PricingSupportingSectionConfig[];
  enquiry: PricingEnquiryConfig;
  letsTalk: PricingLetsTalkConfig;
  faq: PricingFaqConfig;
}
