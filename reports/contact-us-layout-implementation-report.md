# Contact Us Page Layout Implementation Report (`/contact-us/`)

**Date:** 2026-12-18  
**Target Route:** `/contact-us/`  
**Live Reference:** https://ragaadvertisers.com/contact-us/  
**Local QA Server:** http://localhost:3007/contact-us/ *(stopped cleanly after QA)*  
**Status:** Complete — UI-only Contact Us page layout implemented and verified; backend form processing, validation, notifications, CAPTCHA, and analytics intentionally deferred to a later phase.

---

## 1. Deliverables Created & Modified

### Created
- `src/content/contact-us.ts` — Verified metadata (`contactUsSeo`), page-level schema (`contactUsSchema`), and Contact Us copy/business details (`contactUsContent`).
- `src/features/contact-us/ContactEnquiryForm.tsx` — Isolated UI-only `"use client"` enquiry form rendering the exact 5 live FluentForm fields (`First Name`, `Email *`, `Mobile No. *`, `Subject`, `Your Message *`) and `Submit Form` button with `noValidate` and `onSubmit={(e) => e.preventDefault()}`.
- `src/features/contact-us/ContactUsLayoutSection.tsx` — Server Component preserving the exact live Contact Us section order and visual structure under the approved Light Theme.
- `reports/contact-us-layout-implementation-report.md` — Implementation and QA report.

### Modified
- `src/app/contact-us/page.tsx` — Replaced minimal stub with `buildMetadata(...)`, custom Open Graph overrides, `<JsonLd data={contactUsSchema} />`, and `<ContactUsLayoutSection />`.

### Protected Files & Routes Preserved Untouched
All other completed routes (`/`, `/about-us/`, `/academy/`, `/service/`, `/ppc-packages/`, `/website-development-packages/`, `/seo-packages/`, `/digital-marketing-packages/`, `/blogs/`), shared header/footer/navigation, `src/app/layout.tsx`, `src/content/site.ts`, `src/app/globals.css`, `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, and pricing template components remained unchanged.

---

## 2. Completed Visual Layout vs Intentionally Deferred Functionality

### Completed (Frontend Layout & UI Only)
1. **Hero Section (`#FFFFFF`):** Local verified hero studio backdrop (`/images/hero/about-hero-bg.jpg`, `1600×900`, `priority`, `alt=""`), `<h1>` `Contact Us`, breadcrumb (`Home` -> `/` | `Contact Us`), and bottom vertical green accent line.
2. **Intro Section (`#F5F7F4`):** `<h2>` `Get in Touch for Expert IT, Web Solutions, and Digital Marketing Services`.
3. **Two-Column Contact Section (`#FFFFFF`):**
   - **Left Column (`Head Office` + nested `Opening Hours`):**
     - `<h2>` `Head Office` + intro copy (`Ready to embark on your digital marketing journey with Raga? We’d love to hear from you!`).
     - Primary Phone from `siteConfig`: `+91-9115591312` (`tel:+919115591312`).
     - Email: `info@ragaadvertisers.com` (`mailto:info@ragaadvertisers.com`).
     - Address: `RaGa Advertiser's Pvt Ltd, SCO 81, Sector 12, Panchkula, Haryana 134112` rendered as plain text (fixing the live WordPress defect where the address was wrongly wrapped in `tel:+91-9878979111`).
     - `<h3>` `Opening Hours` nested inside the left column (fixing live WordPress's white-on-white invisible text defect): `Monday - Saturday: 10:00 AM - 6:30 PM`, `Sunday: Closed`.
   - **Right Column (`Get In Touch!` UI-Only Form):**
     - `<h2>` `Get In Touch!`
     - Exact 5 fields in live order/arrangement: `First Name` (`type="text"`), side-by-side `Email *` (`type="email"`) & `Mobile No. *` (`type="tel"`, `inputMode="numeric"`), `Subject` (`type="text"`), `Your Message *` (`<textarea rows={4}>`), and left-aligned `#55B202` `Submit Form` button with underline-style bottom borders matching live FluentForm visuals.
     - Visually editable DOM inputs with `noValidate` and `event.preventDefault()`.
4. **Google Map Section (`#F5F7F4`):** Responsive lazy-loaded embed `<iframe>` (`h-[360px] sm:h-[402px]`) targeting `Raga Advertisers sector 12`.
5. **Locations Section (`#FFFFFF`):** `<h2>` `Locations` displaying the `7` live regional items (`Mumbai, India`, `Delhi, India`, `UK`, `Zambia`, `Dubai, UAE`, `Spain`, `Tanzania`) as static non-navigating items (`0` links to unapproved `/mumbai/`, `/delhi/`, `/london/`, `/zambia/`, `/dubai/`, `/spain/`, or `/tanzania/` routes; `0` invented street addresses).

### Intentionally Deferred (Later Phase)
- Form validation (required-field enforcement or custom error states)
- Backend API / server action / email notification / database submission handling
- Success / error UI feedback banners
- CAPTCHA / anti-spam verification
- GA4 / GTM / form conversion event tracking
- Third-party form provider integration

---

## 3. Metadata, Headings & Structured Data Checks

Verified on `http://localhost:3007/contact-us/` (`0` duplicate meta tags):
- **`<title>`:** `Contact Raga Advertisers in Panchkula | Get in Touch`
- **`meta[name="description"]`:** `Get in touch with Raga Advertisers for digital marketing, SEO, web development and branding services in Panchkula. Contact our team today.`
- **Canonical (`link[rel="canonical"]`):** `https://ragaadvertisers.com/contact-us/`
- **Robots (`meta[name="robots"]`):** `index, follow`
- **Open Graph:**
  - `og:title`: `Contact Raga Advertisers | Get in Touch`
  - `og:description`: `Connect with Raga Advertisers for digital marketing, SEO, website development and branding solutions.`
  - `og:type`: `website`
  - `og:url`: `https://ragaadvertisers.com/contact-us/`
  - `og:image`: `https://ragaadvertisers.com/images/hero/about-hero-bg.jpg` (`1600×900`, descriptive workspace alt text)
- **Twitter Card:** `twitter:card: summary_large_image`
- **Headings:** `1` `<h1>` (`Contact Us`), `<h2>`s (`Get in Touch for Expert IT, Web Solutions, and Digital Marketing Services`, `Head Office`, `Get In Touch!`, `Locations`, plus Footer columns), `<h3>` (`Opening Hours`, nested cleanly under `Head Office`).
- **JSON-LD (`2` scripts, `dupIds=0`):**
  - Global `layout.tsx` `@graph`: `WebSite` (`#website`), `Organization` (`#organization`).
  - Page `@graph`: `["WebPage", "ContactPage"]` (`#contact-us/#webpage`), `ImageObject` (`#contact-us/#primaryimage`), `BreadcrumbList` (`#contact-us/#breadcrumb`: `Home` -> `Contact Us`).
  - Verified `0` `LocalBusiness`, fake review/rating, contact-form, or duplicate `WebSite`/`Organization` nodes.

---

## 4. Internal Links, Assets, Technical & QA Results

- **Internal Links:** Hero breadcrumb links to `/`; Global Header and Footer link across `/`, `/about-us/`, `/service/`, `/digital-marketing-packages/`, `/website-development-packages/`, `/seo-packages/`, `/ppc-packages/`, `/academy/`, `/blogs/`, and `/contact-us/`; `0` links to unapproved location slugs.
- **Technical Validation:**
  - `npx tsc --noEmit`: Passed (`exit code 0`, 0 errors)
  - `npm run lint`: Passed (`exit code 0`, 0 errors/warnings)
  - `npm run build`: Passed (`exit code 0`; all `20/20` static routes compiled)
  - Production Probe (`127.0.0.1:3007`): `/contact-us/` -> HTTP `200` (`83,368` bytes); `/sitemap.xml` (`contactCount=1`); `/robots.txt` (`Allow: /`, `Sitemap: https://ragaadvertisers.com/sitemap.xml`).
- **UI-Only Form & Multi-Viewport Browser QA (`http://localhost:3007/contact-us/`):**
  - All 5 inputs accepted typed text (`"Aarav Sharma"`, `"aarav@example.com"`, `"9876543210"`, `"SEO Consultation"`, `"Testing non-submitting enquiry form UI behavior."`).
  - Clicking `Submit Form` and pressing `Enter` inside `First Name` triggered `0` page navigation/reloads, `0` POST/API submission requests, `0` validation popups, and `0` fake status banners.
  - Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`): `0` horizontal overflow (`1264.8px`, `752.8px`, `375.2px`), 2-column Head Office + Form layout on desktop/tablet stacking cleanly to 1-column on mobile, side-by-side `Email *` & `Mobile No. *` on desktop/tablet stacking cleanly on mobile, working mobile nav drawer, zero floating control overlap with `Submit Form` or Footer, all `_next/image` assets `200 OK`, `0` failed local requests (`50/50` requests HTTP `200`), and `0` console errors.
- **Protected-Route Regression Check (`127.0.0.1:3007` probe & browser):** All `9` completed routes (`/`, `/about-us/`, `/academy/`, `/service/`, `/ppc-packages/`, `/website-development-packages/`, `/seo-packages/`, `/digital-marketing-packages/`, `/blogs/`) returned HTTP `200` with `1` visible `<h1>` each.

---

## 5. Unverified / Pending Items Noted

1. **Hero Image (`2024/03/6-3-1.jpg`):** Live WordPress Contact Us uses `/wp-content/uploads/2024/03/6-3-1.jpg`, which was not present locally and not downloaded per Section 7 rules (`Do not download unknown WordPress scripts, plugins, or media`); approved local studio banner `/images/hero/about-hero-bg.jpg` was reused instead.
2. **Locations (`Mumbai, India` & `Delhi, India`):** Live Contact Us renders `Mumbai, India` and `Delhi, India` alongside `UK`, `Zambia`, `Dubai, UAE`, `Spain`, and `Tanzania` (where UK/Zambia/Dubai/Spain/Tanzania exist in Homepage Global Offices while Mumbai/Delhi have no verified street addresses in repo). Rendered cleanly without unapproved links or addresses pending confirmation.
3. **Google Maps Embed Notice:** `https://maps.google.com/maps?q=Raga%20Advertisers%20sector%2012&t=m&z=14&output=embed&iwloc=near` renders the map and marker visually inside the frame, though Google's embedded card overlay displays `"Place info couldn't load"` in headless/anonymous embed mode (`frame-src` CSP must continue allowing `maps.google.com` / `www.google.com` if CSP is added later).
