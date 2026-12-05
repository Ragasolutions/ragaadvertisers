# Raga Advertisers — Services Page (`/service/`) Content, Visual & SEO Audit Reference

**Route:** `/service/` (`src/app/service/page.tsx`)  
**Live Reference:** `https://ragaadvertisers.com/service/`  
**Local Project Check:** `http://localhost:3000/service/` (`.next/server/app/service.html`)  
**Audit Date:** 2026-12-05  
**Scope:** Strictly inspection-only. Zero source files, components, routes, metadata, global styles, assets, or frozen pages (`/`, `/about-us/`, `/academy/`) were modified.

---

## 1. Live Page Overview (`VERIFIED`)

- **HTTP & Runtime Status:** Live page `https://ragaadvertisers.com/service/` returns HTTP `200 OK` with `0` failed network requests (`24` initial requests), `0` horizontal overflow on Desktop (`1424.8px <= 1440px`), Tablet (`752.8px <= 768px`), and Mobile (`375.2px <= 390px`), and `2` runtime JS console errors (`Uncaught ReferenceError: grecaptcha is not defined` in LiteSpeed bundle and `Uncaught TypeError: e.dispatchEvent is not a function` in `jquery.min.js`).
- **Core Purpose:** Acts as the agency's master capabilities directory presenting **15 green service cards** (spanning IT, Digital Marketing, Creative, Offline/Outdoor Hoardings, PR, Voiceover, Video/Photography, Influencer, Advertising, and 3 industry verticals: Healthcare, Real Estate, Luxury Brand), followed by a **12-client Testimonials carousel**, **10-item FAQ accordion**, and **"Let's Talk?"** conversion section.
- **Major Migration Blockers Identified (`VERIFIED`):**
  1. **Out-of-Scope Link Density:** `9` of the `15` service cards plus **all 17 FAQ Q1 links** point to URLs outside the approved 16-route Phase 1 baseline (`/it-solutions-india/`, `/creative-services-graphic-design-india/`, `/public-relations-india/`, `/voiceover-services-india/`, `/hoardings-outdoor-advertising-panchkula/`, `/influencer-partnerships-india/`, `/advertising-company-india/`, `/healthcare-marketing-services-india/`, `/real-estate-marketing-services/`, `/luxury-brand-marketing/`, and `/services/*`), while 5 other cards link to `/...-india/` slugs instead of the approved `/...-panchkula/` equivalents.
  2. **Truncated Live Card Excerpts:** Cards `1`–`10` and Card `12` contain literal cut-off ellipsis fragments (`In today's...`, `daily....`, `the..`, `the best...`, `Transformation..`, `elevate your...`, `Public...`, `we...`, `and...`, `help you:...`, `audience...`).
  3. **Multiple `<h1>`s & Brand Inconsistency:** Renders `3` separate `<h1>` tags, switches branding to `"Raga Solutions"` in FAQ Q7–Q10, displays black `#000000` body-background gaps between sections, hotlinks `shthemes.net` demo backgrounds, uses `alt="Girl in a jacket"` on live footer badges, and includes `Satya Estate` in Testimonials (already flagged on Homepage).

---

## 2. Exact Section Order (`VERIFIED`)

Observed in `https://ragaadvertisers.com/service/` top-to-bottom DOM order:

1. **Shared Header (`<nav>`):** Sticky dark navigation bar (`Home`, `About Us`, `Services` [active], `Academy`, `Pricing` dropdown, `Blogs`, `Contact Us`, Desktop CTA `Call Us Today +91 9115591312`).
2. **Hero Banner (`#e90d319`, `bdevs-banner-pages.default`, Desktop `1424.8×630`):** Dark-washed background hotlinked to `shthemes.net/.../5-3.jpg`, `<h1>Our Services</h1>`, breadcrumb `Home | Our Services`, green bottom vertical divider.
3. **Section Intro Heading (`#6c1ab10`, `heading.default`, Desktop `h: 173`):** Centered **`<h1>`** `Experts in IT, Digital Marketing, and Web Solutions` on `#FFFFFF`.
4. **15 Service Cards Grid (`5 rows × 3 columns` of `icon-box.default` cards on Desktop & Tablet, `1 × 15` on Mobile):**
   - Row 1: `IT Solutions`, `Digital Solutions`, `Brand Consulting`
   - Row 2: `Creative Services`, `Web & Mobile Solutions`, `Photography Services`
   - Row 3: `Public Relations`, `Voiceover Services`, `Lead Generation Services`
   - Row 4: `Hoardings and Outdoor Advertising`, `Influencer Partnerships`, `Advertising Solutions`
   - Row 5: `Healthcare Marketing Solutions`, `Real Estate Marketing Solutions`, `Luxury Brand Marketing Solutions`
5. **Hidden Empty Container (`Sec 7`):** `vis: false`, empty HTML (`0` chars).
6. **Client Testimonials Carousel (`#89a0adb`, `bdevs-testimonial.default`, Desktop `h: 973`):** Eyebrow `What Clients Say?`, `<h1>Testimonials</h1>`, Owl Carousel of **12 unique clients** (`2` visible per slide on Desktop with `6` dots; `1` per slide on Tablet/Mobile with `12` dots; no Prev/Next buttons).
   *(Visual Bug: `60–70px` black `#000000` body gap renders between Testimonials and FAQ.)*
7. **Frequently Asked Questions (`#05b0488`, `nested-accordion.default`, Desktop `h: 619`):** `<h3>Frequently Asked Questions</h3>` + `10` collapsible `<details>`/`<summary>` FAQ items (`all collapsed` by default, `single-open` behavior).
   *(Visual Bug: Black `#000000` body gap renders between FAQ and Let's Talk.)*
8. **Let's Talk CTA Banner (`#affeaa7`, `bdevs-lets-talk.default`, Desktop `h: 481`):** Background hotlinked to `shthemes.net/.../banner2.jpg`, green script `We develop digital future`, `<h5>Let's Talk?</h5>`, green pill CTA `+91-9115591312` (`href="tel: +91-9115591312"` with leading whitespace bug), white pill CTA `Make an enquiry` (`/contact-us/`).
9. **Shared Footer & Chaty Widget (`<footer>`, bottom-left Chaty button):** Dark footer with 4 columns (`Blurb + socials`, `Services`, `Contact Info` + 4 broken `#` badge links, `Quick Links`), copyright bar, back-to-top circle, and Chaty widget (`+91-9878979111`).

---

## 3. Existing Content and Service Categories (`VERIFIED`)

*(All text extracted verbatim from live DOM — truncations marked explicitly.)*

### Hero & Intro
- **Hero Heading (`<h1>`):** `Our Services`
- **Breadcrumb:** `Home` | `Our Services`
- **Intro Heading (`<h1>`):** `Experts in IT, Digital Marketing, and Web Solutions`

### 15 Service Cards (`<h3>` Titles + Exact Live Body Excerpts)

*(Live page displays these 15 green cards as a uniform `5 × 3` grid without visible category labels; logically they group into Core Agency Services [Cards 1–5], Specialized Marketing & Production Services [Cards 6–12], and Industry Solutions [Cards 13–15].)*

| # | Card Title (`<h3>`) | Exact Live Body Copy (`VERIFIED`) | Live Defect / Comparison with Local `home.ts` |
| :-: | :--- | :--- | :--- |
| 1 | `IT Solutions` | `Applications & Software Development: Building Your Vision, Flawlessly Craft Exceptional User Experiences with RaGa Advertisers In today’s...` | **Truncated ellipsis (`In today's...`).** Full sentence already exists in `homeContent.coreServices[2]`: *"Applications & Software Development: Building Smart Digital Solutions RaGa Advertisers develops scalable applications and custom software that improve efficiency, enhance user experiences, and support business success"* |
| 2 | `Digital Solutions` | `Digital Marketing With the expertise of 12+ years in digital marketing, RaGa is serving prestigious brands daily....` | **Truncated ellipsis (`daily....`).** Complete sentence exists in `homeContent.coreServices[1]` (and `aboutUsContent.whatWeOffer.cards[1]`). |
| 3 | `Brand Consulting` | `RaGa Advertisers: Elevating Brands, Driving Success At RaGa Advertisers, we believe that a strong brand is the..` | **Truncated ellipsis (`the..`).** Not in `home.ts` (`NEEDS CLIENT CONFIRMATION` / complete copy when auditing brand consulting page). |
| 4 | `Creative Services` | `Creative Services: Fueling Your Brand’s Imagination RaGa Advertisers: Where Creativity Meets Strategy At RaGa Advertisers, the best...` | **Truncated ellipsis (`the best...`).** Full description unconfirmed. |
| 5 | `Web & Mobile Solutions` | `Web Development: Crafting Digital Experiences RaGa Advertisers Web Design Agency In Panchkula: Your Partner in Digital Transformation..` | **Truncated ellipsis (`Transformation..`).** Clean full copy exists in `homeContent.coreServices[0]` & `aboutUsContent.whatWeOffer.cards[0]`. |
| 6 | `Photography Services` | `Capture Timeless Moments with Professional Photoshoot Services in Panchkula Looking to create lasting memories or elevate your...` | **Truncated ellipsis (`elevate your...`).** Full description unconfirmed. |
| 7 | `Public Relations` | `Public Relations: Amplifying Your Brand’s Voice RaGa Advertisers: Your Partner in Public Relations At RaGa Advertisers, Public...` | **Truncated ellipsis (`Public...`).** Full description unconfirmed. |
| 8 | `Voiceover Services` | `Voiceover Services: Your Voice, Your Brand Elevate Your Brand with Professional Voice Overs At RaGa Advertisers, we...` | **Truncated ellipsis (`we...`).** Full description unconfirmed. |
| 9 | `Lead Generation Services` | `Lead Generation Services Generate Quality Leads and Drive Conversions At RaGa Advertisers, we specialise in developing and...` | **Truncated ellipsis (`and...`).** Full description unconfirmed. |
| 10 | `Hoardings and Outdoor Advertising` | `Make a lasting impression with our eye-catching hoarding and outdoor advertising solutions. We can help you:...` | **Truncated colon+ellipsis (`help you:...`).** Missing bullet points that followed colon on WordPress source page. |
| 11 | `Influencer Partnerships` | `Influencer Partnerships Collaborate with influential individuals to amplify your brand’s message and reach a wider audience.` | Complete sentence. |
| 12 | `Advertising Solutions` | `At RaGa Advertisers, we specialize in crafting innovative advertising solutions that resonate with your target audience...` | **Truncated ellipsis (`audience...`).** Full description unconfirmed. |
| 13 | `Healthcare Marketing Solutions` | `At RaGa Advertisers, we specialize in delivering performance-focused healthcare digital marketing solutions that build credibility, attract quality patients, and accelerate your brand growth` | Complete sentence. Cleanly represented in `homeContent.specializedServices[2]`. |
| 14 | `Real Estate Marketing Solutions` | `At RaGa Advertisers, we craft precision-driven real estate digital marketing strategies that elevate your brand presence, attract high-intent buyers, and turn every listing into a powerful sales opportunity` | Complete sentence. Cleanly represented in `homeContent.specializedServices[1]`. |
| 15 | `Luxury Brand Marketing Solutions` | `RaGa Advertisers, we craft refined digital marketing strategies for luxury brands that elevate perception, attract discerning audiences, and transform exclusivity into lasting brand value` | Missing leading `"At "` on live `/service/`. Fixed already in `homeContent.specializedServices[0]`. |

### Testimonials Carousel (`12` Live Items vs `15` Local `homeContent.testimonials`)
- **Eyebrow:** `What Clients Say?` | **Heading:** `Testimonials`
- **Live Clients (`12`):** `Laimaa Fertility`, `1HPlus Hospitals`, `IVY Hospital`, `Jasmine Sandlas`, `Mahindra Irrigations`, `Escorts Kubota`, `Sagar Ratna`, `Affinity Salon`, `Looks Salon`, `BMW`, `Shalby Hospitals`, **`Satya Estate`** *(live quote: "RaGa Advertisers has been instrumental in helping us generate leads and drive sales. Their effective digital marketing strategies, including social media marketing and paid advertising, have helped us reach our target audience and achieve our marketing goals.")*.
- **Comparison Note (`VERIFIED`):** All `11` verified clients (`Laimaa Fertility` through `Shalby Hospitals`) already exist locally with cleaned copy (`"a creative digital agency"` phrasing matches Homepage) inside `src/content/home.ts`, plus `UOB Global`, `Yield4Finance`, `ICRA`, and `Polo Labs`. **`Satya Estate`** is explicitly listed in `homeContent.testimonials.flaggedReferenceNote: "Satya Estate"` and omitted locally pending client confirmation.

### Frequently Asked Questions (`10` Live Q&As)
- **Heading:** `Frequently Asked Questions`
- Exact 10 questions (`Q1`–`Q10`): Identical wording to `src/content/home.ts` `faq.items` (`Q1`: `"What services does RaGa Advertisers offer?"` + 17 items; `Q2`–`Q6` `"RaGa Advertisers"`; **`Q7`–`Q10` use `"Raga Solutions"` on live `/` and `/service/`** — note `/about-us/` standardized brand naming to `"Raga Advertisers"` in `src/content/about-us.ts`, whereas `src/content/home.ts` kept `"Raga Solutions"` per Homepage preservation rules).

---

## 4. SEO Metadata (`VERIFIED`)

| Tag / Property | Live WordPress (`/service/`) | Local Stub (`.next/server/app/service.html`) | Gap / Recommendation |
| :--- | :--- | :--- | :--- |
| **`<title>`** | `IT, Digital Solutions & Web Services \| Ads & Leads` | `Services \| Raga Advertisers` *(uses `layout.tsx` `title.template`)* | `NEEDS APPROVAL` — confirm restoring live SEO title with `useAbsoluteTitle: true` in `buildMetadata()` vs SEO update |
| **`meta[name="description"]`** | `Discover our services: IT Solutions, Digital Solutions, Web & Mobile Development, Advertising, Lead Generation, and more.` | `Raga Advertisers: Best website design & digital marketing company in India...` *(root `layout.tsx` fallback!)* | `MISSING LOCALLY` / `NEEDS APPROVAL` — local stub uses generic agency homepage description |
| **`meta[name="robots"]`** | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` | `index, follow` | Compatible (`buildMetadata()` matches Googlebot directives cleanly) |
| **`link[rel="canonical"]`** | `https://ragaadvertisers.com/service/` | `https://ragaadvertisers.com/service/` | `VERIFIED` — matches |
| **Open Graph (`og:*`)** | `og:locale`, `og:type` (`article`), `og:title`, `og:description`, `og:url`, `og:site_name` *(**NO `og:image` tag!**)* | **None** (`0` tags) | `MISSING LOCALLY` — add `buildMetadata()` OG tags (`openGraphType: "website"`) + verified OG image if approved |
| **Twitter (`twitter:*`)** | `twitter:card` (`summary_large_image`), `Reading time: 15 minutes` | **None** (`0` tags) | `MISSING LOCALLY` — populate cleanly via `buildMetadata()` |

**Keywords Observed (`VERIFIED`):** Primary topics present in live title/description/H1/cards include *IT Solutions*, *Digital Solutions*, *Web & Mobile Solutions*, *Digital Marketing*, *Lead Generation Services*, *Advertising Solutions*, *Brand Consulting*, *Panchkula* (in Web Design & Photography card excerpts and schema). No dedicated Yoast keyword meta tag exists (and search engines do not use `meta[name="keywords"]`).

---

## 5. Heading Hierarchy (`VERIFIED`)

### Live WordPress Heading Defects
Live `/service/` violates semantic accessibility order:
- **`3` `<h1>` tags on one page:**
  1. `<h1>Our Services</h1>` (Hero)
  2. `<h1>Experts in IT, Digital Marketing, and Web Solutions</h1>` (Intro band — should be `<h2>`)
  3. `<h1>Testimonials</h1>` (renders ARIA character-spaced `"T e s t i m o n i a l s"`, should be `<h2>`)
- Skipped level between `<h1>` (`Experts...`) and `<h3>` (all `15` service cards jump straight from `h1` to `h3`, omitting `h2` grouping).
- Empty/hidden heading placeholders (`8` invisible headings `i:18–25` + `1` hidden FAQ heading) + `<h5>` used for phone number in Header and `Let's Talk?` CTA heading (`<h6>We develop digital future</h6>`).
- Letter-spacing inline DOM rendering causes accessibility tree to read `"W h a t C l i e n t s S a y ?"`, `"T e s t i m o n i a l s"`, `"W e d e v e l o p d i g i t a l f u t u r e"`.

### Recommended Semantic Hierarchy (`Recommendation`)
- **Single `<h1>`:** `Our Services` *(or SEO-approved primary title if supplied)*
- **`<h2>`:** `Experts in IT, Digital Marketing, and Web Solutions`
  - **`<h3>`:** Each of the `15` Service Cards *(visually identical `5 × 3` card structure with `<h3>` card titles)*
- **`<h2>`:** `Testimonials` *(reusing clean `TestimonialsSection` heading hierarchy)* -> `<h3>` Client Names
- **`<h2>`:** `Frequently Asked Questions` -> `<h3>` FAQ Questions
- **`<h2>`:** `Let's Talk?`

---

## 6. Internal and External Links (`VERIFIED`)

### A. Live Service Cards Route Audit (15 Cards -> 30 `<a>` Elements: Icon + Title)

| # | Card Name | Live `href` | Approved Route Status | Recommended Action |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `IT Solutions` | `/it-solutions-india/` | **UNAPPROVED** (`OUT OF SCOPE`) | Link CTA/card to `/contact-us/` or keep non-linked (`NEEDS APPROVAL`) |
| 2 | `Digital Solutions` | `/digital-solutions-india/` | **UNAPPROVED slug** (Semantic match exists) | Map to approved **`/digital-marketing-company-in-panchkula/`** (`NEEDS APPROVAL`) |
| 3 | `Brand Consulting` | `/brand-consulting-india/` | **UNAPPROVED slug** (Semantic match exists) | Map to approved **`/brand-consulting-company-panchkula/`** (`NEEDS APPROVAL`) |
| 4 | `Creative Services` | `/creative-services-graphic-design-india/` | **UNAPPROVED** (`OUT OF SCOPE`) | Remove dead route -> `/contact-us/` CTA or unlinked card (`NEEDS APPROVAL`) |
| 5 | `Web & Mobile Solutions` | `/web-mobile-solutions-india/` | **UNAPPROVED slug** (Semantic match exists) | Map to approved **`/webdevelopment-services-in-panchkula/`** (`NEEDS APPROVAL`) |
| 6 | `Photography Services` | `/photography-services-panchkula/` | **UNAPPROVED slug** (Note plural vs singular!) | Map to approved **`/photography-service-in-panchkula/`** (`NEEDS APPROVAL`) |
| 7 | `Public Relations` | `/public-relations-india/` | **UNAPPROVED** (`OUT OF SCOPE`) | Route CTA to `/contact-us/` or unlinked card (`NEEDS APPROVAL`) |
| 8 | `Voiceover Services` | `/voiceover-services-india/` | **UNAPPROVED** (`OUT OF SCOPE`) | Route CTA to `/contact-us/` or unlinked card (`NEEDS APPROVAL`) |
| 9 | `Lead Generation Services` | `/lead-generation-india/` | **UNAPPROVED slug** (Semantic match exists) | Map to approved **`/lead-generation-services-in-panchkula/`** (`NEEDS APPROVAL`) |
| 10 | `Hoardings and Outdoor Advertising` | `/hoardings-outdoor-advertising-panchkula/` | **UNAPPROVED** (`OUT OF SCOPE`) | Route CTA to `/contact-us/` or unlinked card (`NEEDS APPROVAL`) |
| 11 | `Influencer Partnerships` | `/influencer-partnerships-india/` | **UNAPPROVED** (`OUT OF SCOPE`) | Route CTA to `/contact-us/` or unlinked card (`NEEDS APPROVAL`) |
| 12 | `Advertising Solutions` | `/advertising-company-india/` | **UNAPPROVED** (`OUT OF SCOPE`) | Route CTA to `/contact-us/` or unlinked card (`NEEDS APPROVAL`) |
| 13 | `Healthcare Marketing Solutions` | `/healthcare-marketing-services-india/` | **UNAPPROVED** (`OUT OF SCOPE`) | Matches `homeContent.specializedServices` CTA -> `/contact-us/` (`READY FOR IMPLEMENTATION` with confirmation) |
| 14 | `Real Estate Marketing Solutions` | `/real-estate-marketing-services/` | **UNAPPROVED** (`OUT OF SCOPE`) | Matches `homeContent.specializedServices` CTA -> `/contact-us/` (`READY FOR IMPLEMENTATION` with confirmation) |
| 15 | `Luxury Brand Marketing Solutions` | `/luxury-brand-marketing/` | **UNAPPROVED** (`OUT OF SCOPE`) | Matches `homeContent.specializedServices` CTA -> `/contact-us/` (`READY FOR IMPLEMENTATION` with confirmation) |

> Note: **`/seo-services-panchkula/`** is also in the approved 16 routes and is linked cleanly inside FAQ Q1 (`Search Engine Optimization (SEO)`). Notice it has no standalone card among the 15 live cards on `/service/`.

### B. FAQ Q1 Links (`17` Legacy `/services/*` Links — ALL Unapproved on Live)
- All `17` links inside FAQ #1 on live `/service/` use obsolete `/services/...` paths (`/services/digital-marketing/`, `/services/it-solutions/`, `/services/creative-services/`, `/services/brand-consulting/`, `/services/applications-and-software-development/`, `/services/public-relations/`, `/services/photography-services/`).
- **Local Benchmark (`src/content/home.ts` & `src/content/about-us.ts`):** Already resolves this cleanly: links SEO (`/seo-services-panchkula/`), PPC (`/lead-generation-services-in-panchkula/`), Social Media Marketing (`/digital-marketing-company-in-panchkula/`), Web Design & Development (`/webdevelopment-services-in-panchkula/`), Brand Consulting (`/brand-consulting-company-panchkula/`), Video Production (`/photography-service-in-panchkula/`), and IT Services (`/service/` or neutral badge on `/service/` itself), while keeping `ERP`, `CRM`, `Content Marketing`, `Email Marketing`, `FINTECH`, `HRM`, `Public Relations`, `Creative Services`, `UI/UX`, `Mobile Applications` as non-linked text chips!

### C. Body CTAs, Phones, Empty Links & Footer
- Hero Breadcrumb `Home` -> `/` (`APPROVED`)
- Let's Talk Phone CTA -> Live bug `href="tel: +91-9115591312"` (extra space); fixed in `LetsTalkSection` (`tel:+91-9115591312`)
- Let's Talk Enquiry CTA -> `/contact-us/` (`APPROVED`)
- **Broken Hidden Anchors:** `2` empty hidden `<a href="">` links in testimonial DOM.
- **Footer Out-of-Scope & Broken Links (Already Fixed in `src/content/site.ts`):** Live footer links to 10 unapproved routes (`/seo-services-india/`, `/lead-generation-india/`, `/web-mobile-solutions-india/`, `/mobile-app-development-india/`, `/brand-consulting-india/`, `/photography-services-india/`, `/pricing/`, `/local-services/`, `/privacy-policy/`, `/terms-conditions/`) plus `4` broken `href="#"` badge links. External social links: Instagram (`instagram.com/ragaadvertisers/`), Facebook (`facebook.com/share/16o8AScCj8/`), LinkedIn (`linkedin.com/company/raga-advertisers/?originalSubdomain=in`), and WhatsApp Chaty (`web.whatsapp.com/send?phone=919878979111&text=`).
- **Phone Conflict Reminder:** `+91-9115591312` appears in Header, Let's Talk, Footer; `+91-9878979111` appears in Chaty widget (`tel:` & WhatsApp) and `LocalBusiness` JSON-LD (`"098789 79111"`). Both already cleanly parameterized in `CONTACT_CONFIG`.

---

## 7. Images and Asset Requirements (`VERIFIED`)

| Live Asset Usage | Live Source URL | Dimension / Format | Local Repository Status | Notes / Action Needed |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Background (`banner-header`)** | `https://shthemes.net/demosd/acens/wp-content/uploads/2024/03/5-3.jpg` | CSS bg (`1424.8×630` box) | `public/images/hero/about-hero-bg.jpg` (`1600×900`) already downloaded & Defender-scanned during About Us migration (`5-3-1.jpg` was the Raga domain version!) | Reuse verified local `/images/hero/about-hero-bg.jpg` (`1600×900`) or clean solid `#FFFFFF` Light Theme Hero (NO `shthemes.net` hotlink!) |
| **Yoast `primaryImageOfPage` Schema** | `https://ragaadvertisers.com/wp-content/uploads/2025/01/hand-drawn-illustration-people-with-smartphone-marketing_52683-66659.avif` | `626×417` AVIF | **MISSING LOCALLY** (and not visibly rendered anywhere on live `/service/` DOM!) | Do NOT reuse unrelated hidden stock AVIF (`52683-66659` is a Freepik filename ID). Use verified local hero/brand asset in schema or omit unrendered image |
| **Service Card Icons 1–12** | Theme font glyphs (`<i>`) | N/A | Use clean `lucide-react` icons (matching `AboutServicesSection`, `CoreServicesSection`) | Zero raster/external icon dependencies needed |
| **Service Card Icons 13–15** | 3 inline `<svg>` (`512×512`, `64×64`, `128×128` viewBox, rendered `86×86`) | Inline SVG | Already replaced with crisp `lucide-react` (`HeartPulse`, `Building2`, `Gem`) in `SpecializedServicesSection.tsx` | Zero download needed |
| **Testimonials Logos (`11` verified)** | `IVY.png`, `jasmine-1.png`, `mahindra-epc-1.png`, `Untitled-design.png`, `sagar-1.png`, `affinity-1.png`, `looksaloon.png`, `bmw-1.png`, `shalby-1.png`, `laimaa-fertility.jpg`, `1Hplus-1-...png` | Square/contain avatars (`58.8×58.8`) | **ALL `11` ALREADY LOCAL** in `/images/testimonials/*` and `/images/clients/*` (verified in `src/content/home.ts`) | Ready immediately via `TestimonialsSection` |
| **Testimonial Logo #12 (`Satya Estate`)** | `https://ragaadvertisers.com/wp-content/uploads/2024/11/satya-estates.png` | Client avatar | **MISSING LOCALLY** & **`flaggedReferenceNote: "Satya Estate"` in `home.ts`** | Exclude unless client explicitly re-approves & verifies Satya Estate |
| **Let's Talk Background** | `https://shthemes.net/demosd/acens/wp-content/uploads/2024/03/banner2.jpg` | `1600×900` | Already local `/images/hero/lets-talk-bg.jpg` (`1600×900`) inside `LetsTalkSection` | Ready immediately |
| **Footer Logo & 4 Badges** | `Raga-new-Logo.png`, `1-1.png`..`4-1.png` | Local PNGs with `"Girl in a jacket"` alt bug on live | Already local in `/images/brand/` & `/images/badges/` with proper accessible alt text in `Footer.tsx` | Fixed locally |

---

## 8. Existing Structured Data (`VERIFIED`)

Live `/service/` emits **2 `<script type="application/ld+json">` blocks**:
1. **Yoast `@graph`:** `WebPage` (`https://ragaadvertisers.com/service/`), `ImageObject` (pointing to hidden stock `...52683-66659.avif`, `626×417`, caption `"IT Services"`), `BreadcrumbList` (`1: Home`, `2: Services` missing `item` URL), `WebSite`, `Organization` (`RAGA-LqsOGO.png`).
2. **Broken `LocalBusiness` Block (DO NOT MIGRATE):**
   - Invalid `"@id": ""` (empty identifier)
   - Invalid `"image": "https://drive.google.com/drive/folders/1K5JrPwEZHKRIIvap6QX-LkSlEMgv0JJn?usp=drive_link"`
   - Phone `"098789 79111"` conflicts with page `+91-9115591312`
   - Price range `"Rs 8499 - 85000"` and mismatched `"RaGa Advertiser's Pvt Ltd"` spelling.

**Recommended Next.js Schema Plan (`Recommendation`):**
- Keep `WebPage` (`https://ragaadvertisers.com/service/#webpage`) + `BreadcrumbList` (`Home -> Services`, with valid `item` URLs) + clean `ImageObject` (if desired, pointing to verified local asset — NOT the hidden Freepik AVIF!).
- Reference `#website` and `#organization` cleanly without duplicating global definitions if omitted or following exact route rules at implementation time.
- Do **not** add `Service` / `OfferCatalog` / `FAQPage` rich-result schema for unverified pricing/truncations or commercial FAQ blocks unless approved.

---

## 9. Desktop, Tablet and Mobile Observations (`VERIFIED`)

| Viewport | Layout & Wrapping Findings | Overlap / Spacing / Navigation Defects on Live Site |
| :--- | :--- | :--- |
| **Desktop (`1440×900`)** | `1424.8px` width (`0` overflow). `5 × 3` symmetric green cards grid. Testimonials shows `2` cards per view (`6` dots). | Black `#000000` body-background bands (`60–70px`) leak between Testimonials -> FAQ -> Let's Talk. `11` cards have cut-off `...` text. Letter-spaced ARIA headings. |
| **Tablet (`768×1024`)** | `752.8px` width (`0` overflow). Testimonials switches to `1` card (`12` dots). | **3-column service card grid fails to wrap to `2` columns!** Cards squeeze to `224px` width & stretch vertically `407–553px` tall. **Back-to-Top button touches/overlaps copyright text** on bottom-right. Footer stays cramped 4 columns (`180px` each) & squishes badges (`step_39_shot_5.png`). Header phone hides cleanly. |
| **Mobile (`390×844`)** | `375.2px` width (`0` overflow). Service cards stack cleanly `1 × 15`. Testimonials shows `1` card (`12` dots). | **Severe bottom overlap:** Chaty icon covers `"© 20"` and Back-to-Top covers `"tisers"` on copyright text (`step_46_shot_7.png`); floating buttons also overlap testimonial dots near bottom of carousel (`step_46_shot_4.png`). Mobile menu expands vertically inside header bar rather than full-height locked drawer. |

*(Visually verified across `step_24_shot_1..8.png`, `step_35_shot_1.png`, `step_39_shot_1..5.png`, `step_46_shot_1..7.png`, and local placeholder `step_48_shot_1.png`.)*

---

## 10. Current Local Implementation Status (`VERIFIED`)

- **Route File (`src/app/service/page.tsx`):** 14-line placeholder rendering `<main className="mx-auto max-w-6xl px-4 py-16"><h1>Services</h1></main>`, `title: "Services"` (renders `"Services | Raga Advertisers"`), `canonical: "/service/"`, inherited fallback homepage description, `0` OG tags, `0` Twitter tags, `0` JSON-LD scripts (`verified in .next/server/app/service.html` and Chromium `step_48_shot_1.png`).
- **Existing Reusable Components Available Immediately:**
  - Shared Chrome: `Header`, `Footer`, `FloatingContact` (already fixes Tablet/Mobile overlaps, badge squishing, `Girl in a jacket` alt text, and body drawer scroll lock).
  - UI Primitives: `SectionHeading`, `ButtonLink`, `Carousel`, `Accordion`, `JsonLd`.
  - Feature Sections Ready to Reuse Directly or Adapt:
    - `TestimonialsSection` (`src/features/home/TestimonialsSection.tsx` — renders the `15` verified client testimonials in Modern Light Theme `#55B202` cards with crisp local logos & Prev/Next controls + excludes unverified `Satya Estate`).
    - `FaqSection` / `Accordion` (`src/content/home.ts` / `src/content/about-us.ts` pattern — 10 FAQs with approved routes mapped cleanly).
    - `LetsTalkSection` (`src/features/home/LetsTalkSection.tsx` — crisp light-washed `lets-talk-bg.jpg`, `+91-9115591312` clean `tel:` link, `/contact-us/` CTA).
    - `AboutHeroSection` (`src/features/about-us/AboutHeroSection.tsx` — architectural pattern for Modern Light Theme Hero with `Home / Services` breadcrumb & single `<h1>`).

---

## 11. Missing Sections and Content (`VERIFIED`)

Comparing live `/service/` with local `src/app/service/page.tsx`:

1. **Hero Section:** Missing light-washed Hero banner, breadcrumb (`Home / Services`), vertical accent cue.
2. **Intro Section Heading:** Missing `"Experts in IT, Digital Marketing, and Web Solutions"`.
3. **All 15 Service Cards (`5 × 3` Grid):**
   - Full verified copy missing for **`9` services** not in `src/content/home.ts` (`Brand Consulting`, `Creative Services`, `Photography Services`, `Public Relations`, `Voiceover Services`, `Lead Generation Services`, `Hoardings and Outdoor Advertising`, `Influencer Partnerships`, `Advertising Solutions`) due to live WordPress truncations (`...`), plus missing full descriptions for **`2` core services** if exact live lead-ins (`"Building Your Vision, Flawlessly..."`) were ever desired vs using the verified `homeContent.coreServices` copy for `IT Solutions`, `Digital Solutions`, and `Web & Mobile Solutions`.
   - `13`–`15` (`Healthcare`, `Real Estate`, `Luxury Brand`) already have complete verified copy in `homeContent.specializedServices`.
4. **Client Testimonials Carousel:** Missing from `/service/` route (`TestimonialsSection` component already exists!).
5. **10-Item FAQ Section:** Missing from `/service/` route (`Accordion` + FAQ content already exist!).
6. **Let's Talk Closing Band:** Missing from `/service/` route (`LetsTalkSection` component already exists!).
7. **Route-Scoped SEO & JSON-LD:** Missing SEO `title` (`IT, Digital Solutions & Web Services | Ads & Leads` or SEO-updated target), SEO `description`, `og:*`/`twitter:*` metadata, and clean `WebPage`/`BreadcrumbList` JSON-LD.

---

## 12. Recommended Implementation Structure (`RECOMMENDATION` — Do Not Execute Until Approved)

Preserving the exact Modern Light Theme tokens (`#FFFFFF`, `#F5F7F4`, `#55B202`, `#171717`, `#666666`, `#E8EAE6`), original section flow, and live visual card layout cleanly:

1. **Services Hero (`#FFFFFF`):** Light-washed `/images/hero/about-hero-bg.jpg` (or clean `#FFFFFF` surface), **single `<h1>Our Services</h1>`**, `Home / Services` breadcrumb, vertical green bar.
2. **Service Intro + 15-Card Services Directory (`#F5F7F4`):**
   - Centered `<h2>Experts in IT, Digital Marketing, and Web Solutions</h2>`
   - Responsive **`1 col (Mobile 390px) -> 2 cols (Tablet 768px) -> 3 cols (Desktop 1440px)`** grid of `#55B202` cards (fixing Tablet's cramped 3-column squeeze!), matching the live `5 × 3` desktop composition with uniform `lucide-react` icons, non-truncated readable copy, and consistent `#171717` / crisp CTAs targeting ONLY approved routes.
   - *(Optional semantic enhancement if approved: subtle visual grouping or clean `5 × 3` grid preserving live order while linking cards `2, 3, 5, 6, 9` to Panchkula slugs + remaining cards to `/contact-us/`.)*
3. **Testimonials Section (`#FFFFFF`):** Reuse verified `TestimonialsSection` (or shared wrapper with clean surface prop) displaying client cards in `#55B202` carousel (without unverified `Satya Estate`).
4. **Frequently Asked Questions (`#F5F7F4`):** `<h2>Frequently Asked Questions</h2>` + `Accordion` with brand-consistent `Raga Advertisers` copy and approved internal chips (omitting self-link on `/service/` if desired, keeping unmapped services unlinked).
5. **Let's Talk CTA Band (`#FFFFFF` / `#F5F7F4` clean alternation):** Reuse `LetsTalkSection` cleanly above dark `#171717` Footer (`0` black background gaps, `0` overlapping controls).

---

## 13. Pending Business or SEO Team Confirmations (`NEEDS CLIENT CONFIRMATION` / `NEEDS APPROVAL`)

Before implementing `src/app/service/page.tsx`, the following items **must** be confirmed so no copy, links, or claims are invented:

1. **Complete Text for the 11 Truncated Service Cards (`...` on live):**
   - Approve reusing the existing verified homepage copy (`homeContent.coreServices`) for **`IT Solutions`**, **`Digital Solutions`**, and **`Web & Mobile Solutions`**.
   - Provide or approve conservative complete copy (free of `...` truncations) for the **8 remaining truncated cards**: `Brand Consulting`, `Creative Services`, `Photography Services`, `Public Relations`, `Voiceover Services`, `Lead Generation Services`, `Hoardings and Outdoor Advertising` (note trailing colon `We can help you:...` on live!), and `Advertising Solutions`.
2. **Route & Link Mapping Decision for the 15 Cards (`CRITICAL`):**
   - Confirm mapping the `5` matching live `-india/` / plural cards to approved Phase 1 routes:
     - `Digital Solutions` -> `/digital-marketing-company-in-panchkula/`
     - `Brand Consulting` -> `/brand-consulting-company-panchkula/`
     - `Web & Mobile Solutions` -> `/webdevelopment-services-in-panchkula/`
     - `Photography Services` -> `/photography-service-in-panchkula/`
     - `Lead Generation Services` -> `/lead-generation-services-in-panchkula/`
   - Confirm CTA behavior for the **`10` unapproved service routes** (`IT Solutions`, `Creative Services`, `Public Relations`, `Voiceover Services`, `Hoardings & Outdoor`, `Influencer Partnerships`, `Advertising Solutions`, `Healthcare`, `Real Estate`, `Luxury Brand`): recommended to link card CTA pills cleanly to **`/contact-us/`** (matching `homeContent.specializedServices`) or keep unlinked.
3. **SEO Metadata Approval:**
   - Confirm whether to keep the live Yoast title/description (`IT, Digital Solutions & Web Services | Ads & Leads` / `Discover our services: IT Solutions, Digital Solutions, Web & Mobile Development, Advertising, Lead Generation, and more.`) or supply an updated SEO title/description + confirm whether an `og:image` should be assigned (live `/service/` currently has none, and Yoast's hidden `...52683-66659.avif` is unused/unverified).
4. **`Satya Estate` Testimonial Verification:**
   - Confirm whether `Satya Estate` (`satya-estates.png`) should remain excluded (matching Homepage `flaggedReferenceNote: "Satya Estate"`) or be verified and included.
5. **FAQ Q7–Q10 Brand Naming (`Raga Solutions` vs `Raga Advertisers`):**
   - Confirm standardizing `"Raga Solutions"` -> `"Raga Advertisers"` in FAQ Q7–Q10 on `/service/` (matching `/about-us/`) vs preserving live wording.
6. **`TestimonialsSection` Surface Alternation & Hero Background:**
   - Confirm reusing verified local `/images/hero/about-hero-bg.jpg` (same original WordPress `5-3-1.jpg` subpage hero asset, excluding `shthemes.net`) vs solid white `#FFFFFF` Hero, and confirm alternating surfaces cleanly between `ServiceGrid -> Testimonials -> FAQ -> LetsTalk`.
