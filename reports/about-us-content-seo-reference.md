# Raga Advertisers: `/about-us/` Page — Content, SEO & Visual Extraction Reference

**Extraction Date:** 2026-12-04  
**Live Reference URL:** `https://ragaadvertisers.com/about-us/` (`HTTP 200 OK`)  
**Local Route:** `/about-us/` ([src/app/about-us/page.tsx](file:///c:/Projects/raga%20advertisers/src/app/about-us/page.tsx))  
**Viewports Verified:** Desktop (`1440 × 900`), Tablet (`768 × 1024`), Mobile (`390 × 844`)

> **Reference Document Note:** No separate "About Us SEO Audit Report" file was present or attached in the workspace or uploaded artifacts (`media_1795858833147_4bb4a087.docx` covers only the Homepage `/`). Accordingly, SEO metadata, schema, and link checks below compare the **live WordPress extraction** directly against our **current local stub** and **16-route Phase 1 baseline** ([remaining-pages-migration-audit.md](file:///c:/Projects/raga%20advertisers/reports/remaining-pages-migration-audit.md)). Current live SEO values are strictly distinguished from proposed recommendations.

---

## 1. Page Overview

- **Live Page Role:** Agency overview, founder profile (`Gauravv Jaitely`), capability summary, customer loyalty philosophy, agency approach, promo video, core service cards, tech/digital stack carousels, 10-item FAQ, and Lead CTA.
- **Desktop Dimensions:** `1424.8 × 6948.09px` (`0px` horizontal overflow); Tablet: `752.8 × 8593.91px` (`0px` overflow); Mobile: `375.2 × 12127.36px` (`0px` page overflow, though stack carousels collapse visually to `255.2 × 31.6px` and `IT Solutions` shifts blue on mobile).
- **Live Runtime Errors:** 2 persistent JS console errors on every load (`grecaptcha is not defined`, `jQuery e.dispatchEvent is not a function`), uninitialized Swiper carousels (Next/Prev arrows and autoplay fail), broken empty Chaty channel popup, exposed `46–70px` dark section gaps, placeholder `alt="Girl in a jacket"` on footer badges, and **two hidden legacy Elementor blocks containing Lorem Ipsum, Acens Studio NY/Toronto placeholder copy, and broken `newraga.ragaadvertisers.com` staging images**.
- **Local Status (`src/app/about-us/page.tsx`):** `PLACEHOLDER` (`10`-line stub rendering only `<h1>About Us</h1>`, relative canonical `/about-us/`, and template title `"About Us | Raga Advertisers"`).

---

## 2. Complete Section Order (Live Reference)

### Visible Sections (Top to Bottom)

| Order | Section Name | Live Height (`1440px`) | Background / Theme | Desktop Screenshot Ref | Status |
|---|---|---|---|---|---|
| `0` | **Header & Sticky Nav** | `100px` | Black navbar (`#000`) | `step_12_shot_1.png` | `READY FOR IMPLEMENTATION` (Already implemented globally in Light Theme via `Header.tsx`) |
| `1` | **Hero Banner (`About Us`)** | `550px` | `.bg-fixed` dark office `5-3-1.jpg` (`overlay-dark="7"`) | `step_12_shot_1.png` | `MISSING LOCALLY` (`5-3-1.jpg`), adapt to Light Theme |
| `2` | **A Legacy of Innovation + Founder Card** | `775.83px` | Dark `#1b1b1b` 2-col (`col-md-7` + `col-md-5`) | `step_12_shot_2.png` | `MISSING LOCALLY` (Founder portrait `1664787875287.jpeg`), adapt to Light Theme |
| `3` | **Experts in IT, Digital Marketing, and Web Solutions + Our Expertise** | `489px` | White (`#fff`), green H2, bold intro, 6 bullets | `step_12_shot_3.png` | `NEEDS CLIENT CONFIRMATION` (`"over 35 years"` claim) |
| `4` | **Dual CTA Strip** | `80px` | White (`#fff`), 2 lime-green pill buttons | `step_12_shot_3.png` | `NEEDS APPROVAL` (`/contact/` -> `/contact-us/`) |
| `5` | **Our Focus: Customer Loyalty and Retention** | `372px` | White (`#fff`), green H4, 5 bullets, closing H6 | `step_12_shot_4.png` | `VERIFIED` copy (needs light section separation instead of `55px` dark gap) |
| `6` | **Our Approach + Key to Our Success + Image Frame** | `590px` | White (`#fff`), 2-col: left text + blue CTA; right green-bordered tablet photo | `step_12_shot_4.png`, `step_12_shot_5.png` | `VERIFIED` image (`who-we-are.jpg` already local) |
| `7` | **Key to Our Success: *(Duplicate Block)*** | `238px` | White (`#fff`), repeats exact 4 bullets + closing line | `step_12_shot_5.png` | `NEEDS APPROVAL` / recommend `REMOVE` duplicate block |
| `8` | **Promo Video Banner** | `464.10px` | `.bg-fixed` portrait `Screenshot-2024-10-24-171241.png` (`overlay-dark="5"`) | `step_12_shot_6.png` | `READY FOR IMPLEMENTATION` (Already implemented cleanly in `PromoVideoSection.tsx`) |
| `9` | **What We Offer Heading** | `123.75px` | White (`#fff`), green script + black H3 (`RaGa Solution.`) | `step_12_shot_6.png`, `step_14_shot_1.png` | `NEEDS APPROVAL` (copy typo/singular vs Homepage) |
| `10` | **What We Offer 3 Service Cards** | `394.21px` | 3 `#55B202` green cards (`366.67 × 374.21px`) with hover scale `0.9` | `step_14_shot_1.png` | `NEEDS APPROVAL` (truncated copy `...daily....` / `...today's...`, `12+ years` vs `35+ years`, unapproved slugs) |
| `11` | **TECHSTACKS & Digital stacks Carousels + CTAs** | `764.75px` | White (`#fff`), 17-logo + 8-logo carousels (5 visible) + 2 CTAs | `step_26_shot_2.png` | `READY FOR IMPLEMENTATION` (Assets local; `"Looming technologies & stacks"` flagged) |
| `12` | **Frequently Asked Questions** | `618.50px` | White (`#fff`), 10-item accordion (`40` links/chips in Q1) | `step_55_shot_1_faq_open.png` | `NEEDS APPROVAL` (`FINTECH`, `HRM`, etc. out-of-scope `/services/...` links) |
| `13` | **Let's Talk? CTA Banner** | `480.60px` | `.bg-fixed` stairs `banner2-1.jpg` (`overlay-dark="5"`) + 2 pills | `step_26_shot_3.png` | `READY FOR IMPLEMENTATION` (Asset local; remap `/contact/` -> `/contact-us/`) |
| `14` | **Footer + Floating Widgets** | `705.35px` | Dark footer (`4` cols) + Chaty + Back-to-Top | `step_14_shot_5.png` | `READY FOR IMPLEMENTATION` (Already implemented cleanly in global `Footer.tsx`) |

### Hidden Legacy DOM Sections (`elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile`)

| DOM `data-id` | Title / Widget | Why Flagged | Status |
|---|---|---|---|
| `789d509a` | `bdevs-about-services-pages` | Contains **"Acens."**, **"Digital Agency Studio, New York / USA"**, **"Toronto / Canada"**, **3× Lorem Ipsum** paragraphs, `6-3.jpg` & `office.jpg` (`shthemes.net`) | `REMOVE` |
| `41c5337` | Hidden `Testimonials` | Contains **5 unverified client quotes** (`IVY Hospitals`, `Chain Singh`, `Srishti Bansal`, `Sweta Aggarwal / Construction Co.`, `Deepak Bhatia`), **broken staging images** (`newraga.ragaadvertisers.com/.../unnamed*.png`), and **2 empty `src=""` `<img>` tags** | `REMOVE` (unless verified & re-mapped) |

---

## 3. Exact Content Extracted from Live Page

### Section 1: Hero Banner (`data-id="78b6c27a"`)
- **H1:** `About Us`
- **Breadcrumb:** `Home` (`https://ragaadvertisers.com/`) | `About Us`

### Section 2: Creative Agency / Legacy + Founder (`data-id="51be5ce"`)
- **Eyebrow (`H6`):** `Creative Agency`
- **Heading (`H1` on live -> should become `H2` locally):** `A Legacy of Innovation`
- **Paragraph:** `At RaGa Solutions, we are a dynamic IT and digital marketing agency that helps businesses navigate the digital world with confidence and success. With a passion for technology and a keen understanding of digital marketing trends, we specialize in offering cutting-edge solutions that empower businesses to grow, innovate, and achieve their goals.`
- **Checklist Items (4):**
  - `Branding Strategy`
  - `Digital Experiences`
  - `Social Media`
  - `IT Solutions`
- **CTA:** `Our Services` -> `https://ragaadvertisers.com/service/` (`VERIFIED` approved route `/service/`)
- **Founder Card Overlay:**
  - **Name (`H4`):** `Gauravv Jaitely`
  - **Role (`H6`):** `Managing Director / Founder`
- *(Immediately following inside hidden widget `789d509a` — MUST BE EXCLUDED/REMOVED):*
  - `Acens.` / `Digital Agency Studio, New York / USA`
  - `Office` / `Toronto / Canada`
  - `Who we are`: `Lorem posuere tortoran in the nisan semere sceriun miss etiam ornare iros metusan the ravidane the sodan vesaire lacus.`
  - `Our philosophy`: `Lorem posuere tortoran in the nisan semere sceriun miss etiam ornare iros metusan the ravidane the sodan vesaire lacus.`
  - `How we work`: `Lorem posuere tortoran in the nisan semere sceriun miss etiam ornare iros metusan the ravidane the sodan vesaire lacus.`

### Section 3 & 4: Experts + Our Expertise + Dual CTA (`data-id="1807feb"`, `"f612204"`)
- **Heading (`H2`):** `Experts in IT, Digital Marketing, and Web Solutions`
- **Subheading (`H4`):** `RaGa Advertisers is a seasoned digital solutions provider, boasting a rich history of over 35 years. With a deep-rooted commitment to excellence, we've successfully delivered innovative solutions to a diverse clientele.` *(Flagged: `35 years` claim -> `NEEDS CLIENT CONFIRMATION`)*
- **List Heading (`H5`):** `Our Expertise`
- **Bullets (6):**
  - `Digital Marketing: Elevate your brand’s online presence through strategic digital marketing campaigns.`
  - `Web Development: Craft stunning websites that are both visually appealing and functionally superior.`
  - `Application Development: Develop cutting-edge software solutions tailored to your specific needs.`
  - `Creative Services: Unleash the power of creativity with our branding, design, and content creation services.`
  - `Public Relations: Build strong relationships with the media and manage your brand’s reputation.`
  - `IT Services: Optimise your IT infrastructure and ensure seamless operations.`
- **Dual CTAs (`f612204`):**
  - `+91-9115591312` -> `tel:+919115591312`
  - `Make an Enquiry` -> `https://ragaadvertisers.com/contact/` *(Out-of-scope slug; map to `/contact-us/`)*

### Section 5: Customer Loyalty and Retention (`data-id="ad33872"`)
- **Heading (`H4`):** `Our Focus: Customer Loyalty and Retention`
- **Intro Paragraph:** `We believe that a strong, loyal customer base is the cornerstone of any successful business. Our focus on customer satisfaction and retention drives our efforts to deliver exceptional results. We achieve this by:`
- **Bullets (5):**
  - `Understanding Your Needs: We take the time to understand your unique business goals and challenges.`
  - `Tailored Solutions: We develop customised solutions that address your specific needs.`
  - `Exceptional Service: We provide exceptional customer service and support.`
  - `Data-Driven Insights: We leverage data analytics to make informed decisions and optimise your marketing efforts.`
  - `Innovative Strategies: We stay ahead of the curve by embracing the latest technologies and trends.`
- **Closing Bold Statement (`H6`):** `Partner with RaGa Advertisers to unlock your business’s full potential.`

### Section 6 & 7: Our Approach + Key to Our Success (+ Duplicate Block) (`data-id="f3d5b95"`, `"01b6167"`)
- **Heading (`H6` -> visual section heading):** `Our Approach`
- **Paragraph:** `We believe in a collaborative approach that involves close communication and active participation with our clients. Our team of experts works diligently to understand your unique business needs and develop tailored strategies that deliver measurable results.`
- **Subheading (`H6`):** `Key to Our Success:`
- **Bullets (4):**
  - `In-depth Market Research: We conduct thorough market research to identify your target audience and tailor our strategies accordingly.`
  - `Data-Driven Insights: We utilise data analytics to track performance and optimise our campaigns.`
  - `Creative Excellence: Our team of creative professionals develops innovative and engaging content.`
  - `Client-Centric Approach: We prioritise your needs and work closely with you to achieve your goals.`
- **CTA:** `Discover More` -> `https://ragaadvertisers.com/service/` (`/service/`)
- **Duplicate Block (`data-id="01b6167"`):** Repeats the exact heading `Key to Our Success:`, the exact 4 bullets above, and `Partner with RaGa Advertisers to unlock your business’s full potential.` directly underneath the 2-column row.

### Section 8: Promo Video (`data-id="0bafbf3"`)
- **Eyebrow (`H6`):** `Our Agency Video`
- **Heading (`H1` on live):** `Promo Video`
- **Trigger Link:** `https://youtu.be/d_xJTQtVLPU?si=awajKJTPHQFYo2-y` (empty link text, FontAwesome play icon only)

### Section 9 & 10: What We Offer + 3 Service Cards (`data-id="62737ce"`, `"32b2ea8"`)
- **Eyebrow (`H3`):** `What We Offer`
- **Heading (`H3`):** `Where Strategy Meets Digital. Your Success Story Begins with RaGa Solution.` *(Differs from homepage `"Your Success Story Begins with RaGa Solution a creative digital agency ."`)*
- **Cards (3):**
  1. **`Web & Mobile Solutions`** -> Link: `https://ragaadvertisers.com/web-mobile-solutions-india/`  
     Copy: `Web Development: Crafting Digital Experiences RaGa Advertisers Web Design Agency In Panchkula: Your Partner in Digital Transformation..` *(Notice double period `..`)*
  2. **`Digital Solutions`** -> Link: `https://ragaadvertisers.com/digital-solutions-india/`  
     Copy: `Digital Marketing With the expertise of 12+ years in digital marketing, RaGa is serving prestigious brands daily....` *(Notice `12+ years` conflicts with `35 years` above, and ends in `....`)*
  3. **`IT Solutions`** -> Link: `https://ragaadvertisers.com/it-solutions-india/`  
     Copy: `Applications & Software Development: Building Your Vision, Flawlessly Craft Exceptional User Experiences with RaGa Advertisers In today’s...` *(Truncated snippet ending in `...`)*

### Section 11: TECHSTACKS & Digital stacks (`data-id="7ffdb39"`)
- **Heading (`H2`):** `TECHSTACKS`
- **Subheading (`H3`):** `Looming technologies & stacks` *(WordPress wording carried over verbatim; also flagged by user)*
- **Techstack Slides (17):** Oracle, Python, Java, Rails, .NET, MongoDB, PHP, Flutter (`alt='9'`), Swift (`alt='10'`), WordPress, PostgreSQL, Kotlin (`alt='11'`), iOS, AWS, Firebase, Android, MySQL.
- **Heading (`H2`):** `Digital stacks`
- **Digital Stack Slides (8):** ClickFunnels, Google Ads, Meta, SEMrush, Ahrefs, Google Analytics, Google Search Console, YouTube.
- **CTAs:** `+91-9115591312` (`tel:+919115591312`), `Make an Enquiry` (`https://ragaadvertisers.com/contact/`).
- *(Followed by hidden container `41c5337` Testimonials — `REMOVE` / verify).*

### Section 12: Frequently Asked Questions (`data-id="eee59da"`)
- **Heading (`H3`):** `Frequently Asked Questions`
- **10 Questions & Answers:** Matches the 10 Q&As already stored cleanly in `src/content/home.ts`, **EXCEPT on live About Us, Q1's 17 service bullet items are clickable `<a>` links pointing to legacy `/services/...` slugs** (`digital-marketing/`, `it-solutions/`, `creative-services/`, `brand-consulting/`, `applications-and-software-development/`, `public-relations/`, `photography-services/`).

### Section 13: Let's Talk? CTA (`data-id="408c3f8"`)
- **Subtitle (`H6`):** `We develop digital future`
- **Heading (`H5`):** `Let's Talk?`
- **CTAs:** `+91-9115591312` (`tel:+91-9115591312`), `Make an enquiry` -> `https://ragaadvertisers.com/contact/`

---

## 4. Images and Background Banners Inventory

| Element / Section | Original Source URL (`ragaadvertisers.com` / External) | Observed Dimensions / Aspect | Live `alt` Attribute | Local Asset / Status |
|---|---|---|---|---|
| Header Logo | `.../2025/11/Raga-new-Logo.png` *(fallback `shthemes.net/.../logo-light.png`)* | `1011 × 354` (~2.86:1) | `"Raga Advertisers"` | **Reuse** `/images/brand/raga-logo.png` (`VERIFIED`) |
| Hero Banner Bg (`78b6c27a`) | `https://ragaadvertisers.com/wp-content/uploads/2024/03/5-3-1.jpg` | Full-bleed (`550px` tall desktop) | CSS `data-background` | `MISSING LOCALLY` (requires download + re-encoding + light-theme veil) |
| Founder Portrait (`51be5ce`) | `https://ragaadvertisers.com/wp-content/uploads/2024/10/1664787875287.jpeg` | `800 × 800` (1:1; rendered `471.8 × 471.8px`; schema caption `"Gaurav Jaitley (MD Raga Advertisers)"`) | `""` *(empty on live!)* | `MISSING LOCALLY` (must add descriptive `alt` text on migration) |
| Legacy Hidden Demo Images (`789d509a`) | `https://shthemes.net/demosd/acens/wp-content/uploads/2024/03/6-3.jpg` & `office.jpg` | `0 × 0` (hidden) | `""` | `REMOVE` (external Acens template placeholders) |
| Our Approach Image (`f3d5b95`) | `https://ragaadvertisers.com/wp-content/uploads/2024/10/im-so-glad-i-found-you-shot-of-two-coworkers-talking-while-using-a-digital-tablet-1-1.jpg` | `1600 × 1067` (3:2) | `"Digital Marketing agency in panchkula - SEO, SMO and PPC Service"` | **Reuse** `/images/sections/who-we-are.jpg` (`VERIFIED`) |
| Promo Video Banner Bg (`0bafbf3`) | `https://ragaadvertisers.com/wp-content/uploads/2024/10/Screenshot-2024-10-24-171241.png` | `1600 × 812` | CSS `data-background` | **Reuse** `/images/hero/promo-bg.png` (`VERIFIED`) |
| TechStacks Logos (`17`) | `.../2024/10/1-1.png`–`17-1.png` | `500 × 500` (1:1) | Note broken numeric alts on Flutter (`'9'`), Swift (`'10'`), Kotlin (`'11'`) | **Reuse** `/images/techstacks/tech-1..17.png` (`VERIFIED`, clean alts already fixed in `home.ts`) |
| Digital Stacks Logos (`8`) | `.../2024/11/1-1.png`–`8-1.png` | `512 × 512` (1:1) | Descriptive lowercase alts | **Reuse** `/images/digital-stacks/*.png` (`VERIFIED`) |
| Hidden Testimonials Imgs (`41c5337`) | `https://newraga.ragaadvertisers.com/wp-content/uploads/2024/10/unnamed*.png` + `2` empty `src=""` | `0 × 0` (broken/hidden) | `""` | `REMOVE` (broken staging URLs + empty `<img>`) |
| Let's Talk Banner Bg (`408c3f8`) | `https://ragaadvertisers.com/wp-content/uploads/2024/03/banner2-1.jpg` | `1600 × 900` | CSS `data-background` | **Reuse** `/images/hero/lets-talk-bg.jpg` (`VERIFIED`) |
| Footer Logo & Badges (`5`) | `.../2025/11/Raga-new-Logo.png`, `.../2024/12/1-1.png`–`4-1.png` | `500 × 500` badges | `"Girl in a jacket"` *(live placeholder bug!)* | **Reuse** local `Footer.tsx` (`VERIFIED`, fixed alts) |

---

## 5. Interactive Features Analysis

1. **Header Pricing Dropdown:** Opens on click (`aria-expanded`), not hover on live. Locally handled by [HeaderNav.tsx](file:///c:/Projects/raga%20advertisers/src/components/layout/HeaderNav.tsx) (`READY FOR IMPLEMENTATION` — already works cleanly).
2. **Promo Video Trigger (`0bafbf3`):** On live `/about-us/`, unlike the Homepage Magnific modal, `<a class="vid">` lacks modal JS binding and `target="_blank"`. Locally, [PromoVideoSection.tsx](file:///c:/Projects/raga%20advertisers/src/features/home/PromoVideoSection.tsx) provides a clean accessible YouTube dialog modal + fallback link (`VERIFIED` reusable pattern!).
3. **What We Offer Hover Transform (`eael_hover_effect`):** Live applies `scale(0.9)` 600ms/1000ms ease on hover; on mobile `IT Solutions` appears in dark royal blue. Locally use standard subtle light-theme border/elevation transitions.
4. **TECHSTACKS & Digital stacks Carousels (`7ffdb39`):** Completely broken/uninitialized on live Desktop (Next/Prev arrows and 3s autoplay fail) and collapse visually to `255.2 × 31.6px` with invisible slides on Mobile. Locally, our `Carousel` (`TechStacksSection.tsx`, `DigitalStacksSection.tsx`) works cleanly across Desktop (`5`), Tablet (`3`), and Mobile (`2`).
5. **FAQ Accordion (`eee59da`):** Live element settings claim `all_collapsed` + `one` open at a time, yet rendered DOM starts with Q1 open and allows multiple items open simultaneously via native `<details>`. Local [Accordion.tsx](file:///c:/Projects/raga%20advertisers/src/components/ui/Accordion.tsx) strictly enforces collapsed default & single-open accordion (`VERIFIED` reusable component).
6. **Floating Chaty & Back-to-Top:** Live Chaty channels fail to render on `/about-us/` (`#csaas-channels-0` empty), and Back-to-Top collides with Tablet copyright. Both are already fixed in local [FloatingContact.tsx](file:///c:/Projects/raga%20advertisers/src/components/layout/FloatingContact.tsx) + [Footer.tsx](file:///c:/Projects/raga%20advertisers/src/components/layout/Footer.tsx).

---

## 6. SEO Metadata Comparison

| Field | Current Live Page (`ragaadvertisers.com/about-us/`) | Current Local Stub (`src/app/about-us/page.tsx`) | Recommended Phase 3 Target (`NEEDS APPROVAL`) |
|---|---|---|---|
| **Title** | `Digital Marketing & Advertising Agency in Panchkula` | `About Us` *(renders `About Us \| Raga Advertisers` via root layout template)* | Confirm whether to keep `"About Us \| Raga Advertisers"` or restore live Yoast title `"Digital Marketing & Advertising Agency in Panchkula"` (`useAbsoluteTitle: true`). |
| **Meta Description** | `RaGa Advertisers - Best Digital marketing and Ad agency in Chandigarh and Panchkula, also one of the best Brand Consulting company in Panchkula. Visit us` | **Missing** (`undefined`) | Adopt live Yoast description (or SEO-approved update) via `buildMetadata()` (`NEEDS APPROVAL`). |
| **Canonical** | `https://ragaadvertisers.com/about-us/` | `/about-us/` (resolves cleanly via `metadataBase`) | Keep `/about-us/` (`VERIFIED`). |
| **Robots** | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` | Inherited from `layout.tsx` (`MISSING` via stub unless calling `buildMetadata()`) | Use `buildMetadata()` default robots config (`READY FOR IMPLEMENTATION`). |
| **Open Graph** | `locale: en_US`, `type: article`, `title`, `description`, `url`, `site_name: Raga Advertisers`, `article:modified_time`, `og:image: .../1664787875287.jpeg` | **Missing** | Generate via `buildMetadata()` (`openGraphType: "website"` or `"article"`, plus local founder image if approved). |
| **Twitter Card** | `summary_large_image` (+ Est. reading time `21 minutes` skewed by hidden DOM text) | **Missing** | Generate cleanly via `buildMetadata()`. |

---

## 7. Heading Hierarchy Audit

### Current Live DOM Headings (`45` heading tags — **Broken Hierarchy**)
- **4× `<h1>` tags:** `'About Us'`, `'A Legacy of Innovation'`, `'Promo Video'`, `'Testimonials'` *(hidden)*.
- **Skipped heading levels:** `<h1>` jumps directly to `<h6>` (`Creative Agency`), `<h4>` (`Gauravv Jaitely`), `<h5>` (`+91 9115591312`), etc.; Footer column titles are `<h5>`; an empty `<h4>''</h4>` sits in Footer.
- **2× `<h2>`:** `'Experts in IT, Digital Marketing, and Web Solutions'`, `'TECHSTACKS'`, `'Digital stacks'` *(actually 3 `H2`s in HTML)*.
- **Long paragraph in `<h4>`:** `"RaGa Advertisers is a seasoned digital solutions provider..."` wrapped as `<h4>` instead of `<p>`.

### Local Recommended Target Hierarchy (`1` `<h1>` Strict)
- `<h1>`: `About Us` (Hero Banner)
- `<h2>`: Major section titles (`A Legacy of Innovation`, `Experts in IT, Digital Marketing, and Web Solutions`, `Our Focus: Customer Loyalty and Retention`, `Our Approach`, `Promo Video`, `Where Strategy Meets Digital...` / `What We Offer`, `TECHSTACKS`, `Digital stacks`, `Frequently Asked Questions`, `Let's Talk?`)
- `<h3>`: Card/group titles (`Our Expertise`, `Key to Our Success`, `Gauravv Jaitely`, `Web & Mobile Solutions`, `Digital Solutions`, `IT Solutions`, `Looming technologies & stacks`, 10 FAQ questions)
- Convert `"Creative Agency"`, `"Managing Director / Founder"`, `"Our Agency Video"`, `"What We Offer"`, `"We develop digital future"` eyebrows and `"RaGa Advertisers is a seasoned..."` body copy to semantic `<p>` tags.

---

## 8. Schema (`JSON-LD`) Inspection

Live `/about-us/` embeds **two** `<script type="application/ld+json">` blocks:

1. **Yoast `@graph` Schema (5 entities):**
   - `WebPage` + `AboutPage`: `@id`/`url`: `https://ragaadvertisers.com/about-us/`, `name`: `"Digital Marketing & Advertising Agency in Panchkula"`, `datePublished`: `2024-03-04T04:04:30+00:00`, `dateModified`: `2025-11-17T12:30:04+00:00`, `primaryImageOfPage` -> `1664787875287.jpeg`.
   - `ImageObject` (`#primaryimage`): `800×800`, caption `"Gaurav Jaitley (MD Raga Advertisers)"`.
   - `BreadcrumbList` (`#breadcrumb`): `1: Home (/)`, `2: About Us`.
   - `WebSite` (`#website`): SearchAction `/?s={search_term_string}`.
   - `Organization` (`#organization`): Logo points to outdated `2024/10/RAGA-LqsOGO.png` (`1600×455`).
2. **`LocalBusiness` Schema (Second Script):**
   - `name`: `"RaGa Advertiser's Pvt Ltd"`
   - **`image` Defect:** `"https://drive.google.com/drive/folders/1K5JrPwEZHKRIIvap6QX-LkSlEMgv0JJn?usp=drive_link"` (points to a Google Drive folder instead of an image file!)
   - **`@id` Defect:** Empty string `""`
   - **`telephone` Conflict:** `"098789 79111"` (conflicts with primary header phone `+91-9115591312`)
   - `priceRange`: `"Rs 8499 - 85000"` (`NEEDS CLIENT CONFIRMATION`)
   - `address`: `"RaGa Advertiser's Pvt Ltd, SCO 81, near State Bank Of India, Railla, Sector 12, Panchkula, Haryana 134112"`
   - `geo`: `30.65745, 76.88124` (`NEEDS CLIENT CONFIRMATION`)
   - `openingHoursSpecification`: Mon–Sat `10:00–18:30` (`NEEDS CLIENT CONFIRMATION`)
   - `sameAs`: Facebook (`RaGaSolution`), Instagram, LinkedIn.

*(Note: Local site currently has `0` JSON-LD scripts injected on `/` or `/about-us/`, though `src/components/ui/JsonLd.tsx` is built and ready if schema is approved later.)*

---

## 9. Internal Link Inventory (`https://ragaadvertisers.com/about-us/`)

Header (`7` approved routes) and Footer (`Services` + `Quick Links`, already mapped cleanly to approved routes in `site.ts`) are omitted below where already normalized globally. Below are **every in-content & FAQ body link on the live About Us page**:

| Link Label | Live Destination | In 16 Approved Routes? | Classification / Mapping Recommendation |
|---|---|---|---|
| Hero Breadcrumb `Home` | `/` | Yes | `VERIFIED` |
| `Our Services` (Legacy CTA) | `/service/` | Yes | `VERIFIED` |
| `Discover More` (Approach CTA) | `/service/` | Yes | `VERIFIED` |
| `Who we are` / `Our philosophy` / `How we work` *(hidden widget)* | `""` (empty href) | No | `REMOVE` |
| `+91-9115591312` (`Experts`, `Stacks`, `Let's Talk`) | `tel:+919115591312` | Protocol (`tel:`) | `VERIFIED` |
| `Make an Enquiry` (`Experts`, `Stacks`, `Let's Talk`) | `/contact/` | **No** | `NEEDS APPROVAL` -> Remap to `/contact-us/` |
| Promo Video icon link | `https://youtu.be/d_xJTQtVLPU?...` | External YouTube | `VERIFIED` |
| Card 1: `Web & Mobile Solutions` | `/web-mobile-solutions-india/` | **No** | `NEEDS APPROVAL` -> Map to `/webdevelopment-services-in-panchkula/` (as done on Homepage) or confirm Mobile scope |
| Card 2: `Digital Solutions` | `/digital-solutions-india/` | **No** | `NEEDS APPROVAL` -> Map to `/digital-marketing-company-in-panchkula/` |
| Card 3: `IT Solutions` | `/it-solutions-india/` | **No** | `NEEDS APPROVAL` -> Map to `/service/` |
| FAQ Q1 Chip: `Search Engine Optimization (SEO)` | `/services/digital-marketing/` | **No** | `NEEDS APPROVAL` -> Map to `/seo-services-panchkula/` (already mapped in `home.ts`) |
| FAQ Q1 Chip: `Pay-Per-Click (PPC) Advertising` | `/services/digital-marketing/` | **No** | `NEEDS APPROVAL` -> Map to `/lead-generation-services-in-panchkula/` (as in `home.ts`) |
| FAQ Q1 Chip: `Social Media Marketing` | `/services/digital-marketing/` | **No** | `NEEDS APPROVAL` -> Map to `/digital-marketing-company-in-panchkula/` (as in `home.ts`) |
| FAQ Q1 Chip: `Web Design and Development` | `/services/applications-and-software-development/` | **No** | `NEEDS APPROVAL` -> Map to `/webdevelopment-services-in-panchkula/` (as in `home.ts`) |
| FAQ Q1 Chip: `Brand Consulting` | `/services/brand-consulting/` | **No** | `NEEDS APPROVAL` -> Map to `/brand-consulting-company-panchkula/` (as in `home.ts`) |
| FAQ Q1 Chip: `Video Production` | `/services/photography-services/` | **No** | `NEEDS APPROVAL` -> Map to `/photography-service-in-panchkula/` (as in `home.ts`) |
| FAQ Q1 Chip: `IT Services` | `/services/it-solutions/` | **No** | `NEEDS APPROVAL` -> Map to `/service/` (as in `home.ts`) |
| **Unmapped FAQ Q1 Chips (No Direct Approved Route):** `ERP`, `CRM`, `Content Marketing`, `Email Marketing`, **`FINTECH`**, **`HRM`**, `Public Relations`, `Creative Services`, `UI/UX`, `Mobile Applications` | `/services/it-solutions/`, `/services/creative-services/`, **`/services/brand-consulting/`** (`FINTECH`/`HRM`), `/services/public-relations/`, `/services/applications-and-software-development/` | **No** | `NEEDS APPROVAL` — Render as **non-linked informational chips** (consistent with Homepage `home.ts` / `Accordion.tsx`) unless linked broadly to `/service/`. Note `FINTECH` and `HRM` oddly link to `/services/brand-consulting/` on live! |
| Live Footer out-of-scope links (`seo-services-india`, `mobile-app-development-india`, `/pricing/`, `/local-services/`, `/privacy-policy/`, `/terms-conditions/`, badge `#`) | Various unapproved slugs | **No** | Already excluded/remapped in local `src/content/site.ts` (`VERIFIED`). |

---

## 10. Business Claims Requiring Confirmation (`NEEDS CLIENT CONFIRMATION`)

1. **Experience Tenure Conflict:**
   - `/about-us/` Section 3 (`Experts`): **`"over 35 years"`** (`"boasting a rich history of over 35 years"`) -> `NEEDS CLIENT CONFIRMATION`
   - `/about-us/` Section 10 (`Digital Solutions` card) & Homepage Stats: **`"12+ years"`** -> `NEEDS CLIENT CONFIRMATION`
   - *Action:* Do NOT pick one automatically; confirm with the client whether 35+ refers to parent leadership history vs 12+ agency experience or which wording is approved.
2. **Founder Name & Role Spelling:**
   - Card caption: `Gauravv Jaitely` (`Managing Director / Founder`) vs Schema caption: `Gaurav Jaitley (MD Raga Advertisers)` vs Blog author: `Gaurav Jaitely` (`3` different spellings!) -> `NEEDS CLIENT CONFIRMATION`.
3. **Brand Name Consistency:**
   - Page copy uses `RaGa Solutions`, `Raga Solutions`, `RaGa Solution`, `RaGa Advertisers`, and `RaGa Advertiser's Pvt Ltd`.
4. **Schema Business Details (`LocalBusiness` JSON-LD):**
   - `priceRange`: `"Rs 8499 - 85000"` (`NEEDS CLIENT CONFIRMATION`)
   - `telephone`: `"098789 79111"` vs `+91-9115591312` (`NEEDS CLIENT CONFIRMATION`)
   - `openingHoursSpecification`: `Monday–Saturday 10:00–18:30` (`NEEDS CLIENT CONFIRMATION`)
   - `address` extra detail (`"near State Bank Of India, Railla"`) & `geo` coordinates `30.65745, 76.88124` (`NEEDS CLIENT CONFIRMATION`).
5. **Hidden Testimonials (`41c5337`):**
   - 5 quotes (`IVY Hospitals`, `Chain Singh`, `Srishti Bansal`, `Sweta Aggarwal / Construction Co.`, `Deepak Bhatia`) — hidden across all viewports on live -> `NEEDS CLIENT CONFIRMATION` (recommend exclusion/`REMOVE`).

---

## 11. Content Requiring Removal or Verification

- **Hidden Acens Template Block (`789d509a`) — `REMOVE`:** Contains `Acens.`, `Digital Agency Studio, New York / USA`, `Toronto / Canada`, `Who we are` / `Our philosophy` / `How we work` with **Lorem Ipsum** text (`"Lorem posuere tortoran..."`), empty links, and external broken `shthemes.net` URLs (`6-3.jpg`, `office.jpg`).
- **Hidden Broken Testimonials Block (`41c5337`) — `REMOVE`:** Hidden across desktop/tablet/mobile, contains broken `newraga.ragaadvertisers.com` `unnamed*.png` URLs and empty `src=""` `<img>` elements.
- **Duplicate `"Key to Our Success:"` Section (`01b6167`) — `NEEDS APPROVAL` to `REMOVE`:** Identical copy appears back-to-back below `Our Approach` (looks like an accidental Elementor duplicate during page assembly).
- **Truncated Service Card Copy (`32b2ea8`) — `NEEDS CLIENT CONFIRMATION`:** Card 1 ends in `..`, Card 2 ends in `daily....`, Card 3 ends cleanly truncated at `"In today's..."`. Confirm whether to display Homepage's complete non-truncated card descriptions or obtain full approved copy for About Us.
- **Heading Wording Check — `NEEDS APPROVAL`:** `"Where Strategy Meets Digital. Your Success Story Begins with RaGa Solution."` and `"Looming technologies & stacks"`.
- **Footer `alt="Girl in a jacket"` — `REMOVE` (already fixed locally in `Footer.tsx`).**

---

## 12. Local Implementation Gaps & Reusable Baseline

### Current State of `src/app/about-us/page.tsx`
```tsx
export const metadata: Metadata = {
  title: "About Us",
  alternates: { canonical: "/about-us/" },
};
// Body renders only <main><h1>About Us</h1></main>
```
- **Gaps:** Missing Page Hero banner + breadcrumb; missing Legacy/Founder section; missing Expertise (`6`), Customer Focus (`5`), Approach/Key to Success; missing `What We Offer`, `TechStacks`, `DigitalStacks`, `FAQ`, `Let's Talk`; missing `description`, `openGraph`, `twitter`, and approved `JsonLd`.

### Existing Local Components & Assets Ready to Reuse (`VERIFIED`)
- **Components:** `ButtonLink`, `SectionHeading`, `Carousel`, `Accordion`, `JsonLd`, plus refactoring opportunities to share `PromoVideoSection`, `CoreServicesSection`, `TechStacksSection`, `DigitalStacksSection`, `FaqSection`, and `LetsTalkSection` cleanly without duplicating JSX/data!
- **Helpers/Data:** `buildMetadata()` ([src/lib/seo.ts](file:///c:/Projects/raga%20advertisers/src/lib/seo.ts)), `homeContent` (`whoWeAre`, `techStacks`, `digitalStacks`, `coreServices`, `faq`, `letsTalk` in [src/content/home.ts](file:///c:/Projects/raga%20advertisers/src/content/home.ts)), `siteConfig` ([src/content/site.ts](file:///c:/Projects/raga%20advertisers/src/content/site.ts)).
- **Local Images Already Available:** `who-we-are.jpg`, `promo-bg.png`, `lets-talk-bg.jpg`, all `17` `tech-*.png`, all `8` `digital-stacks/*.png`, `raga-logo.png`, `footer-badge-1..4.png`.

---

## 13. Recommended Light-Theme Structure (`READY FOR IMPLEMENTATION` Pending Approvals)

Preserve the approved **Modern Light Theme** (`#FFFFFF` / `#F5F7F4`, `#55B202`, `#171717`, `#666666`, `#E8EAE6`) and responsive layout discipline:

1. **Inner Page Hero Banner (`bg-white` + subtle light wash over verified `5-3-1.jpg`):** Single semantic `<h1>About Us</h1>` + `Home / About Us` breadcrumb + green scroll cue.
2. **A Legacy of Innovation + Founder Card (`#F5F7F4` alternate or `#FFFFFF`):** Left column copy + 4 green-check pillars + `/service/` CTA; right column crisp framed Founder portrait (`1664787875287.jpeg` `1:1`) with high-contrast caption overlay (`Gauravv Jaitely` / confirmed spelling). *(Exclude hidden Acens/Lorem block `789d509a`.)*
3. **Experts + Our Expertise + Dual CTA Strip (`#FFFFFF` / `#F5F7F4`):** Green `<h2>`, confirmed tenure statement, `6`-card or crisp 2-col checkmark expertise grid, centered `+91-9115591312` + `Make an Enquiry` (`/contact-us/`) pill buttons.
4. **Customer Loyalty & Retention (`#F5F7F4`):** Clean light-bordered cards or icon list for the 5 principles + closing callout (no dark gap bands).
5. **Our Approach + Key to Our Success (`#FFFFFF`):** 2-column split matching `WhoWeAreSection` geometry — left Approach + 4 Key points + `/service/` CTA; right `#55B202`-framed `who-we-are.jpg`. *(Omit duplicate `01b6167` block once approved.)*
6. **Shared Reusable Bands (Matching Homepage Light Theme):**
   - `PromoVideoSection` (already local)
   - `CoreServicesSection` (`What We Offer` 3 green cards — using verified un-truncated card descriptions once confirmed!)
   - `TechStacksSection` & `DigitalStacksSection` (already local, working across all viewports)
   - `FaqSection` (`10` items via `Accordion.tsx` with non-link informational chips for `FINTECH`/`HRM`/`ERP`/etc.)
   - `LetsTalkSection` (`+91-9115591312` + `/contact-us/`).

---

## 14. Everything Required Before Implementation Checklist

| # | Requirement / Decision | Classification |
|---|---|---|
| 1 | Confirm experience claim (`"over 35 years"` on `/about-us/` vs `"12+ years"` on `Digital Solutions` card & Homepage). | `NEEDS CLIENT CONFIRMATION` |
| 2 | Confirm Founder name spelling (`Gauravv Jaitely` vs `Gaurav Jaitley` vs `Gaurav Jaitely`). | `NEEDS CLIENT CONFIRMATION` |
| 3 | Download, validate magic bytes, pixel re-encode, and Defender-scan the 2 missing local assets: `1664787875287.jpeg` (Founder portrait) and `5-3-1.jpg` (Hero banner). | `MISSING LOCALLY` |
| 4 | Approve removing the 2 hidden legacy blocks (`789d509a` Acens/NY/Toronto/Lorem Ipsum and `41c5337` staging `newraga` testimonials) and removing the duplicate `"Key to Our Success:"` block (`01b6167`). | `NEEDS APPROVAL` (`REMOVE` recommended) |
| 5 | Approve replacing the 3 truncated/ellipsed `"What We Offer"` card descriptions on live About Us (`...daily....`, `...today's...`) with the full Homepage card descriptions (or provide full approved copy), plus wording review for `"RaGa Solution."` / `"Looming technologies & stacks"`. | `NEEDS APPROVAL` |
| 6 | Approve mapping `/contact/` -> `/contact-us/`, `What We Offer` card slugs -> approved Panchkula/`/service/` routes, and keeping `FINTECH`, `HRM`, `ERP`, `CRM`, etc. as non-link FAQ chips. | `NEEDS APPROVAL` |
| 7 | Approve SEO `<title>`, `<meta name="description">`, OpenGraph, and whether to add cleaned `AboutPage` + `BreadcrumbList` + `LocalBusiness` JSON-LD (fixing Drive `image` URL, `telephone`, and missing `@id` + confirming `priceRange`, `geo`, hours). | `NEEDS APPROVAL` / `NEEDS CLIENT CONFIRMATION` |
