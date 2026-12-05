# Raga Advertisers: Pre-Development Audit of Remaining 15 Approved Routes

**Audit Date:** 2026-12-04  
**Baseline:** Approved Homepage (`/`), Shared Layout (`Header`, `Footer`, `FloatingContact`), Light Theme Tokens, `src/lib/seo.ts`, and `84` Local Assets in `public/images/`  
**Live Reference:** `https://ragaadvertisers.com/` (inspected across Desktop `1440 × 900` and Mobile `390 × 844`)  
**Git Status Inspection:** `On branch main` — `Your branch is up to date with 'origin/main'. nothing to commit, working tree clean` (zero staged, modified, or untracked source changes before creating this report).

---

## 1. Executive Summary & Workspace Baseline

All **15 remaining approved routes** under `src/app/` are currently minimal **`PLACEHOLDER`** stubs (`10–13` lines each) containing only a placeholder `title`, a relative `canonical`, `<main className="mx-auto max-w-6xl px-4 py-16">`, and a single `<h1>` (`text-[#1b1b1b]`).

### Project-Wide Assets & Infrastructure Already Available
- **Reusable UI Components (`src/components/ui/`):** `ButtonLink`, `SectionHeading`, `Carousel`, `Accordion`, `JsonLd`.
- **SEO Utilities (`src/lib/seo.ts`, `src/types/seo.ts`):** `buildMetadata()` helper (supports `description`, `openGraph`, `twitter`, `robots`, `canonical`, `useAbsoluteTitle`) exists but is not yet wired into any of the 15 subpages.
- **Approved Content Docs:** Only the Homepage WordPress REST API export (`Homepage Content & SEO Migration Document`) was provided. **No separate client-approved content or SEO documents exist yet for any of the 15 subpages**; all live subpage copy/SEO extracted below must be reviewed against client intent, especially where the live site contains pricing mismatches, copy-paste errors, typos, or unapproved out-of-scope URLs.
- **Shared Assets in `public/images/` (`84` files already downloaded, pixel re-encoded, and scanned):**
  - `brand/raga-logo.png`, `badges/footer-badge-1..4.png`, `badges/cred-*.png` (`5`)
  - `techstacks/tech-1..17.png` (`17`), `digital-stacks/*.png` (`8`)
  - `clients/*.png` (`28`), `testimonials/*` (`4` + `11` shared client logos = `15`)
  - `blog/blog-1..6.jpg` (`6`), `flags/*.png` (`6`), `hero/*` (`4`), `sections/who-we-are.jpg` (`1`)

---

## 2. Missing Image Inventory (Across Remaining 15 Routes)

Many subpage sections reuse assets already present in `public/images/` (logo, footer badges, 17 TechStacks, 8 DigitalStacks, 12 Testimonials, `who-we-are.jpg`, 6 blog cards). The table below lists **assets referenced on the live subpages that are NOT yet stored locally**:

| Live Asset URL / Theme Asset | Used On Routes | Purpose | Notes / Security Risk |
|---|---|---|---|
| `https://ragaadvertisers.com/wp-content/uploads/2024/10/1664787875287.jpeg` | `/about-us/` | Founder photo (`Gauravv Jaitely`) | Page-specific raster photo; must be downloaded, signature-validated, pixel-re-encoded, and Defender-scanned before use. |
| `https://ragaadvertisers.com/wp-content/uploads/2024/10/Academy-Page-Banner-1024x335.jpg` (srcset `Academy-Page-Banner.jpg`) | `/academy/` | Promotional Academy banner (`Launch Your Digital Marketing Journey Here`) | Page-specific raster banner; needs clean download + verification. |
| `https://ragaadvertisers.com/wp-content/uploads/2024/03/2-3.jpg` | `/academy/` | Academy hero dark office background | Unique to `/academy/`; needs verification & light-theme overlay adaptation. |
| `https://ragaadvertisers.com/wp-content/uploads/2024/03/6-3-1.jpg` | `/contact-us/` | Contact Us hero office background | Unique to `/contact-us/`; needs verification & light-theme overlay adaptation. |
| `https://ragaadvertisers.com/wp-content/uploads/2024/11/satya-estates.png` | `/service/` | 12th testimonial card (`Satya Estate`) | **Flagged previously for client verification** (`Satya Estate` missing from live homepage carousel, present on `/service/`). |
| `https://shthemes.net/demosd/acens/wp-content/uploads/2024/03/5-3.jpg` | `/about-us/`, `/service/`, all 4 Packages, all 6 Panchkula pages | Shared inner-page Hero CSS background | **External third-party WordPress demo domain (`shthemes.net`).** Violates self-hosted / official `ragaadvertisers.com` rule; needs replacement with an approved local asset or client approval. |
| `https://shthemes.net/demosd/acens/wp-content/uploads/2024/03/2-1.jpg` | `/blogs/` | Blogs page Hero CSS background | **External third-party domain (`shthemes.net`).** Do not hotlink; replace with approved local hero texture. |
| `https://shthemes.net/demosd/acens/wp-content/uploads/2024/03/banner2.jpg` | `/about-us/`, `/service/`, `/academy/`, Packages, Panchkula pages | `"We're Ready. Are You?"` / `"Let's Talk?"` CSS background | **External third-party domain (`shthemes.net`).** Local already has `public/images/hero/lets-talk-bg.jpg` (`2024/03/banner2-1.jpg` from `ragaadvertisers.com`), which can safely fulfill `"Let's Talk?"` banners. |
| `https://ragaadvertisers.com/wp-content/uploads/2024/10/1-2.png` | Packages & Panchkula OG metadata | `og:image` fallback in Yoast JSON-LD | Referenced in live JSON-LD/OG meta; absent locally if sharing social cards. |
| Broken empty `<img>` (`alt="best brand consulting agency in panchkula"`) | `/brand-consulting-company-panchkula/` | Empty image inside `/services-brand-strategy/` | Live page defect; do not copy empty image. |

---

## 3. Cross-Page Live Defects & Policy Conflicts (Do Not Reproduce)

1. **Out-of-Scope Internal Links:** Live subpages link heavily to unapproved slugs including `/book-an-appointment/`, `/contact/`, `/mumbai/`, `/delhi/`, `/london/`, `/zambia/`, `/dubai/`, `/spain/`, `/tanzania/`, individual `/services-*` pages (`9` extra cards on `/service/`, `27` "Related Services" links on Panchkula pages), and WordPress blog post/pagination routes (`/blogs/page/2/`–`/blogs/page/40/`). Under Phase 1 rules, **do not create unapproved routes or silent redirects**—explicit approval is needed to either omit unapproved links, render non-link cards/chips, or map explicitly approved CTAs to `/contact-us/` or `/service/`.
2. **Staging URL Leak:** `/lead-generation-services-in-panchkula/` breadcrumb `Home` link points to `https://newraga.ragaadvertisers.com/`.
3. **Conflicting Phone Numbers:** Header/footer show `+91-9115591312`, while all 4 package pages and all 6 Panchkula pages show `+91-9878979111` (the floating widget number!) inside their `"Head Office"` and `"Let's Talk?"` sections (using invalid spaces `href="tel: +91-9878979111"`), whereas WhatsApp buttons on `/seo-services-panchkula/` and `/webdevelopment-services-in-panchkula/` link to `+919115591312`.
4. **Pricing Discrepancy on Digital Marketing Packages:** Summary table lists Starter Package as `₹33,590/month`, while the detail `<h3>` heading below lists `₹33,990/month` (also mirrored on `/digital-marketing-company-in-panchkula/`).
5. **Live Copy-Paste & Duplication Bugs:**
   - `/digital-marketing-company-in-panchkula/` and `/webdevelopment-services-in-panchkula/` include SEO-specific copy (`"In a highly competitive digital world, SEO is not just a luxury..."`) inside `"We're Ready. Are You?"`.
   - `/webdevelopment-services-in-panchkula/` duplicates the exact 5 bullet points under two consecutive headings and contains typos (`"detalled"`, `"UULIX"`).
   - `/seo-packages/` mislinks `"Our SEO Packages"` button to `/services-ppc/`.
6. **Multiple `<h1>` Tags & Mobile Table Overflow:** All 4 package pages, all 6 Panchkula pages, `/about-us/`, and `/service/` render `3–4` `<h1>` elements on live, and **10 of 15 live routes overflow horizontally on `390px` mobile** (`4` Package pages due to fixed-width `<table>` elements up to `967px`, plus all `6` Panchkula pages; `/brand-consulting-company-panchkula/` overflows on `1440px` desktop too).
7. **Live Console Errors & Bad `alt` Attributes:** Every live page logs `grecaptcha is not defined` and `jQuery dispatchEvent` errors and renders `alt="Girl in a jacket"` on footer images. Already solved locally.

---

## 4. Detailed Audit of All 15 Remaining Approved Routes

---

### Route 1: `/about-us/` (`src/app/about-us/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS CONTENT` / `NEEDS APPROVAL` for founder image & out-of-scope links)
- **Original Live Page Observations (`https://ragaadvertisers.com/about-us/`):**
  - HTTP `200`, Desktop `1425px` / Mobile `375px` (0 horizontal overflow).
  - Multiple `<h1>`s (`"About Us"`, `"A Legacy of Innovation"`, plus 2 empty `<h1>`s).
  - Visible sections (10): Header -> Hero (`About Us`, breadcrumb) -> Creative Agency (`"A Legacy of Innovation"`, 4 pillar bullets, `"Our Services"` button, right Founder card for `Gauravv Jaitely`, Managing Director / Founder) -> `"Experts in IT, Digital Marketing, and Web Solutions"` + `"Our Expertise"` (6 items + `+91-9115591312` / `"Make an Enquiry"`) -> `"Our Focus: Customer Loyalty and Retention"` (5 items) -> `"Our Approach"` + `"Key to Our Success"` + `"Discover More"` + repeated `"Key to Our Success:"` + YouTube link (`youtu.be/d_xJTQtVLPU`) -> Shared `"What We Offer"` (3 green cards) -> Shared `TECHSTACKS` (`17`) & `Digital stacks` (`8`) + CTAs -> Shared `FAQ` (`10`) -> Shared `"Let's Talk?"` -> Footer.
- **Local Implementation Observations:** Only renders `<main><h1>About Us</h1></main>`, basic `title: "About Us"`, `canonical: "/about-us/"`. No meta description, OG/Twitter tags, schema, hero, founder bio, expertise grids, shared stacks, FAQ, or CTAs.
- **Missing Sections:** Hero banner + breadcrumb; Legacy of Innovation + Founder profile; Experts / Our Expertise (`6` cards/items); Customer Focus (`5` items); Our Approach / Key to Success + Video CTA; shared What We Offer (`3`), TechStacks (`17`), DigitalStacks (`8`), FAQ (`10`), Let's Talk CTA.
- **Missing Content:** Full About Us copy, Founder bio/title (`Gauravv Jaitely`), 6 Expertise items, 5 Retention items, Approach/Key to Success narrative. *(Core services, Tech/Digital stacks, FAQ, Let's Talk copy already exists in `src/content/home.ts`.)*
- **Missing Images:** Founder photo (`2024/10/1664787875287.jpeg`); shared inner hero bg (`shthemes.net/.../5-3.jpg` external!). Already available locally: `who-we-are.jpg`, 17 Techstack PNGs, 8 Digital stack PNGs, `lets-talk-bg.jpg`.
- **Missing Functionality:** Shared Tech/Digital Stack carousels, 10-item FAQ accordion, YouTube promo link/modal trigger, CTA links.
- **SEO Information Availability:** Live metadata captured (`title`: `"Digital Marketing & Advertising Agency in Panchkula"`, `description`: `"RaGa Advertisers - Best Digital marketing and Ad agency in Chandigarh and Panchkula, also one of the best Brand Consulting company in Panchkula. Visit us"`, `canonical`: `"/about-us/"`, JSON-LD `AboutPage` + `LocalBusiness`). Local file currently overrides title to `"About Us | Raga Advertisers"` with no description; needs approval whether to keep local title or restore live Yoast SEO metadata.
- **Required Work:** Extract/approve copy, replace dark sections with Light Theme, reuse `Carousel`, `Accordion`, `SectionHeading`, `ButtonLink`, and shared sections (`TechStacksSection`, `DigitalStacksSection`, `FaqSection`, `LetsTalkSection` or refactored shared sections), ensure strict single `<h1>` (`About Us`), map `/contact/` -> `/contact-us/` and core service cards to approved routes.
- **Dependencies / Approval Needed:** Verify Founder image download (`1664787875287.jpeg`), resolve external `5-3.jpg` hero banner replacement, confirm whether to update `<title>`/`description` to live SEO values, confirm handling of repeated `"Key to Our Success:"` copy & spelling `"Gauravv Jaitely"`.

---

### Route 2: `/service/` (`src/app/service/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` for out-of-scope service links & `Satya Estate`)
- **Original Live Page Observations (`https://ragaadvertisers.com/service/`):**
  - HTTP `200`, 0 horizontal overflow on Desktop (`1425px`) and Mobile (`375px`).
  - `3` `<h1>`s (`"Our Services"`, `"Experts in IT, Digital Marketing, and Web Solutions"`, plus 1 empty).
  - Sections (7): Hero (`Our Services`, breadcrumb) -> Section heading -> **15 green service cards** in a `5 × 3` grid (`IT Solutions`, `Digital Solutions`, `Brand Consulting`, `Creative Services`, `Web & Mobile Solutions`, `Photography Services`, `Public Relations`, `Voiceover Services`, `Lead Generation Services`, `Hoardings and Outdoor Advertising`, `Influencer Partnerships`, `Advertising Solutions`, `Healthcare Marketing Solutions`, `Real Estate Marketing Solutions`, `Luxury Brand Marketing Solutions`) -> Client Testimonials Carousel (**12 items** ending with `Satya Estate`) -> Shared `FAQ` (`10`) -> Shared `"Let's Talk?"` -> Footer.
- **Local Implementation Observations:** Stub `<h1>Services</h1>`, `title: "Services"`, `canonical: "/service/"`, no meta description, no service cards, no testimonials, no FAQ.
- **Missing Sections:** Hero banner; 15 Service Cards (`5 × 3` grid); 12-item Testimonials Carousel; 10-item FAQ; Let's Talk banner.
- **Missing Content:** Copy/descriptions for the `9` service cards not already in `home.ts` (`Brand Consulting`, `Creative Services`, `Photography Services`, `Public Relations`, `Voiceover Services`, `Lead Generation Services`, `Hoardings & Outdoor Advertising`, `Influencer Partnerships`, `Advertising Solutions`) + `Satya Estate` testimonial verification.
- **Missing Images:** `satya-estates.png` (`2024/11/satya-estates.png`, flagged); external `shthemes.net/.../5-3.jpg` hero bg. *(Other 11 testimonial logos + `lets-talk-bg.jpg` are already local!)*
- **Missing Functionality:** Testimonial carousel pagination (`12` slides) & autoplay, 10-item FAQ accordion, `/contact-us/` + service card routing.
- **SEO Information Availability:** Live metadata captured (`title`: `"IT, Digital Solutions & Web Services | Ads & Leads"`, `description`: `"Discover our services: IT Solutions, Digital Solutions, Web & Mobile Development, Advertising, Lead Generation, and more."`, `canonical`: `"/service/"`). Local stub uses `"Services | Raga Advertisers"`, no description.
- **Required Work:** Build light-themed `ServicesHero`, responsive `15`-card grid (adapting `1 -> 2 -> 3` cols cleanly on tablet/mobile), shared Testimonials & FAQ & Let's Talk components, single `<h1>`.
- **Dependencies / Approval Needed:** **High dependency on route-mapping decision**: `9` of the `15` cards on live link to unapproved routes (`/it-solutions-india/`, `/public-relations-india/`, `/voiceover-services-india/`, `/hoardings-outdoor-advertising-panchkula/`, `/influencer-partnerships-india/`, `/advertising-company-india/`, `/creative-services-graphic-design-india/`, `/healthcare-marketing-services-india/`, `/real-estate-marketing-services/`, `/luxury-brand-marketing/`). Needs explicit approval to either omit card links / route secondary cards to `/contact-us/` + map the 6 Panchkula cards to approved Panchkula slugs; also needs `Satya Estate` confirmation.

---

### Route 3: `/academy/` (`src/app/academy/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS CONTENT` / minor `NEEDS APPROVAL` for banner image)
- **Original Live Page Observations (`https://ragaadvertisers.com/academy/`):**
  - HTTP `200`, clean `0` overflow on Desktop (`1425px`) and Mobile (`375px`), clean **`1` `<h1>`** (`"Academy"`).
  - Sections (7): Hero (`Academy` + breadcrumb, unique `2024/03/2-3.jpg`) -> Promo Graphic Banner (`Launch Your Digital Marketing Journey Here`) -> `"Why Choose Raga Academy?"` (`5` pillars) -> `"Our Digital Marketing Courses"` (`4` courses: Fundamentals, SEO, Social Media, Content Marketing) -> `"Invest in Your Future with Raga Academy:"` (`2` items) -> `"Let's Talk?"` -> Footer.
  - Zero out-of-scope page links (CTAs use `/contact-us/` and `tel:`). No FAQ/Testimonials.
- **Local Implementation Observations:** Stub `<h1>Academy</h1>`, `title: "Academy"`, `canonical: "/academy/"`, no body content or metadata description.
- **Missing Sections:** Hero banner; Promo Graphic Banner; `"Why Choose Raga Academy?"` (`5` items); `"Our Digital Marketing Courses"` (`4` courses); `"Invest in Your Future"` (`2` items); `"Let's Talk?"` CTA band.
- **Missing Content:** Live copy for the 5 pillars, 4 courses, and 2 investment highlights.
- **Missing Images:** `Academy-Page-Banner.jpg` (`2024/10/Academy-Page-Banner-1024x335.jpg`), Academy hero `2024/03/2-3.jpg`. (`lets-talk-bg.jpg` is already local.)
- **Missing Functionality:** Course inquiry routing (`/contact-us/`), clean `tel:+91-9115591312` formatting (fixing live space in `tel: +91-...`).
- **SEO Information Availability:** Live metadata captured (`title`: `"Visit the best digital marketing academy in Panchkula"`, `description`: `"RaGa is the best digital marketing academy in Panchkula, offering comprehensive training in SEO, social media, and analytics to empower future marketers"`, `canonical`: `"/academy/"`). Local lacks description/OG/title match.
- **Required Work:** Extract/approve live copy, download & sanitize the 2 Academy images, build clean responsive grid sections in Light Theme + reuse `LetsTalkSection` + `buildMetadata()`.
- **Dependencies / Approval Needed:** Image download/verification approval (`Academy-Page-Banner.jpg` & `2-3.jpg`) and SEO metadata approval. Minimal route/link blockers compared to other pages.

---

### Route 4: `/ppc-packages/` (`src/app/ppc-packages/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` for CTA remapping, phone consistency & mobile table redesign)
- **Original Live Page Observations (`https://ragaadvertisers.com/ppc-packages/`):**
  - HTTP `200`, `3` `<h1>`s (`"PPC Packages"`, `"We're Ready. Are You?"`, `"Frequently Asked Questions"`).
  - **Mobile `390px` horizontal overflow defect:** Both summary table (`w: 386px` at `x: 30px`) and 14-row comparison table (`w: 777px` at `x: 30px`) overflow viewport.
  - Sections (11): Hero -> Intro (`PPC Packages in Chandigarh` + `/book-an-appointment/`) -> Summary Pricing Table (`₹15,000/mo`, `₹24,000/mo`, `₹33,000/mo`, `₹51,000+/mo`) -> 14-row Feature Comparison Table -> Detailed Tier Breakdowns -> 7 Core PPC Services, Why Choose Us, 6 Benefits, Industries, Google Ads, Meta Ads, Why PPC Matters -> `"We're Ready. Are You?"` -> `"Head Office"` (`+91-9878979111`) + `"Opening Hours"` + `"Get in touch!"` Contact Form (`5` fields) -> `"Let's Talk?"` (`+91-9878979111`) -> 5-item PPC FAQ Accordion -> Footer.
- **Local Implementation Observations:** Minimal `<h1>PPC Packages</h1>` stub, no tables, no form, no FAQ, no meta description.
- **Missing Sections:** Hero; Intro; Pricing Tier Cards/Table; 14-row Comparison Matrix; Tier Breakdowns; Core PPC/Benefits/Industries/Google & Meta Services content; `"We're Ready"` + Head Office/Form; Let's Talk; 5-item PPC FAQ.
- **Missing Content:** All PPC pricing data, feature comparison rows, detailed copy, and 5 PPC FAQs.
- **Missing Images:** None visible in body (hero uses external `shthemes.net/.../5-3.jpg`; OG `1-2.png` unused visibly).
- **Missing Functionality:** Responsive pricing comparison experience (stacked cards on mobile / scrollable wrapper without horizontal page overflow), frontend-only inquiry form UI (`ContactForm`), 5-item PPC FAQ accordion, CTAs.
- **SEO Information Availability:** Live metadata captured (`title`: `"PPC Packages in Panchkula | Google Ads by Raga Advertisers"`, `description`: `"Affordable PPC packages in Panchkula. Google Ads, Meta Ads & YouTube campaigns to generate quality leads, sales, and maximize your ROI."`, `canonical`: `"/ppc-packages/"`).
- **Required Work:** Create reusable `PackageComparisonTable` (overflow-safe `overflow-x-auto` / mobile stacked tier cards), `PackageTierGrid`, and frontend `InquiryFormSection`, single `<h1>` hygiene, remap `/book-an-appointment/` and `/services-ppc/` to approved routes (`/contact-us/`, `/lead-generation-services-in-panchkula/`).
- **Dependencies / Approval Needed:** **Approval needed** for: (a) keeping `+91-9115591312` vs `+91-9878979111` in package page Head Office/Let's Talk blocks, (b) remapping `/book-an-appointment/` and `/services-ppc/` CTAs, (c) SEO metadata update, (d) frontend-only form UX.

---

### Route 5: `/website-development-packages/` (`src/app/website-development-packages/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` for pricing/CTA/phone & responsive tables)
- **Original Live Page Observations (`https://ragaadvertisers.com/website-development-packages/`):**
  - HTTP `200`, `3` `<h1>`s.
  - **Severe Mobile `390px` horizontal overflow defect:** 5-column, 12-row comparison table expands to **`967px` wide** (`592px+` overflow!).
  - Sections (10): Hero -> Intro (`Website Development Packages in Chandigarh` + `/book-an-appointment/`) -> Summary Pricing Table (`5` tiers: Single Page `₹12,000`, Basic WordPress `₹33,000`, Business Website `₹66,000`, eCommerce `₹91,000 – ₹3,00,000`, Custom Web Development `As Per Requirement`) -> 12-row Comparison Table -> Detailed Tier Breakdowns + `"Custom Web Development"` -> `"We're Ready. Are You?"` -> Head Office (`+91-9878979111`) + 5-field Inquiry Form -> `"Let's Talk?"` -> 5-item Web Dev FAQ -> Footer.
- **Local Implementation Observations:** Minimal `<h1>Website Development Packages</h1>` stub, no tables/form/FAQ/meta description.
- **Missing Sections:** Hero; Intro; 5-tier Summary; 12-row Feature Matrix; Plan Descriptions & Custom section; `"We're Ready"` + Head Office/Form; Let's Talk; 5-item FAQ.
- **Missing Content:** All 5 website package tiers, 12 comparison features, tier descriptions, 5 Web Dev FAQs.
- **Missing Images:** None in visible body (`5-3.jpg` external hero bg).
- **Missing Functionality:** Responsive 5-tier pricing/comparison display (must eliminate live's `967px` mobile overflow), frontend-only inquiry form UI, 5-item FAQ accordion.
- **SEO Information Availability:** Live metadata captured (`title`: `"Website Development Packages | Chandigarh | Raga Advertisers"`, `description`: `"Explore website development packages in Chandigarh by Raga Advertisers. Get responsive, SEO-friendly business & eCommerce websites today!"`, `canonical`: `"/website-development-packages/"`).
- **Required Work:** Reuse shared Packages layout + mobile-safe tier cards/scroll-contained matrix, single `<h1>`, remap `/book-an-appointment/` -> `/contact-us/`.
- **Dependencies / Approval Needed:** Same cross-package approvals (phone consistency, `/book-an-appointment/` remapping, SEO update, frontend form behavior).

---

### Route 6: `/seo-packages/` (`src/app/seo-packages/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` for mislinked CTA, phone & SEO/copy checks)
- **Original Live Page Observations (`https://ragaadvertisers.com/seo-packages/`):**
  - HTTP `200`, `3` `<h1>`s.
  - **Mobile `390px` horizontal overflow defect:** Summary table (`371px` at `x=30px`) and 13-row comparison table (`734px` at `x=30px`) overflow mobile viewport.
  - Live bugs: `"Our SEO Packages"` button links to `/services-ppc/` (broken semantic link!), `"Why Invest in SEO?"` links to `/seo-services-chandigarh/` (unapproved slug), Enterprise tier shows slight text variation (`₹51,000/mo` vs `₹51,000+/mo`).
  - Sections (11): Hero -> Intro (`Affordable SEO Packages in Chandigarh`) -> `"Why Invest in SEO?"` + Summary Table (`Starter ₹15,000`, `Growth ₹24,000`, `Professional ₹33,000`, `Enterprise ₹51,000+/mo`) -> 13-row Comparison Table -> Plan Breakdowns + `"Get Free SEO Audit"` -> 7 Core SEO Services, Why Choose Us, 5 Benefits, Target Audience -> `"We're Ready"` + Form -> `"Let's Talk?"` -> 5-item SEO FAQ -> Footer.
- **Local Implementation Observations:** Minimal `<h1>SEO Packages</h1>` stub.
- **Missing Sections & Content:** All SEO pricing tiers, 13-row comparison matrix, SEO service deliverables/benefits copy, inquiry form, 5-item SEO FAQ.
- **Missing Images:** None in visible body (`5-3.jpg` external hero bg).
- **Missing Functionality:** Responsive SEO pricing comparison, inquiry form UI, 5-item FAQ accordion, corrected CTA links.
- **SEO Information Availability:** Live metadata captured (`title`: `"Affordable SEO Packages in Panchkula | Raga Advertisers"`, `description`: `"Affordable SEO packages in Panchkula by Raga Advertisers. Improve rankings, increase organic traffic, generate leads, & grow your business."`, `canonical`: `"/seo-packages/"`).
- **Required Work:** Reuse shared Packages architecture cleanly, map `/seo-services-chandigarh/` -> `/seo-services-panchkula/` and `/services-ppc/` -> `/seo-packages/` or section anchor `#plans`, `/book-an-appointment/` -> `/contact-us/`, fix mobile overflow.
- **Dependencies / Approval Needed:** Approval to fix `/services-ppc/` mislink, remap `/seo-services-chandigarh/`, phone number standardization, SEO metadata update.

---

### Route 7: `/digital-marketing-packages/` (`src/app/digital-marketing-packages/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` for pricing discrepancy ₹33,590 vs ₹33,990)
- **Original Live Page Observations (`https://ragaadvertisers.com/digital-marketing-packages/`):**
  - HTTP `200`, `3` `<h1>`s.
  - **Mobile `390px` horizontal overflow defect:** 16-row comparison table (`736px` at `x=30px`) overflows viewport.
  - **Pricing discrepancy defect:** Pricing summary table reads **`Starter Package – ₹33,590/month`**, while the `<h3>` detail heading directly below reads **`Starter Package – ₹33,990/month`** (`₹400` conflict).
  - Sections (11): Hero -> Intro (`Digital Marketing Packages in Chandigarh`) -> Summary Table (`Starter`, `Growth ₹46,680`, `Business Pro ₹66,660`, `Enterprise Custom`) -> 16-row Feature Matrix -> Tier Breakdowns + `"Get Free Digital Marketing Consultation"` -> `"Why Invest"`, `"Why Choose Raga"`, `"Industries"` -> `"We're Ready"` + Form -> `"Let's Talk?"` -> 5-item FAQ -> Footer.
- **Local Implementation Observations:** Minimal `<h1>Digital Marketing Packages</h1>` stub.
- **Missing Sections & Content:** 4-tier summary, 16-row matrix, tier descriptions, supporting copy, inquiry form, 5-item FAQ.
- **Missing Images:** None in visible body (`5-3.jpg` external hero bg).
- **Missing Functionality:** Mobile-safe comparison table, frontend inquiry form UI, 5-item FAQ accordion.
- **SEO Information Availability:** Live metadata captured (`title`: `"Digital Marketing Packages in Panchkula | Raga Advertisers"`, `description`: `"Affordable digital marketing packages in Panchkula. SEO, social media & PPC services to generate leads, boost traffic, & grow your business."`, `canonical`: `"/digital-marketing-packages/"`).
- **Required Work:** Build using shared Packages components, eliminate mobile overflow, fix `/book-an-appointment/` link.
- **Dependencies / Approval Needed:** **Client must confirm exact Starter Package price (`₹33,590` vs `₹33,990`)** before launch, plus phone/CTA/SEO approvals.

---

### Route 8: `/blogs/` (`src/app/blogs/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` / architectural decision on blog architecture)
- **Original Live Page Observations (`https://ragaadvertisers.com/blogs/`):**
  - HTTP `200`, clean `1` `<h1>` (`"Blogs"`), clean `0` overflow on Desktop (`1440px`) and Mobile (`375px`).
  - Sections (3 + Footer): Dark Hero (`Blogs` + breadcrumb, external `shthemes.net/.../2-1.jpg`) -> 3-column dark Blog Archive Grid showing `9` posts on page 1 (all showing the same duplicate `"SEO keyboard 2027"` image on live, author `Gaurav Jaitely`, category `Advertising`, Nov 6–26, 2026 dates) -> Numeric Pagination (`1, 2, 3 … 40`, pointing to `/blogs/page/2/`..`/blogs/page/40/`). Each card links to its individual WordPress post URL.
- **Local Implementation Observations:** Minimal `<h1>Blogs</h1>` stub. Homepage `src/content/home.ts` already holds `6` blog previews with `6` distinct verified thumbnails (`public/images/blog/blog-1..6.jpg`).
- **Missing Sections:** Hero banner; Blog Cards Archive grid; Pagination or category/search filtering UI.
- **Missing Content:** Post summaries/excerpts and posts beyond the 6 homepage previews (`9` on live page 1, `40` pages in WP database).
- **Missing Images:** `2-1.jpg` is on external `shthemes.net` (unused/disallowed hotlink); post thumbnails beyond `blog-1..6.jpg` are absent (`3` extra posts on page 1 + `39` pages of historical WP posts).
- **Missing Functionality:** Interactive pagination / category filtering and clickable blog card navigation. **Important Architectural Gap:** Individual `/2026/...` post slugs and `/blogs/page/2/` routes are NOT in the approved 16 Phase 1 routes, and Phase 1 is strictly frontend-only without a CMS backend.
- **SEO Information Availability:** Live metadata captured (`title`: `"Raga Solutions Blog | Expert IT & Digital Tips"`, `description`: `"Discover the latest trends, tips, and strategies in digital marketing, web development, innovative solutions, etc at Raga Solutions' blog."`, `canonical`: `"/blogs/"`).
- **Required Work:** Decide frontend-only Phase 1 scope for `/blogs/`, build clean Light Theme Hero + 3-col overlapping blog grid reusing the design from `LatestNewsSection`.
- **Dependencies / Approval Needed:** **Strong architectural approval needed:** (1) Should `/blogs/` display only the 6–9 static featured posts in Phase 1 (with interactive modal/expandable summaries or future CMS integration note), since individual post routes & `/blogs/page/N/` are unapproved in Phase 1? (2) Confirm keeping `blog-1..6.jpg` thumbnails vs retrieving additional post `og:image` thumbnails.

---

### Route 9: `/contact-us/` (`src/app/contact-us/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (ready for Phase 3 kick-off with minor decisions)
- **Original Live Page Observations (`https://ragaadvertisers.com/contact-us/`):**
  - HTTP `200`, clean `0` horizontal overflow on Desktop (`1425px`) and Mobile (`375px`), clean **`1` `<h1>`** (`"Contact Us"`).
  - Sections (5 + Footer): Hero (`Contact Us` + breadcrumb, unique `2024/03/6-3-1.jpg`) -> Green intro `<h2>` (`"Get in Touch for Expert IT, Web Solutions, and Digital Marketing Services"`) -> Two-column Contact block (Left: `Head Office` address, phone `+91-9115591312`, email `info@ragaadvertisers.com`, `Opening Hours` Mon–Sat 10:00 AM–6:30 PM, Sun Closed; Right: `"Get In Touch!"` 5-field Fluent Form without CAPTCHA) -> Full-width Google Map iframe (`maps.google.com/maps?q=Raga%20Advertisers%20sector%2012...`) -> `"LOCATIONS:"` bar (`7` links: `/mumbai/`, `/delhi/`, `/london/`, `/zambia/`, `/dubai/`, `/spain/`, `/tanzania/`).
  - Live bug to avoid: Sector 12 address wrapped in `href="tel:+91-9878979111"` with literal `<br>` text inside link.
- **Local Implementation Observations:** Minimal `<h1>Contact Us</h1>` stub. Contact constants (`address`, `+91-9115591312`, `info@ragaadvertisers.com`, Global Offices list) already exist in `src/content/site.ts`, `src/lib/constants.ts`, and `src/content/home.ts`.
- **Missing Sections:** Hero banner; Intro heading; 2-column Head Office + Opening Hours + Inquiry Form card; Map embed/card; Locations strip/Offices section.
- **Missing Content:** Exact opening hours text (`Mon–Sat 10:00 AM–6:30 PM`, `Sun Closed`), Head Office intro sentence (`"Ready to embark on your digital marketing journey with Raga? We’d love to hear from you!"`), form field labels/placeholders & confirmation message.
- **Missing Images:** `2024/03/6-3-1.jpg` (Contact Us hero banner). Office flags (`6`) are already in `public/images/flags/`.
- **Missing Functionality:** **Frontend-only interactive Contact Form** (client-side validation for Name, Email, Phone, Subject, Message + accessible non-submitting confirmation state with direct phone/WhatsApp fallback, matching Phase 1 frontend-only rule), interactive Google Map embed (note `next.config.ts` compatibility / future CSP).
- **SEO Information Availability:** Live metadata captured (`title`: `"Contact Us for the best Digital Marketing services"`, `description`: `"Contact RaGa Advertisers - The best brand consulting firm and advertising agency in Panchkula today for the best digital marketing services in Panchkula"`, `canonical`: `"/contact-us/"`, JSON-LD `ContactPage`).
- **Required Work:** Implement responsive Light Theme `/contact-us/` reusing `siteConfig` + `OfficesSection` or clean locations cards, frontend-only validated form component (`"use client"`), Google Map embed + accessible fallback address link.
- **Dependencies / Approval Needed:** Minor approvals: (1) Whether to download `6-3-1.jpg` for Contact hero banner; (2) Map iframe approval vs external Google Maps link (important when CSP is later enabled); (3) `"LOCATIONS:"` 7 links (`/mumbai/`, `/delhi/`, `/london/`, etc.) are unapproved routes—display the approved 6 Global Offices cards (`INDIA`, `UAE`, `UK`, `SPAIN`, `ZAMBIA`, `TANZANIA`) as non-navigating office cards or static city labels instead; (4) Title/description update approval.

---

### Route 10: `/photography-service-in-panchkula/` (`src/app/photography-service-in-panchkula/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS CONTENT` / `NEEDS APPROVAL` for Related Services links & phone)
- **Original Live Page Observations (`https://ragaadvertisers.com/photography-service-in-panchkula/`):**
  - HTTP `200`, `3` `<h1>`s. Mobile `390px` exhibits horizontal scrollbar.
  - Sections (9): Hero -> Intro + `/book-an-appointment/` -> 5 Photography Sub-Services (`Portrait`, `Family`, `Product`, `Event`, `Fashion`, linking to `/services-*` sub-pages) -> `Related Services` (`27` links) -> `"We're Ready. Are You?"` + Head Office (`+91-9878979111`) + 5-field CF7 Form -> `"Let's Talk?"` -> 4-item FAQ Accordion -> Footer.
- **Local Implementation Observations:** Minimal `<h1>Photography Service in Panchkula</h1>` stub.
- **Missing Sections & Content:** Hero; Intro; 5 photography sub-service blocks; Related Services (mapped cleanly to approved routes); Ready banner + inquiry form; Let's Talk; 4 Photography FAQs.
- **Missing Images:** None unique in body (external `5-3.jpg` hero).
- **Missing Functionality:** Responsive layout eliminating mobile overflow, inquiry form UI, 4-item FAQ accordion, corrected links/phone anchors.
- **SEO Information Availability:** Live metadata captured (`title`: `"Professional Photography Services in Panchkula"`, `description`: `"Capture your best moments with our photography services in Panchkula. We specialize in events, portraits, and commercial shoots. Book now!"`, `canonical`: `"/photography-service-in-panchkula/"`).
- **Required Work:** Build reusable `PanchkulaServiceTemplate` layout cleanly in Light Theme with strict single `<h1>` (`Photography Services`), removing unapproved `/services-*` / `/book-an-appointment/` links.
- **Dependencies / Approval Needed:** Approve handling of the 5 unapproved `/services-*-photography/` links + 27 `"Related Services"` links (keep only approved routes or plain tags), phone standardization (`+91-9115591312` vs `+91-9878979111`), and SEO metadata update.

---

### Route 11: `/brand-consulting-company-panchkula/` (`src/app/brand-consulting-company-panchkula/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS CONTENT` / `NEEDS APPROVAL`)
- **Original Live Page Observations (`https://ragaadvertisers.com/brand-consulting-company-panchkula/`):**
  - HTTP `200`, `3` `<h1>`s. **Exhibits horizontal scrollbar on BOTH Desktop `1440px` and Mobile `390px`.** Includes a broken empty `<img>` inside `/services-brand-strategy/`.
  - Sections (9): Hero -> Intro -> 4 Sub-Services (`Brand Strategy`, `Brand Identity`, `Brand Messaging`, `Brand Positioning`) -> `Related Services` (`27` links) -> `"We're Ready"` + Head Office + Form -> `"Let's Talk?"` -> 5-item FAQ -> Footer.
- **Local Implementation Observations:** Minimal `<h1>Brand Consulting Company in Panchkula</h1>` stub.
- **Missing Sections & Content:** Hero; Intro; 4 Brand Consulting sections; Related Services; Inquiry form; Let's Talk; 5 Brand FAQs.
- **Missing Images:** None valid (broken empty `<img>` on live should NOT be migrated; external `5-3.jpg` hero).
- **Missing Functionality:** Overflow-free responsive layout, inquiry form UI, 5-item FAQ accordion.
- **SEO Information Availability:** Live metadata captured (`title`: `"Best Brand Consulting Company in Panchkula for Businesses"`, `description`: `"Raga Advertisers delivers impactful brand consulting in Panchkula, helping businesses build strong identities and drive long-term growth."`, `canonical`: `"/brand-consulting-company-panchkula/"`).
- **Required Work:** Apply shared `PanchkulaServiceTemplate`, fix desktop/mobile overflow, omit broken live `<img>`, remap unapproved links.
- **Dependencies / Approval Needed:** Same Panchkula sub-service link & `"Related Services"` filtering approval, phone/SEO metadata approval.

---

### Route 12: `/digital-marketing-company-in-panchkula/` (`src/app/digital-marketing-company-in-panchkula/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` for pricing discrepancy & copy-paste error)
- **Original Live Page Observations (`https://ragaadvertisers.com/digital-marketing-company-in-panchkula/`):**
  - HTTP `200`, `3` `<h1>`s (`Digital Marketing Company`, `We're Ready. Are You?`, `Frequently Asked Questions (FAQs)`). Mobile `390px` horizontal overflow.
  - **Content bugs:** `"We're Ready. Are You?"` contains copy-pasted SEO copy (`"In a highly competitive digital world, SEO is not just a luxury..."`); embeds Digital Marketing Pricing table (shares the `₹33,590` vs `₹33,990` conflict).
  - Sections (15+ blocks): Hero -> Intro -> Why Digital Marketing Matters -> Trusted Partner -> 10 Services + CTA -> Digital Marketing Pricing Table (`4` tiers) -> 12 Industries -> 6-Step Process -> 6 Benefits -> Trust -> Partner CTA -> `Related Services` -> Ready + Form -> Let's Talk -> 5 FAQs -> Footer.
- **Local Implementation Observations:** Minimal stub.
- **Missing Sections & Content:** All long-form digital marketing service blocks, 10 services, 6-step process, 6 benefits, pricing table, form, 5 FAQs.
- **Missing Images:** None in visible body (external `5-3.jpg` hero).
- **Missing Functionality:** Responsive pricing table (no mobile overflow), inquiry form UI, 5-item FAQ accordion, multiple CTAs.
- **SEO Information Availability:** Live metadata captured (`title`: `"Digital Marketing Company in Panchkula | Raga Advertisers"`, `description`: `"Grow your business with Raga Advertisers, a leading digital marketing company in Panchkula offering SEO, Ads, social media & web development."`, `canonical`: `"/digital-marketing-company-in-panchkula/"`).
- **Required Work:** Reuse shared `PanchkulaServiceTemplate` + responsive `PackageSummary` component, fix single `<h1>`, replace/omit broken out-of-scope links.
- **Dependencies / Approval Needed:** **Approval needed** to fix the copy-pasted SEO text in `"We're Ready. Are You?"` and confirm Starter `₹33,590` vs `₹33,990` pricing, plus Related Services & phone consistency.

---

### Route 13: `/lead-generation-services-in-panchkula/` (`src/app/lead-generation-services-in-panchkula/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` for staging link & unapproved CTAs)
- **Original Live Page Observations (`https://ragaadvertisers.com/lead-generation-services-in-panchkula/`):**
  - HTTP `200`, `4` `<h1>`s (including extra `<h1>What Are Lead Generation Services?</h1>`), **`61px` horizontal overflow on Mobile `390px`**.
  - **Staging URL bug:** Hero breadcrumb `"Home"` links to `https://newraga.ragaadvertisers.com/`.
  - Long-form page: Hero -> Intro -> Definition -> Why Panchkula -> 5 Reasons -> 5-Step Process -> Shared `Our PPC Pricing Plans` table (`₹15,000`–`₹51,000+/mo`) -> Channel/Industry guides (Google Ads, Social Media, SEO, Local, Real Estate, Healthcare, Education) -> 5 Benefits -> Why Raga -> Future -> Conclusion -> Related Services -> Ready + Form -> Let's Talk -> 5 FAQs.
- **Local Implementation Observations:** Minimal stub.
- **Missing Sections & Content:** Long-form Lead Generation & channel/industry copy, 5-step process, embedded PPC pricing summary, inquiry form, 5 FAQs.
- **Missing Images:** None in visible body (external `5-3.jpg` hero).
- **Missing Functionality:** Responsive PPC table without `61px` mobile overflow, inquiry form UI, 5-item FAQ accordion, fixed breadcrumb (`/` instead of staging URL!).
- **SEO Information Availability:** Live metadata captured (`title`: `"Lead Generation Services in Panchkula | Raga Advertisers"`, `description`: `"Get quality leads with Raga Advertisers in Panchkula through SEO, Google Ads, social media marketing, and performance marketing services."`, `canonical`: `"/lead-generation-services-in-panchkula/"`).
- **Required Work:** Migrate with single `<h1>`, clean `/` breadcrumb, responsive table, mapped `/contact-us/` + `/ppc-packages/` CTAs.
- **Dependencies / Approval Needed:** Approve fixing staging link `newraga.ragaadvertisers.com` -> `/`, remapping `/book-an-appointment/` -> `/contact-us/`, filtering `27` Related Services links, SEO metadata update.

---

### Route 14: `/seo-services-panchkula/` (`src/app/seo-services-panchkula/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` for link/phone/WhatsApp mapping)
- **Original Live Page Observations (`https://ragaadvertisers.com/seo-services-panchkula/`):**
  - HTTP `200`, `3` `<h1>`s, **`36px` horizontal overflow on Mobile `390px`**.
  - Features WhatsApp CTA (`Claim My Free SEO Audit` -> `wa.me/919115591312`), Head Office phone `+91-9878979111`.
  - Long-form page (`32` `<h2>`s, `28` `<h3>`s): Hero -> Intro -> Why SEO -> 5 Reasons -> 8 SEO Services -> Shared `Our SEO Packages` table (`₹15,000`–`₹51,000`) -> 6 Benefits -> 12 Industries -> 5-Step Process -> Local SEO -> 5 SEO Trends -> Trust -> Conclusion -> Related Services -> Ready + Form -> Let's Talk -> 5 FAQs.
- **Local Implementation Observations:** Minimal stub.
- **Missing Sections & Content:** Full SEO service copy (8 services, 6 benefits, 12 industries, 5 steps, 5 trends), embedded SEO packages table, inquiry form, 5 FAQs.
- **Missing Images:** None in visible body (external `5-3.jpg` hero).
- **Missing Functionality:** Mobile-safe SEO packages table, WhatsApp audit CTA, inquiry form UI, 5-item FAQ accordion.
- **SEO Information Availability:** Live metadata captured (`title`: `"Best SEO Company in Panchkula | by Raga Advertisers"`, `description`: `"Looking for the best SEO company in Panchkula? Raga Advertisers offers professional SEO services in Panchkula to improve rankings."`, `canonical`: `"/seo-services-panchkula/"`).
- **Required Work:** Implement using shared `PanchkulaServiceTemplate`, single `<h1>`, overflow-safe SEO packages block.
- **Dependencies / Approval Needed:** Clarify WhatsApp number on inline page CTAs (`wa.me/919115591312` on live vs floating `+91-9878979111` config), filter 27 Related Services links, confirm SEO metadata update.

---

### Route 15: `/webdevelopment-services-in-panchkula/` (`src/app/webdevelopment-services-in-panchkula/page.tsx`)

- **Current Implementation Status:** `PLACEHOLDER` (also `NEEDS APPROVAL` to clean duplicate sections, SEO text bleed & typos)
- **Original Live Page Observations (`https://ragaadvertisers.com/webdevelopment-services-in-panchkula/`):**
  - HTTP `200`, `3` `<h1>`s, **`17px` horizontal overflow on Mobile `390px`** (hero word `"Development"` overflows 390px width).
  - **Significant Live Content Bugs:**
    1. `"Our Web Development Services in Panchkula"` duplicates the exact 5 bullet headings/copy from `"Why Your Business Needs a Professional Website"` right above it.
    2. `"We're Ready. Are You?"` pastes SEO-specific text (`"In a highly competitive digital world, SEO is not just a luxury..."`).
    3. Typos in CTA copy (`"detalled"`, `"UULIX"`).
  - Sections: Hero -> Intro -> Overview -> Why Needed (`5` duplicated points) -> Services (`5` duplicated points) -> Website Pricing Plans (`5` tiers) -> 6 Industries -> 6 Why Choose Raga -> 4 Tech Stack groups -> 5 Benefits -> 6-Step Process -> Future/Get Started -> Related Services -> Ready + Form -> Let's Talk -> 5 FAQs.
- **Local Implementation Observations:** Minimal stub. (`17` Techstack icons already exist locally if reused visually in the Tech Stack block.)
- **Missing Sections & Content:** All Web Development long-form copy, pricing summary, process steps, inquiry form, 5 FAQs.
- **Missing Images:** None unique in body (`5-3.jpg` external hero). Local `public/images/techstacks/` already covers Tech Stack icons if desired.
- **Missing Functionality:** Responsive hero typography (`text-3xl sm:text-5xl` wrapping cleanly at `390px` so `"Development"` never overflows), overflow-safe 5-tier pricing summary, inquiry form UI, 5 FAQs.
- **SEO Information Availability:** Live metadata captured (`title`: `"Web Development Services in Panchkula | Raga Advertisers"`, `description`: `"Looking for professional web development services in Panchkula? Raga Advertisers creates responsive & custom websites for businesses"`, `canonical`: `"/webdevelopment-services-in-panchkula/"`).
- **Required Work:** Implement using `PanchkulaServiceTemplate`, clean responsive typography & pricing summary, single `<h1>`.
- **Dependencies / Approval Needed:** **Explicit client/copy approval required** before cleaning up the duplicated 5-item section, replacing the copy-pasted SEO paragraph in `"We're Ready"`, and fixing `"detalled"` / `"UULIX"` typos (per SEO/content rule against silent rewrites).

---

## 5. SEO Metadata Readiness Matrix

| Route | Local Metadata Currently Present | Live `<title>` & `<meta name="description">` Available? | Status |
|---|---|---|---|
| All `15` Routes | `title` (layout suffix `%s \| Raga Advertisers`), `canonical: "/<slug>/"` **only** (no `description`, no OG, no Twitter, no `JsonLd`) | **Yes — extracted cleanly from all 15 live Yoast headers** (plus live `BreadcrumbList` / `WebPage` / `AboutPage` / `ContactPage` / `LocalBusiness` JSON-LD types) | `NEEDS APPROVAL` before replacing Phase 1 local `title` strings and applying live descriptions via `buildMetadata()` |

---

## 6. Recommended Migration Order (Starting Page #1)

### Recommended First Page to Migrate: `/contact-us/`

**Why `/contact-us/` is the clear best page to implement first:**
1. **Unblocks Every Homepage CTA Immediately:** Almost every primary CTA on the already-completed Homepage (`Hero`, all `6` Service cards, `DigitalStacks`, `GlobalClients`, `LetsTalk`, `HeaderNav`, `Footer`) routes directly to `/contact-us/`. Migrating `/contact-us/` first removes the dead-end stub users hit from `/`.
2. **Pre-Approved Functionality & Zero Backend Blocker:** Phase 1 requirements explicitly permit a **frontend-only contact form UI** (client-side validation + interactive confirmation message, no backend endpoint). All contact metadata (`SCO 81, Sector-12, Panchkula`, `+91-9115591312`, `info@ragaadvertisers.com`, and all 6 Global Office addresses + verified flag PNGs) already lives in `src/content/site.ts`, `src/lib/constants.ts`, and `src/content/home.ts`.
3. **Minimal Asset & Content Ambiguity:** Only **1** optional inner-hero photo (`2024/03/6-3-1.jpg`) needs verification/download; there are zero pricing discrepancies, zero duplicated copy blocks, clean `1` `<h1>` semantics, and clean mobile stacking.
4. **Builds Reusable Form Component for 10 Other Pages:** Creating a clean, reusable `<InquiryForm />` UI component (`Name`, `Email`, `Phone`, `Subject`, `Message`) for `/contact-us/` directly unlocks the inquiry form section shared by all **4 Package pages** and all **6 Panchkula Service pages**.

### Suggested Phased Rollout After `/contact-us/`
1. **Batch 1 — Core Conversion & Trust Pages:** `/contact-us/` (unlocks `<InquiryForm />`), then **`/academy/`** (minimal assets, zero out-of-scope route conflicts), then **`/about-us/`** (reuses existing Homepage `TechStacks`, `DigitalStacks`, `CoreServices`, `Faq`, `LetsTalk`; requires 1 verified Founder photo download).
2. **Batch 2 — 4 Pricing Package Pages (`/ppc-packages/`, `/website-development-packages/`, `/seo-packages/`, `/digital-marketing-packages/`):** Share 1 reusable `PackagesPageTemplate` + responsive overflow-free `PricingComparisonMatrix` + `<InquiryForm />` + `Accordion` (requires client sign-off on `₹33,590` vs `₹33,990` and phone standardization).
3. **Batch 3 — `/service/` & 6 Panchkula Local Service Pages:** Build after client sign-off on filtering/remapping the `27` `"Related Services"` & `9` unapproved `/service/` card links, `Satya Estate` verification, and cleaning up the live copy-paste/typo bugs on `/digital-marketing-company-in-panchkula/` and `/webdevelopment-services-in-panchkula/`.
4. **Batch 4 — `/blogs/`:** Build once the Phase 1 static-archive vs future-CMS pagination/post-routing decision is approved.
