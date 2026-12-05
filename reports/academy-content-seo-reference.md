# RaGa Academy Page — Pre-Implementation Content, Visual & Technical SEO Reference

**Route:** `/academy/` (`src/app/academy/page.tsx`)  
**Live Reference:** `https://ragaadvertisers.com/academy/`  
**Local Project Reference:** `.next/server/app/academy.html` (`src/app/academy/page.tsx`)  
**Audit Date:** 2026-12-05  
**Scope:** Inspection-only pre-implementation reference. Zero application source files or public assets were modified.

**Status Classification Legend:**
- `VERIFIED` — Confirmed directly in live browser inspection, screenshot review, or local repository files
- `SEO APPROVED` — Approved metadata/architecture supplied by SEO team for exact preservation
- `NEEDS CLIENT CONFIRMATION` — Ambiguous, conflicting, duplicated, or unverified business facts requiring RaGa team confirmation
- `MISSING LOCALLY` — Asset, section, or content absent in `c:\Projects\raga advertisers`
- `NEEDS APPROVAL` — Proposed enhancements/rewrites/new sections requiring stakeholder & SEO sign-off prior to coding
- `OUT OF SCOPE` — Unapproved routes, form/backend builds, tracking changes, or frozen baseline pages
- `READY FOR IMPLEMENTATION` — Pre-requisites verified once approvals/assets are finalized

---

## 1. Executive Summary

- **Current Local State (`VERIFIED` / `MISSING LOCALLY`):** `src/app/academy/page.tsx` is a 14-line placeholder rendering only `<h1>Academy</h1>`, inheriting root layout title suffix (`Academy | Raga Advertisers`) and root agency fallback description, with `0` JSON-LD blocks, `0` Open Graph tags, and no body sections or Academy banner assets.
- **Live Page State (`VERIFIED`):** `https://ragaadvertisers.com/academy/` returns HTTP `200`, `0` failed network requests, and clean horizontal width on Desktop (`1440×900`) and Mobile (`390×844`), but suffers from significant structural, copy, asset, accessibility, and schema defects:
  1. **Critical Content Duplication Defect (`VERIFIED` / `NEEDS CLIENT CONFIRMATION`):** Under *"Our Digital Marketing Courses"*, all 4 course cards reuse verbatim or near-verbatim body copy copied from the first 4 cards of *"Why Choose Raga Academy?"* (zero syllabus, duration, fee, format, or tool details).
  2. **Hidden Contact Form (`VERIFIED`):** Contact Form 7 ID `533` exists in `.elementor-1537` section index `5`, hidden (`display: none` / invisible) across Desktop, Tablet, and Mobile.
  3. **Major SEO Gaps vs Approved SEO Plan (`NEEDS APPROVAL`):** Live page uses `<h1>Academy</h1>` followed directly by `<h3>` headings (skipping `<h2>`), lacks recommended *"About RaGa Academy"*, *"Who Can Join Our Digital Marketing Courses?"*, *"Practical Training and Live Projects"*, *"Career Opportunities After Digital Marketing Training"*, and *"Frequently Asked Questions"* sections, and uses thin placeholder-like text (~180 visible body words outside shared chrome).
  4. **Third-Party Demo Hotlinks & Bad Alt Text (`VERIFIED` / `MISSING LOCALLY`):** Hero (`2-3.jpg`) and Closing CTA (`banner2.jpg`) backgrounds hotlink `https://shthemes.net/demosd/acens/...`. Live footer logo and badges have `alt="Girl in a jacket"`; `Academy-Page-Banner.jpg` (`1600×523`) has `alt="best digital marketing agency in chandigarh"` (local Modern Light Theme footer badges already fixed those footer alts).
  5. **Schema Defects (`VERIFIED`):** Live Yoast JSON-LD declares `WebPage`/`ImageObject`/`BreadcrumbList`/`WebSite`/`Organization`, plus a second broken `LocalBusiness` block containing `"@id": ""`, Google Drive folder URL as `"image"`, `"098789 79111"` phone, and mismatched `"RaGa Advertiser's Pvt Ltd"` naming — with zero `Course` or `EducationalOrganization` schema.

---

## 2. Live Page Section Order

Observed in `https://ragaadvertisers.com/academy/` DOM (`.elementor-1537`):

1. **Shared Header (`nav.navbar` — `VERIFIED`):** Black sticky bar (`Home`, `About Us`, `Services`, `Academy` [active], `Pricing` dropdown, `Blogs`, `Contact Us`, Desktop CTA `Call Us Today +91 9115591312`).
2. **Hero Banner (`data-id="179287e"`, visible — `VERIFIED`):** Full-width dark-overlay banner (`1424.8×630` on Desktop), background hotlinked to `shthemes.net/.../2-3.jpg`, centered `<h1>Academy</h1>`, breadcrumb `Home | Academy`, green vertical bottom hairline.
3. **Academy Promotional Graphic Banner (`data-id="f6344e9"`, visible — `VERIFIED`):** Centered single image (`Academy-Page-Banner-1024x335.jpg` with `1600w` `srcset` to `Academy-Page-Banner.jpg`), containing embedded graphic text (*"Launch Your Digital Marketing Journey Here / Are you ready!! / To unlock a world of opportunity in the dynamic field of Digital Marketing?"*). No HTML text.
4. **"Why Choose Raga Academy?" (`data-id="19ef1bd"`, visible — `VERIFIED`):** Centered `<h3>` heading + 5 equal-height solid green rounded cards in 1 row on Desktop (wrapping on Tablet/Mobile).
5. **"Our Digital Marketing Courses" (`data-id="b4a0982"`, visible — `VERIFIED`):** Centered `<h3>` heading + 4 equal-height solid green rounded cards in 1 row on Desktop (wrapping on Tablet/Mobile). Zero CTA buttons on cards.
6. **"Invest in Your Future with Raga Academy:" (`data-id="903f89d"`, visible — `VERIFIED`):** Centered `<h3>` heading + 2 wide solid green cards side by side on Desktop (`Get hands-on real projects`, `Career Support Services`).
7. **Hidden Contact Form Block (`.elementor-1537 > *` index 5, hidden — `VERIFIED`):** `vis: false`, `box: null` across Desktop, Tablet, and Mobile. Contains Contact Form 7 form ID `533` and empty `<h4>`/`<h5>`/`<h6>` placeholders.
8. **"Let's Talk?" CTA Section (`data-id="dcf12c7"`, `section#contact`, visible — `VERIFIED`):** Background hotlinked to `shthemes.net/.../banner2.jpg`, green script eyebrow `We develop digital future` (Desktop/Tablet only; hidden on Mobile), `<h5>Let's Talk?</h5>`, green pill CTA `+91-9115591312`, white pill CTA `Make an enquiry` -> `/contact-us/`.
9. **Shared Footer & Chaty Widget (`footer.footer`, `#chaty-widget-0` — `VERIFIED`):** Dark footer with 4 columns (`Brand blurb + socials`, `Services`, `Contact Info` + 4 `#` badge links, `Quick Links`), copyright bar, back-to-top arrow, and bottom-left Chaty button (`+91-9878979111` WhatsApp & Call).

---

## 3. Exact Visible Content

*(Verbatim visible text extracted from `https://ragaadvertisers.com/academy/` main content; no paraphrasing or rewriting.)*

### Section 1 — Hero Banner
- `Academy`
- `Home`
- `Academy`

### Section 2 — Academy Promo Image (`Academy-Page-Banner.jpg`)
- *(No HTML text; text baked inside raster graphic)*:
  `Launch Your Digital Marketing Journey Here`
  `Are you ready!!`
  `To unlock a world of opportunity in the dynamic field of Digital Marketing?`

### Section 3 — Why Choose Raga Academy?
- **Section Heading (`<h3>`):** `Why Choose Raga Academy?`
- **Card 1 (`<h3>`):** `Expert-Led Instruction`  
  **Body:** `Learn from experienced professionals who are passionate about digital marketing and committed to your success.`
- **Card 2 (`<h3>`):** `Industry Relevant Curriculum`  
  **Body:** `Our courses cover the latest digital marketing trends and strategies, ensuring you stay ahead of the curve.`
- **Card 3 (`<h3>`):** `Hands On Learning`  
  **Body:** `We believe in practical application. Our courses involve interactive exercises, projects, to solidify your learning.`
- **Card 4 (`<h3>`):** `Flexible Learning Options`  
  **Body:** `Choose from courses that fit your schedule and learning style as per your preferred methodology.`
- **Card 5 (`<h3>`):** `Career Support`  
  **Body:** `We provide career guidance and resources to help you land your dream job or launch a successful freelance career.`

### Section 4 — Our Digital Marketing Courses
- **Section Heading (`<h3>`):** `Our Digital Marketing Courses`
- **Card 1 (`<h3>`):** `Digital Marketing Fundamentals`  
  **Body:** `Learn from experienced professionals who are passionate about digital marketing and committed to your success.`
- **Card 2 (`<h3>`):** `Search Engine Optimization (SEO)`  
  **Body:** `Our courses cover the latest digital marketing trends and strategies, ensuring you stay ahead of the curve.`
- **Card 3 (`<h3>`):** `Social Media Marketing`  
  **Body:** `We believe in practical application. Our courses involve interactive exercises, projects, and real-world case studies to solidify your learning.`
- **Card 4 (`<h3>`):** `Content Marketing Specialisation`  
  **Body:** `Choose from courses that fit your schedule and learning style as per your preferred methodology.`

### Section 5 — Invest in Your Future with Raga Academy:
- **Section Heading (`<h3>`):** `Invest in Your Future with Raga Academy:`
- **Card 1 (`<h3>`):** `Get hands-on real projects`  
  **Body:** `Our projects are hand-selected for perfection making them accessible to aspiring digital marketing professionals.`
- **Card 2 (`<h3>`):** `Career Support Services`  
  **Body:** `Get personalized career guidance, resume writing assistance, and interview preparation tips to help you land your dream job.`

### Section 6 — Hidden Form Block
- *(Not visible on any viewport.)*

### Section 7 — Let's Talk?
- **Script Eyebrow (`<h6>`):** `We develop digital future` *(Desktop & Tablet only; hidden on Mobile)*
- **Heading (`<h5>`):** `Let's Talk?`
- **Button 1:** `+91-9115591312`
- **Button 2:** `Make an enquiry`

---

## 4. Desktop, Tablet and Mobile Observations

| Aspect | Desktop (`1440×900`) | Tablet (`768×1024`) | Mobile (`390×844`) | Status |
| :--- | :--- | :--- | :--- | :--- |
| **HTTP & Overflow** | `200`, `1424.8px` width (`0` overflowing nodes) | `200`, `752.8px` container width, **~15px bottom horizontal scrollbar visible** | `200`, `375.2px` width (`0` overflow) | `VERIFIED` |
| **Header & Phone CTA** | Full 7-link nav + `Pricing` dropdown + `Call Us Today +91 9115591312` visible | Hamburger drawer + `Pricing` dropdown; header phone hidden | Hamburger drawer + `Pricing` dropdown; header phone hidden | `VERIFIED` |
| **Hero (`Academy`)** | `1424.8×630` full-width banner | Scaled proportionally | Compact vertical height (`Academy` + `Home \| Academy`) | `VERIFIED` |
| **Academy Banner Image** | `1120×366.04px` (`1536x502` fetched from `srcset`) | `712.8×232.95px` | `335.2×109.55px` | `VERIFIED` |
| **Card Grids (Why / Courses / Future)** | Single-row (`5`, `4`, `2` columns) | Multi-row wrapping | Single-column / wrapped green cards stack cleanly | `VERIFIED` |
| **Hidden Form Section** | Hidden (`vis: false`) | Hidden (`vis: false`) | Hidden (`vis: false`) | `VERIFIED` |
| **Let's Talk? Section** | `We develop digital future` + `Let's Talk?` + 2 CTAs visible | `We develop digital future` + `Let's Talk?` + 2 CTAs visible | `We develop digital future` **hidden**; `Let's Talk?` + 2 CTAs visible | `VERIFIED` |
| **Footer & Floating Overlap (Live Bug)** | No copyright overlap; LiteSpeed lazy circles until scroll | **Back-to-Top button overlaps `"Advertisers"` in copyright text**; 4 badges **squish into `27.05×27.05px` ovals**; email touches column 4 | **Chaty purple widget overlaps first Quick Link (`About Us`)** near bottom; unloaded grey badge circles until scroll finishes | `VERIFIED` |

> **Local Light Theme Advantage (`VERIFIED`):** The local shared `Header`, `Footer`, and `FloatingContact` components in `c:\Projects\raga advertisers` already eliminate the tablet copyright overlap, mobile drawer transparency/overlap issues, LiteSpeed grey circles, oval-squished badges, and `Girl in a jacket` alt tags.

---

## 5. Screenshot Inventory

Captured during this audit (Chromium, unedited live site & local check):

| Viewport / Target | Coverage | Artifact Path | Status |
| :--- | :--- | :--- | :--- |
| Desktop (`1440×900`) | Hero + top of `Academy-Page-Banner` + Chaty icon | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_2_shot_1.png` | `VERIFIED` |
| Desktop (`1440×900`) | `Why Choose Raga Academy?` 5-card grid + top of Courses | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_23_shot_1.png` | `VERIFIED` |
| Desktop (`1440×900`) | `Our Digital Marketing Courses` + `Invest in Your Future` + `Let's Talk?` | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_23_shot_2.png` | `VERIFIED` |
| Desktop (`1440×900`) | `Let's Talk?` bottom + Desktop Footer & Copyright | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_23_shot_3.png` | `VERIFIED` |
| Desktop (`1440×900`) | Standalone full-res `Academy-Page-Banner.jpg` (`1600×523`) | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_33_shot_2.png` | `VERIFIED` |
| Tablet (`768×1024`) | `Invest in Your Future` + `Let's Talk?` + Tablet Footer top | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_37_shot_1.png` | `VERIFIED` |
| Tablet (`768×1024`) | Tablet Footer showing squished badges & copyright overlap | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_37.png` | `VERIFIED` |
| Mobile (`390×844`) | Mobile Hero + `Academy-Page-Banner` + `Why Choose` start | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_46_shot_1.png` | `VERIFIED` |
| Mobile (`390×844`) | Mobile hamburger drawer open state over Hero | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_46_shot_2.png` | `VERIFIED` |
| Mobile (`390×844`) | Mobile Footer + Chaty icon overlap over Quick Links | `C:\Users\amans\.gemini\antigravity\brain\9c7f6818-abf8-4ca1-a5fa-c2fe1b6dbad9\browser_sandbox\screenshots\step_46_shot_3.png` | `VERIFIED` |

*(Additional intermediate/interaction screenshots saved by the browser auditor in the same `browser_sandbox/screenshots/` folder: `step_29_shot_1.png`, `step_29_shot_2.png`, `step_33_shot_1.png`, `step_37_shot_2..4.png`, `step_42_shot_1.png`, `step_42.png`, `step_46.png`.)*

---

## 6. Approved SEO Metadata

Comparison of **Live WordPress**, **Current Local Build (`.next/server/app/academy.html`)**, and **Approved SEO Specification**:

| Metadata Field | Live WordPress (`VERIFIED`) | Current Local Next.js (`VERIFIED`) | Approved Target (`SEO APPROVED`) |
| :--- | :--- | :--- | :--- |
| **`title`** | `Visit the best digital marketing academy in Panchkula` | `Academy \| Raga Advertisers` *(uses root `title.template`)* | `Digital Marketing Academy in Panchkula \| RaGa Academy` *(MUST set `useAbsoluteTitle: true` in `buildMetadata`!)* |
| **`description`** | `RaGa is the best digital marketing academy in Panchkula, offering comprehensive training in SEO, social media, and analytics to empower future marketers` | `Raga Advertisers: Best website design & digital marketing company in India...` *(inherited from `layout.tsx`)* | `Join RaGa Academy, a digital marketing academy in Panchkula offering practical training in SEO, social media marketing, content marketing and analytics.` |
| **`canonical`** | `https://ragaadvertisers.com/academy/` | `https://ragaadvertisers.com/academy/` *(via `metadataBase` + `/academy/`)* | `https://ragaadvertisers.com/academy/` |
| **`robots`** | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` | `index, follow` (meta tag) | `index, follow` |
| **`og:type`** | `article` | *(none)* | `website` (recommended; confirm if `website` preferred via `buildMetadata`) |
| **`og:title`** | Live title | *(none)* | `Digital Marketing Academy in Panchkula \| RaGa Academy` |
| **`og:description`** | Live description | *(none)* | `Join RaGa Academy, a digital marketing academy in Panchkula offering practical training in SEO, social media marketing, content marketing and analytics.` |
| **`og:url`** | `https://ragaadvertisers.com/academy/` | *(none)* | `https://ragaadvertisers.com/academy/` |
| **`og:image`** | `https://ragaadvertisers.com/wp-content/uploads/2024/10/Academy-Page-Banner.jpg` (`1600×523`) | *(none)* | `https://ragaadvertisers.com/wp-content/uploads/2024/10/Academy-Page-Banner.jpg` *(during migration: store verified local `/images/academy/...` or preserve exact OG image URL per SEO instruction)* |
| **`twitter:card`** | `summary_large_image` | *(none)* | `summary_large_image` |

> **Global Metadata & Duplication Check (`VERIFIED`):**
> `src/app/layout.tsx` sets `metadataBase`, `title: { default, template: "%s | Raga Advertisers" }`, fallback `description`, and `robots`. It sets **no** global `alternates.canonical`, `openGraph`, or `twitter` tags. Using `buildMetadata({ ..., useAbsoluteTitle: true })` (matching `src/app/about-us/page.tsx`) cleanly overrides `title` (without double `| Raga Advertisers` suffix), `description`, `alternates.canonical`, `openGraph`, and `twitter` without emitting duplicate tags. Extending `openGraph.images` explicitly in `academy/page.tsx` avoids modifying shared `src/lib/seo.ts`.

---

## 7. Heading Hierarchy Comparison

| SEO Recommended Structure | Live DOM Equivalent (`VERIFIED`) | Gap / Finding | Status |
| :--- | :--- | :--- | :--- |
| `H1`: `Digital Marketing Academy in Panchkula` | `<h1>`: `Academy` | Live uses generic `"Academy"`; SEO wants primary keyword `H1` *(or visual eyebrow `Academy` + `<h1>Digital Marketing Academy in Panchkula</h1>`)* | `NEEDS APPROVAL` |
| `H2`: `About RaGa Academy` | *(Absent)* | No intro / overview section on live page | `MISSING LOCALLY` / `NEEDS APPROVAL` |
| `H2`: `Why Choose RaGa Academy?` | `<h3>`: `Why Choose Raga Academy?` | Live skips `<h2>` (jumps `h1 -> h3`) | `VERIFIED` / `NEEDS APPROVAL` |
| └─ `H3` (x5): `Expert-Led Instruction`, `Industry-Relevant Curriculum`, `Hands-On Practical Learning`, `Flexible Learning Options`, `Career Support` | `<h3>` (x5): same titles, slightly different hyphenation (`Industry Relevant Curriculum`, `Hands On Learning`) | Parent and child both use `<h3>` on live; fixing parent to `<h2>` makes child `<h3>` semantic | `VERIFIED` / `NEEDS APPROVAL` |
| `H2`: `Digital Marketing Courses Offered` | `<h3>`: `Our Digital Marketing Courses` | Skips `<h2>` on live; slightly different title | `NEEDS APPROVAL` |
| └─ `H3` (x4): `Digital Marketing Fundamentals`, `Search Engine Optimization (SEO)`, `Social Media Marketing`, `Content Marketing Specialisation` | `<h3>` (x4): exact 4 titles exist | Live card descriptions are **copied verbatim from Why Choose cards 1–4** — unique verified course copy needed | `NEEDS CLIENT CONFIRMATION` |
| `H2`: `Who Can Join Our Digital Marketing Courses?` | *(Absent)* | No eligibility/audience section on live page (SEO proposed: students, fresh graduates, working professionals, business owners, aspiring freelancers) | `NEEDS CLIENT CONFIRMATION` |
| `H2`: `Practical Training and Live Projects` | Partial overlap: *"Invest in Your Future with Raga Academy:"* -> Card 1 `Get hands-on real projects` | Live only has 1 short sentence; needs verified training format & project confirmation | `NEEDS CLIENT CONFIRMATION` |
| `H2`: `Career Opportunities After Digital Marketing Training` | Partial overlap: *"Invest in Your Future with Raga Academy:"* -> Card 2 `Career Support Services` | Live lacks role paths (SEO recommends framing SEO/Digital/Social Media/Content/PPC Executive as educational career paths only, not job guarantees) | `NEEDS CLIENT CONFIRMATION` |
| `H2`: `Frequently Asked Questions` | *(Absent)* | Zero FAQs on live page | `NEEDS CLIENT CONFIRMATION` |
| `H2`: `Enrol at RaGa Academy` | `<h5>`: `Let's Talk?` (`<h6>We develop digital future</h6>`) | Live uses generic agency `Let's Talk?` banner (`2` CTAs) instead of Academy-specific enrolment copy | `NEEDS APPROVAL` |

---

## 8. Keyword Placement Opportunities

Target keywords can be incorporated cleanly without stuffing if the approved sections and verified copy are confirmed:

- **Primary:** `Digital Marketing Academy in Panchkula` -> Hero `<h1>` (or primary Hero subtitle/H1), `About RaGa Academy` opening paragraph, `meta title` & `meta description`.
- **Course & Training Variants:**
  - `Digital Marketing Courses in Panchkula`, `Digital Marketing Training in Panchkula`, `Digital Marketing Classes in Panchkula`, `Digital Marketing Institute in Panchkula` -> `About RaGa Academy`, `Why Choose RaGa Academy?` intro, `Digital Marketing Courses Offered` intro/cards, and `Who Can Join Our Digital Marketing Courses?`.
  - `SEO Training in Panchkula`, `SEO Course in Panchkula` -> `Search Engine Optimization (SEO)` course card (`H3`) and FAQ answer on SEO syllabus.
  - `Social Media Marketing Course in Panchkula` -> `Social Media Marketing` course card (`H3`).
  - `Digital Marketing Course in Chandigarh`, `Digital Marketing Institute in Chandigarh` -> Regional eligibility / Panchkula–Chandigarh Tricity mention inside `About RaGa Academy` or `Who Can Join` (only if confirmed by RaGa Academy that Chandigarh Tricity learners attend in-person or online).

> **Constraint (`OUT OF SCOPE` / `NEEDS APPROVAL`):** Live copy currently contains **zero** location keywords (`Panchkula` or `Chandigarh`) in the visible Academy body text (`"Panchkula"` appears only in meta tags and footer). Inserting location keywords into visible headings/body requires verified confirmation of classroom/online delivery scope.

---

## 9. JSON-LD Findings

### Live WordPress JSON-LD (`VERIFIED`)
Live emits **2 blocks**:
1. **Yoast `@graph`:**
   - `WebPage`: `@id` = `https://ragaadvertisers.com/academy/`, `isPartOf` `#website`, `primaryImageOfPage` `#primaryimage`, `breadcrumb` `#breadcrumb`. Note: Yoast omits `#organization` link via `about`, and uses live banner `1024×335` thumbnail + `1600×523` primary image (`caption: "best digital marketing agency in chandigarh"`).
   - `ImageObject` (`#primaryimage`): points to `Academy-Page-Banner.jpg` (`1600×523`).
   - `BreadcrumbList` (`#breadcrumb`): `1: Home`, `2: Academy` *(item omitted on current leaf, recommended to include full `item` URL matching `/about-us/` pattern)*.
   - `WebSite` (`#website`) & `Organization` (`#organization`, logo `RAGA-LqsOGO.png`).
2. **Broken `LocalBusiness` block (MUST NOT MIGRATE):**
   - Contains invalid `"@id": ""`, invalid `"image": "https://drive.google.com/drive/folders/..."`, `"telephone": "098789 79111"`, `"name": "RaGa Advertiser's Pvt Ltd"`, duplicate opening hours/geo. Excluded in `/about-us/` and must be excluded on `/academy/`.

### Next.js Schema Assessment (`VERIFIED` / `NEEDS APPROVAL`)
- **No Global JSON-LD Duplication (`VERIFIED`):** `src/app/layout.tsx` renders **zero** `<JsonLd>` scripts; `Organization` and `WebSite` are emitted per route inside that route's `@graph` (e.g., `src/app/about-us/page.tsx` via `aboutUsSchema`).
- **Safe Baseline Nodes (`READY FOR IMPLEMENTATION` after metadata/banner confirmation):**
  - `WebPage` (`https://ragaadvertisers.com/academy/#webpage`)
  - `ImageObject` (`https://ragaadvertisers.com/academy/#primaryimage` with clean alt/caption)
  - `BreadcrumbList` (`Home` -> `Academy`)
  - `WebSite` (`#website`) & `Organization` (`#organization`, unified `Raga Advertisers` naming matching `/about-us/`, no broken `@id`, no Google Drive URLs, confirmed phone number)
- **Conditional Nodes (DO NOT ADD YET):**
  - `EducationalOrganization`: `NEEDS CLIENT CONFIRMATION` (only add once Academy entity details, distinct address/program relationship to Raga Advertisers Pvt Ltd, and confirmed Academy phone are approved).
  - `Course` / `CourseInstance`: `NEEDS CLIENT CONFIRMATION` (live course descriptions are duplicates; Google `Course` rich results require verified non-template descriptions, provider details, and ideally verified duration/mode/courseWorkload).
  - `FAQPage`: `OUT OF SCOPE` / `NEEDS APPROVAL` (live has 0 FAQs; also under Google's FAQ rich-result policy, commercial/agency sites generally do not qualify for FAQ rich snippets — even if visible FAQ UI is added upon approval, verify whether `FAQPage` JSON-LD should be omitted).

---

## 10. Internal-Link Inventory and Route Mapping

### Main Content Links on Live `/academy/` (`VERIFIED`)
| Anchor Text | Live `href` | Issue on Live | Approved Target / Status |
| :--- | :--- | :--- | :--- |
| `Home` (Breadcrumb) | `https://ragaadvertisers.com/` | Clean | `/` (`READY FOR IMPLEMENTATION`) |
| `+91-9115591312` (`Let's Talk?`) | `tel: +91-9115591312` | **Bug:** leading whitespace after `tel:` | `NEEDS CLIENT CONFIRMATION` (`tel:+91-9115591312` vs `tel:+91-9878979111`) |
| `Make an enquiry` (`Let's Talk?`) | `https://ragaadvertisers.com/contact-us/` | Clean | `/contact-us/` (`READY FOR IMPLEMENTATION`) |

*(Course cards, "Why Choose" cards, and `Academy-Page-Banner.jpg` have zero links on the live page.)*

### Approved 16-Route Baseline Mapping & Cross-Linking Guidance (`VERIFIED`)
Approved service/core routes in `APPROVED_PHASE_1_ROUTES` (`src/lib/constants.ts`):
- `/service/`, `/seo-services-panchkula/`, `/digital-marketing-company-in-panchkula/`, `/webdevelopment-services-in-panchkula/`, `/lead-generation-services-in-panchkula/`, `/brand-consulting-company-panchkula/`, `/photography-service-in-panchkula/`, `/contact-us/`

**Semantic Mapping Rules for Future Academy Content:**
- General agency / training-meets-practice overview (`About RaGa Academy`, `Why Choose`) -> `/service/` or `/contact-us/` (`READY FOR IMPLEMENTATION`)
- SEO course context (e.g., linking learners interested in live client SEO work / agency capabilities) -> `/seo-services-panchkula/` (`READY FOR IMPLEMENTATION`)
- Broad digital marketing training/services context -> `/digital-marketing-company-in-panchkula/` (`READY FOR IMPLEMENTATION`)
- Web technical literacy / development agency link -> `/webdevelopment-services-in-panchkula/` (`READY FOR IMPLEMENTATION`)
- Enrolment / Admissions CTA -> `/contact-us/` (`READY FOR IMPLEMENTATION`)
- **Social Media Marketing & Content Marketing Courses (`OUT OF SCOPE` as standalone targets):** There are **no** dedicated `/social-media-marketing.../` or `/content-marketing.../` routes in `APPROVED_PHASE_1_ROUTES`. Do **not** invent routes. If cross-linking to agency work is desired, link only to `/digital-marketing-company-in-panchkula/` or route course enquiry CTAs to `/contact-us/`.
- **Live Footer Out-of-Scope Links Found (`OUT OF SCOPE`, already resolved in local `siteConfig`):** Live footer links to 10 unapproved routes (`/seo-services-india/`, `/lead-generation-india/`, `/web-mobile-solutions-india/`, `/mobile-app-development-india/`, `/brand-consulting-india/`, `/photography-services-india/`, `/pricing/`, `/local-services/`, `/privacy-policy/`, `/terms-conditions/`) plus 4 broken `#` badge anchors. Local `Footer.tsx` (`src/content/site.ts`) already eliminates all of these.

---

## 11. Image and Media Asset Inventory

| Asset / Usage | Live Source URL | Filename | Dimensions | Alt Text (Live vs Target) | Local Status | Asset Ownership |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Academy Promo Banner (`f6344e9`)** | `https://ragaadvertisers.com/wp-content/uploads/2024/10/Academy-Page-Banner.jpg` (1600w srcset; default `...-1024x335.jpg`, desktop loaded `...-1536x502.jpg`) | `Academy-Page-Banner.jpg` | `1600×523` natural (1024x335 default HTML size `900×294`) | Live: `"best digital marketing agency in chandigarh"`<br>SEO Approved: `"Digital marketing training at RaGa Academy in Panchkula."` | `MISSING LOCALLY` | Official Brand Asset (`VERIFIED` on `ragaadvertisers.com`, HTTP `200`, `1600×523`) |
| **Academy Hero Background (`179287e`)** | `https://shthemes.net/demosd/acens/wp-content/uploads/2024/03/2-3.jpg` | `2-3.jpg` | CSS background (`cover`, `1424.8×630` box) | N/A (CSS decorative bg) | `MISSING LOCALLY` (Third-party hotlink!) | Third-party WordPress demo asset (`shthemes.net`) — **DO NOT HOTLINK** (`NEEDS CLIENT CONFIRMATION`) |
| **Closing CTA Background (`Let's Talk?`)** | `https://shthemes.net/demosd/acens/wp-content/uploads/2024/03/banner2.jpg` | `banner2.jpg` | `1600×900` (existing `lets-talk-bg.jpg`) | Decorative (`aria-hidden="true"` in `LetsTalkSection.tsx`) | Already exists locally as `/images/hero/lets-talk-bg.jpg` (`VERIFIED`) | Re-encoded local asset in `LetsTalkSection` (`NEEDS CLIENT CONFIRMATION` on whether custom Academy CTA bg needed) |
| **Shared Header Logo** | `.../2025/11/Raga-new-Logo.png` (Desktop/Mobile) / brief flash of `shthemes.net/.../logo-light.png` on Tablet initial render | `raga-logo.png` | `1011×354` (local) | `"Raga Advertisers"` | Local verified (`/images/brand/raga-logo.png`) | Official Brand Asset (`VERIFIED`) |
| **Shared Footer Logo & 4 Badges** | `2025/11/Raga-new-Logo.png`, `2024/12/1-1.png`..`4-1.png` | `footer-badge-1..4.png` | Varies | Live bug: `"Girl in a jacket"` on all 5 images | Local verified (`/images/badges/footer-badge-1..4.png`) | Official Brand Assets (`VERIFIED`) |

*(No videos, SVGs, carousels, or course card thumbnails exist on live `/academy/`.)*

---

## 12. Missing Local Assets

1. **Academy Promo Banner (`MISSING LOCALLY`):** `https://ragaadvertisers.com/wp-content/uploads/2024/10/Academy-Page-Banner.jpg` (`1600×523`) — must be downloaded, signature-validated, pixel re-encoded cleanly into `public/images/academy/` (or `public/images/sections/academy-banner.jpg`) during the approved implementation phase (not downloaded in this audit).
2. **Hero Background Image (`MISSING LOCALLY` & `NEEDS CLIENT CONFIRMATION`):** Live uses `https://shthemes.net/demosd/acens/wp-content/uploads/2024/03/2-3.jpg` (third-party demo hotlink). Options requiring confirmation:
   - Reuse verified local light-washed office background (`/images/hero/about-hero-bg.jpg` `1600×900` or `/images/hero/hero-bg.jpg` `1600×900`) — note that for Light Theme hero consistency, soft light-washed office photography works cleanly without relying on `shthemes.net`, OR acquire a verified client-approved Academy hero image.

---

## 13. Content Gaps and Placeholder Findings

1. **Duplicated Course Card Copy (`VERIFIED` Defect / `NEEDS CLIENT CONFIRMATION`):**
   - *Digital Marketing Fundamentals* body = exact duplicate of *Expert-Led Instruction*
   - *Search Engine Optimization (SEO)* body = exact duplicate of *Industry Relevant Curriculum*
   - *Social Media Marketing* body = near-exact duplicate of *Hands On Learning* (adds `"and real-world case studies"`)
   - *Content Marketing Specialisation* body = exact duplicate of *Flexible Learning Options*
   - **Action Needed:** Client/SEO must provide authentic 1–2 sentence descriptions for all 4 courses before publication.
2. **Missing SEO-Recommended Sections (`MISSING LOCALLY` / `NEEDS APPROVAL`):**
   - `About RaGa Academy` (`H2`): Completely missing on live page.
   - `Who Can Join Our Digital Marketing Courses?` (`H2`): Completely missing on live page (proposed 5 learner personas not yet verified).
   - `Practical Training and Live Projects` (`H2`) & `Career Opportunities After Digital Marketing Training` (`H2`): Currently represented only by 2 brief 1-sentence green cards under *"Invest in Your Future with Raga Academy:"*. Proposed 5 career executive roles need review and strictly educational framing (no placement guarantees).
   - `Frequently Asked Questions` (`H2`): Completely missing on live page.
3. **Grammar / Editorial Issues in Live Copy (`VERIFIED`):**
   - Card 3 (*Hands On Learning*): `"interactive exercises, projects, to solidify your learning."` (missing conjunction `"and real-world case studies"` or stray comma).
   - Card 1 (*Get hands-on real projects*): `"perfection making them"` (missing comma).
   - Hidden placeholder headings (`<h4>`/`<h5>`/`<h6>` empty tags) + hidden Contact Form 7 ID `533`.
4. **Banner Graphic Image Text Accessibility (`VERIFIED`):** *"Launch Your Digital Marketing Journey Here"* and *"Are you ready!!"* exist solely inside `Academy-Page-Banner.jpg`, invisible to assistive technologies and crawlers except via `alt` text.

---

## 14. Business Information Requiring Confirmation

All 12 SEO-flagged items + content ambiguities are **`NEEDS CLIENT CONFIRMATION`** (do not invent values):

| # | Item | Current Observed State | What Needs Confirmation |
| :--- | :--- | :--- | :--- |
| 1 | **Course duration** | Not stated anywhere on live `/academy/` | Exact duration (weeks/months) per course or overall Academy program |
| 2 | **Course fees** | Not stated on `/academy/` (`LocalBusiness` schema elsewhere says `"Rs 8499 - 85000"`, which mixes agency packages) | Fee range or explicit *"Fee details shared upon enquiry"* wording |
| 3 | **Training format** | Live says *"as per your preferred methodology"* (ambiguous) | Classroom (Panchkula), live online, hybrid, weekday/weekend batch timings |
| 4 | **Certification availability** | Not mentioned anywhere on live `/academy/` | Whether certificates of completion or tool certifications are issued |
| 5 | **Placement assistance** | Live says `"career guidance and resources to help you land your dream job"` (no placement promise) | Confirm exact scope (guidance/interview prep vs placement assistance; ensure no false job guarantee) |
| 6 | **Practical projects & live campaigns** | Live says `"hand-selected for perfection"` / `"interactive exercises, projects"` | Confirm whether students work on live client campaigns, sandbox projects, or case studies |
| 7 | **Career support details** | Live says *"resume writing assistance, and interview preparation tips"* | Confirm if portfolio building / mentorship / freelancer guidance are included |
| 8 | **Official Academy phone number** | **`+91-9115591312`** in Header, `Let's Talk?`, Footer; **`+91-9878979111`** in Chaty floating widget (`WhatsApp` & `Call`) and `LocalBusiness` schema | Which number is official for Academy admissions (`+91-9115591312`, `+91-9878979111`, or dedicated Academy line)? |
| 9 | **Contact form visibility** | Contact Form 7 `#533` exists in DOM **hidden** across Desktop, Tablet, and Mobile | Should `/academy/` remain enquiry-CTA-only (routing to `/contact-us/` + `tel:`) or feature a visible enrolment form later? |
| 10 | **`/thankyou/` page destination** | Zero `/thankyou/` references on live `/academy/`; `/thankyou/` is NOT in approved 16 routes | Confirm whether enrolment enquiries go solely to `/contact-us/` (or inline feedback) without adding `/thankyou/` |
| 11 | **Final enquiry destination** | Live *"Make an enquiry"* links to `/contact-us/`; course cards have no CTA buttons | Confirm CTA destination (`/contact-us/` or `tel:` + `/contact-us/`) and card/banner CTA behavior |
| 12 | **Hero & Closing CTA background images** | Live Hero (`shthemes.net/.../2-3.jpg`) and CTA (`banner2.jpg`) are demo theme assets (`banner2.jpg` already re-encoded locally as `lets-talk-bg.jpg`) | Approve reusing local `/images/hero/about-hero-bg.jpg` or `/images/hero/hero-bg.jpg` (Light Theme) vs providing custom Academy hero/CTA photo |
| 13 | **Target Learner Audiences & Career Paths** | Proposed by SEO (`students`, `fresh graduates`, `working professionals`, `business owners`, `aspiring freelancers`; roles: `SEO/Digital/Social Media/Content/PPC Executive`) — absent on live | Confirm target eligibility & confirm authentic descriptions for the 4 duplicate course cards |

---

## 15. Contact Form and CTA Findings

- **Form Presence & Breakpoint Visibility (`VERIFIED`):**
  - Exactly `1` `<form>` exists in live `.elementor-1537` index `5` (CF7 ID `533`, confirmed by live `wp-json/contact-form-7/v1/contact-forms/533/...` endpoints).
  - It is **hidden across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`)** (`vis: false`, `box: null`). Raw form field HTML inside the hidden node was redacted by browser sandbox inspection, so its dormant field structure is unverified beyond its CF7 ID `533`.
- **CTA Presence Across Sections (`VERIFIED`):**
  - Hero: **No** enquiry or phone CTA (heading + breadcrumb only).
  - Promotional Banner (`Academy-Page-Banner.jpg`): Static image, non-clickable.
  - Course Cards (`Our Digital Marketing Courses`): **No** enquiry buttons on cards.
  - Bottom `Let's Talk?`: Two CTAs — `+91-9115591312` (`href="tel: +91-9115591312"` with stray space) and `Make an enquiry` -> `/contact-us/`.
- **Phone & Email Mapping Check (`VERIFIED`):**
  - `+91-9115591312` (`CONTACT_CONFIG.primaryPhone`): Header (`Call Us Today`), `Let's Talk?` CTA, Footer Contact Info.
  - `+91-9878979111` (`CONTACT_CONFIG.floatingWidgetPhone` & `whatsappNumber`): Floating Chaty WhatsApp & Call buttons; also in live `LocalBusiness` JSON-LD `"098789 79111"`.
  - Email: `info@ragaadvertisers.com` in Footer only.
  - `/thankyou/`: **Not referenced** anywhere on `/academy/`.

---

## 16. Technical SEO Findings

| Technical SEO Area | Current Next.js Status (`VERIFIED`) | Recommendation / Finding |
| :--- | :--- | :--- |
| **`sitemap.ts`** | Includes `/academy/` (`https://ragaadvertisers.com/academy/`, `monthly`, priority `0.8`) | `VERIFIED` — no edits needed |
| **`robots.ts`** | Allows `/` (`sitemap: https://ragaadvertisers.com/sitemap.xml`) | `VERIFIED` — crawlable |
| **Trailing Slash Consistency (`next.config.ts`)** | `trailingSlash: true` globally; `canonicalPath: "/academy/"` -> `https://ragaadvertisers.com/academy/` | `VERIFIED` — consistent across sitemap, canonical, nav (`siteConfig`), and route |
| **Rendered HTML / SSR (`academy.html`)** | Prerendered statically via Next.js App Router (`<title>`, `<meta>`, `<h1>Academy</h1>` in HTML output) | Keep all Academy sections/FAQs/headings SSR-rendered (no `"use client"` wrappers around copy!) |
| **Metadata Generation (`layout.tsx` + `seo.ts`)** | `layout.tsx` sets `title.template` & agency fallback description | Pass `useAbsoluteTitle: true` to `buildMetadata()` in `src/app/academy/page.tsx` and append `openGraph.images` cleanly so `| Raga Advertisers` isn't duplicated and zero duplicate meta tags occur |
| **LCP & Above-the-Fold Image Strategy** | Currently none in local `academy/page.tsx` | On Desktop (`1440×900`), **Hero background (`1600×900`, decorative `priority`) or top `Academy-Page-Banner.jpg` (`1600×523`)** sits above/near the fold (`~630px–1030px`). Mark the primary visual banner `Academy-Page-Banner.jpg` with explicit `width={1600} height={523}`, clean `sizes="(max-width: 1152px) 100vw, 1120px"`, and `priority` (or eager loading if visible near hero) rather than `loading="lazy"` |
| **Below-the-Fold Image Lazy Loading** | `next/image` defaults to lazy loading when `priority` is omitted | Keep any below-the-fold images lazy-loaded automatically via `next/image` |
| **GA4 / Conversion / Enquiry Tracking** | **None present** in either live WordPress or local Next.js (`layout.tsx` / `academy/page.tsx`) | `OUT OF SCOPE` for route implementation; report to marketing/analytics owner if GA4 event tracking on `tel:` or `/contact-us/` clicks is desired globally later |

---

## 17. Existing Reusable Components

Verified components inside `c:\Projects\raga advertisers`:

- **Layout Chrome (`src/components/layout/`, automatically wraps `/academy/` via `layout.tsx`):** `Header.tsx` (`HeaderNav.tsx` with active pill highlighting `/academy/`, Pricing dropdown, `+91-9115591312`), `Footer.tsx`, `FloatingContact.tsx` (`+91-9878979111` Quick Connect & WhatsApp + Back-to-Top).
- **UI Primitives (`src/components/ui/`):**
  - `SectionHeading.tsx` (`eyebrow` in script accent, `title` `<h2>`, optional green divider)
  - `ButtonLink.tsx` (`primary` green, `secondary` white, `outline`, `dark`, handles Next `<Link>` vs `tel:`/`mailto:`/`isExternal` automatically)
  - `Accordion.tsx` (accessible `aria-expanded` / `aria-controls` / auto-collapse FAQ UI; expects `{ question, answer, serviceChips? }` items — reuse directly if FAQ section is approved!)
  - `JsonLd.tsx` (XSS-safe `<script type="application/ld+json">` renderer)
  - `Carousel.tsx` (responsive `desktopPerPage` / `tabletPerPage` / `mobilePerPage`, unused on `/academy/` unless interactive cards/testimonials added)
- **Shared Section Modules (`src/features/home/` & Pattern Reference `src/features/about-us/`):**
  - `LetsTalkSection.tsx` (`src/features/home/LetsTalkSection.tsx`) — directly reusable for the bottom CTA if keeping standard agency CTA, or build Academy-specific `Enrol at RaGa Academy` CTA variant sharing the same `#F5F7F4` light-washed `lets-talk-bg.jpg` design tokens once phone number & copy are approved!
  - `AboutHeroSection.tsx` (`src/features/about-us/AboutHeroSection.tsx`) — architectural reference for Modern Light Theme subpage hero banner (`#FFFFFF` light wash `opacity-30`, crisp dark `<h1>`, green breadcrumb `Home / Academy`, bottom green hairline). Note: keep Academy content/types separate in `src/content/academy.ts` and `src/features/academy/`.

---

## 18. Recommended Implementation Sequence

1. **Confirmation & Copy Sign-Off (`NEEDS CLIENT CONFIRMATION` / `NEEDS APPROVAL`):**
   - Confirm the 13 items in Section 14 (especially the 4 unique course descriptions, official Academy phone `+91-9115591312` vs `+91-9878979111`, course enquiry CTA routing to `/contact-us/`, `H1` / expanded section copy, Hero background image selection, and whether an FAQ section should be added).
   - Confirm SEO title/description/OG settings (`SEO APPROVED`) and JSON-LD scope (baseline `WebPage` + `ImageObject` + `BreadcrumbList` + `WebSite` + `Organization`; add `EducationalOrganization` / `Course` only for confirmed fields).
2. **Asset Acquisition & Security Processing (`MISSING LOCALLY`):**
   - Download `https://ragaadvertisers.com/wp-content/uploads/2024/10/Academy-Page-Banner.jpg` (`1600×523`), verify HTTP `200` and magic bytes, pixel re-encode cleanly to `public/images/academy/academy-banner.jpg` (avoiding demo `shthemes.net` hotlinks), scan cleanly, and wire SEO-approved `alt="Digital marketing training at RaGa Academy in Panchkula."`.
   - Select verified local Hero background (`/images/hero/about-hero-bg.jpg` or client-supplied clean Academy image).
3. **Content & Schema Data Module (`src/content/academy.ts` — `READY FOR IMPLEMENTATION` post-approval):**
   - Define `academySeo` (with `useAbsoluteTitle: true` and verified OG image), `academySchema` (`@graph`), and structured section copy + clean internal links within `APPROVED_PHASE_1_ROUTES`.
4. **Modern Light Theme UI Build (`src/features/academy/*` & `src/app/academy/page.tsx`):**
   - Implement semantic `H1` -> `H2` -> `H3` structure cleanly on alternating `#FFFFFF` and `#F5F7F4` sections:
     - `AcademyHeroSection` -> Promo Banner Image -> `About RaGa Academy` (if approved) -> `Why Choose RaGa Academy?` (`H2` + 5 `H3` cards) -> `Digital Marketing Courses Offered` (`H2` + 4 `H3` cards with authentic copy & clear `/contact-us/` CTAs) -> `Who Can Join` / `Practical Training` / `Career Opportunities` (if approved) -> `FAQ` via `Accordion` (if approved) -> `Enrol at RaGa Academy` / `LetsTalkSection`.
   - Ensure `0` `tel: +...` spacing bugs and `0` horizontal overflow at `1440×900`, `768×1024`, and `390×844`.
5. **Verification & Regression QA (`READY FOR IMPLEMENTATION`):**
   - Run `npm run typecheck`, `npm run lint`, and `npm run build` cleanly.
   - Verify rendered `.next/server/app/academy.html` (`title`, `description`, `canonical`, `og:*`, `twitter:card`, `<h1>`, valid JSON-LD) and test desktop/tablet/mobile in Chromium while verifying `/` and `/about-us/` remain untouched.
