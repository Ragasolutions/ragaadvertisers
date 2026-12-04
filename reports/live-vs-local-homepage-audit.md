# Raga Advertisers: Live Website vs Localhost Homepage Visual & Functional Audit

**Audit Date:** 2026-12-01  
**Live Reference:** `https://ragaadvertisers.com/` (`HTTP 200 OK`)  
**Local Implementation:** `http://localhost:3000/` (`HTTP 200 OK`, Next.js 16.4.6 App Router + Tailwind CSS v4)  
**Viewports Inspected:** Desktop (`1440 × 900`), Tablet (`768 × 1024`), Mobile (`390 × 844`)

---

## 1. Executive Comparison Summary

| Metric / Aspect | Live Website (`ragaadvertisers.com`) | Local Next.js (`localhost:3000`) | Classification |
|---|---|---|---|
| **Desktop Dimensions** | `1424.8 × 9709.86px` (0 overflow) | `1424.8 × 8660.65px` (0 overflow) | `MATCH` |
| **Tablet Dimensions** | `752.8 × 10912.73px` (0 overflow) | `752.8 × 10354.76px` (0 overflow) | `INTENTIONAL IMPROVEMENT` (clean `2+1` / `3×2` grids, crisp badges, no footer overlap) |
| **Mobile Dimensions** | `375.2 × 15245.83px` (0 overflow) | `375.2 × 12196.64px` (0 overflow) | `INTENTIONAL IMPROVEMENT` (logo carousels visible, Global Offices visible) |
| **Console Errors** | `2` persistent JS errors (`grecaptcha`, `jQuery`) | `0` console errors | `INTENTIONAL IMPROVEMENT` |
| **Network Requests** | `23` initial (`0` failed) | `36` initial (`0` failed) | `MATCH` |
| **SEO / `<h1>` Structure** | `5` `<h1>` tags in DOM (`4` empty/hidden), duplicate blog graphic | Strict `1` semantic `<h1>`, preserved title/meta/canonical, 6 unique blog thumbnails | `INTENTIONAL IMPROVEMENT` |
| **Theme & Palette** | Dark hero/promo/header/navy clients container | Approved Modern Light Theme (`#FFFFFF`, `#F5F7F4`, `#55B202`, `#171717`, `#666666`, `#E8EAE6`) + `#171717` Footer | `MATCH` |

### Summary of Key Actionable Gaps Found
1. **Background Banners Over-Washed (P1):** Hero (`hero-bg.jpg`), Promo Video (`promo-bg.png`), and Let's Talk (`lets-talk-bg.jpg`) use very low image opacity (`opacity-15` / `opacity-20`) combined with heavy white overlays (`bg-white/75`–`bg-white/85`), making the restored imagery barely discernible—especially on Promo Video (`promo-bg.png` reads as nearly solid gray).
2. **Mobile Drawer Background Scroll Lock Defect (P0/P1):** `HeaderNav.tsx` sets `overflow: hidden` only on `document.body`, leaving `document.documentElement` (`<html>`) scrollable via mouse wheel while the mobile drawer is open.
3. **Promo Video Playback Mode (P1):** Live opens an inline lightbox video player modal (YouTube iframe inside Magnific Popup), whereas Local only opens YouTube in a new tab (`target="_blank"`).
4. **Credentials & Stack Card Proportions (P1/P2):** Live renders compact squircle badge/stack cards (`~207×137px` Credentials with thin dark border; `~208×138px` Tech/Digital stacks with graphics only and no redundant text caption under logos). Local stretches Credentials cards horizontally across full column width and shrinks stack icons slightly to fit extra text labels underneath.
5. **Testimonials Autoplay & Quote Styling (P1/P2):** Live Testimonials autoplays automatically and uses a clean typographic double-quote glyph without an icon box; Local requires manual clicks and puts `Quote` inside a rounded square badge.
6. **Global Clients Heading Divider (P3):** Live `Our Global Clients` has no green underline divider beneath its heading; Local renders one via `SectionHeading`.

---

## 2. Priority Matrix (Background Banners & Visual Treatments)

| Section Name | Live Background / Image | Local Background / Image | Difference | Required Correction | Asset Source | Status |
|---|---|---|---|---|---|---|
| **Header** | Solid black bar (`#000`, `100px` on scroll) | Sticky white bar (`#FFFFFF`, `80.8px`, bottom `#E8EAE6` border) | Intentional Modern Light Theme refresh | Keep white sticky header | `public/images/brand/raga-logo.png` | `INTENTIONAL IMPROVEMENT` |
| **1. Hero** | Dark grayscale laptop photo (`3-2-1.jpg`, `900px` tall) | White canvas + `hero-bg.jpg` (`opacity-20`) + `from-white/85 via-white/75 to-white/95` (`680px` tall) | Effective image opacity (~3–5%) is too faint compared to live photo presence | Increase image presence to `opacity-35` with `from-white/70 via-white/60 to-white/85` and increase min height (`lg:min-h-[760px]`) | `public/images/hero/hero-bg.jpg` | `MINOR DIFFERENCE` |
| **2. Stats** | Full-width `#55B202` overlay over textured `1-3.jpg` (`212.5px`) | Full-width `#55B202` + `stats-bg.jpg` (`opacity-15 mix-blend-multiply`, `224px`) | Closely matched textured green strip | Keep as implemented (slight bump to `opacity-20` optional) | `public/images/hero/stats-bg.jpg` | `MATCH` |
| **3. Who We Are** | White bg + rounded photo (`1600×1067`) inside tall blue-bordered box (`575px`) | White bg + `who-we-are.jpg` (`aspect-[3/2]`) inside `#55B202`-bordered frame (`553px`) | Approved palette (`#55B202` vs blue) and tighter mobile/tablet aspect fit | Keep tight clean frame (no awkward blank padding above/below image) | `public/images/sections/who-we-are.jpg` | `INTENTIONAL IMPROVEMENT` |
| **4. Credentials** | White bg inside `#55B202`-bordered box + 5 squircle dark-bordered cards | White bg inside `#55B202`-bordered box + 5 full-width cards | Local cards stretch wide with smaller `80px` logos; Badge #4 has sage box contrast | Constrain badge cards to centered `max-w-[185px]` squircles with `border-[#171717]/65` and `max-h-24` logos | `public/images/badges/cred-*.png` (5) | `MINOR DIFFERENCE` |
| **5–6. Services** | White bg + 6 `#55B202` cards (`rounded-[21px]`) with blue CTAs underneath | White bg + 6 `#55B202` cards (`rounded-[21px]`) with `#171717` dark pill CTAs underneath | Button color adapted to approved `#171717` palette; hover transitions darker green vs blue | Keep approved palette; slightly refine vertical spacing to match live proportions | Lucide white icons | `MATCH` |
| **7. Promo Video** | Full-width `.bg-fixed` dark portrait (`Screenshot-2024-10-24-171241.png`, dark overlay `0.5`, `464px`) | `#F5F7F4` bg + `promo-bg.png` (`opacity-15`) + `bg-white/75` (`447px`) | **Effective image (~3.75%) renders as blank flat gray**; loses live banner texture | Raise `promo-bg.png` visibility cleanly (`scale-110` crop to remove top YouTube frame, `opacity-40`, `bg-white/60` light scrim, keeping dark ink readability in light theme). Full dark inversion marked `NEEDS APPROVAL` | `public/images/hero/promo-bg.png` | `MINOR DIFFERENCE` |
| **8–9. Stacks** | White bg + 17 Tech & 8 Digital square bordered icon cards (`208×138px`, no text caption) | White bg + 17 Tech & 8 Digital cards (`max-h-20` + label underneath) | Live uses larger icons inside compact bordered cards without extra text label | Use compact `max-w-[195px]` bordered cards (`border-[#E8EAE6]`) and larger `max-h-24` icons (`sr-only` label or compact clean tile) | `public/images/techstacks/tech-1..17.png`, `digital-stacks/*.png` (8) | `MINOR DIFFERENCE` |
| **10. Global Clients** | Dark navy `#131B69` outer band + `#55B202`-bordered container + two 5-logo rows | `#F5F7F4` outer band + `#55B202`-bordered white card + two 5-logo rows (`686px`) | Navy container intentionally replaced per Modern Light Theme rule; extra heading divider on local | Remove extra green divider under `Our Global Clients` to match live; keep light container | `public/images/clients/*.png` (28) | `INTENTIONAL IMPROVEMENT` |
| **11. Testimonials** | White bg + 2 `#55B202` cards (variable height), blue `"`, circular white avatar | White bg + 2 `#55B202` cards (`h-full`), square quote badge, circular white avatar | Local quote icon sits inside extra rounded box; missing live autoplay | Remove square box around quote icon (`white` bold quote) and add polite autoplay (`autoplayMs={6000}`) | `public/images/testimonials/*` (4) + `clients/*` (11) | `MINOR DIFFERENCE` |
| **12. Latest News** | White bg + duplicate `SEO` keyboard photo + dark `#1b1b1b` overlapping boxes | `#F5F7F4` bg + 6 distinct post graphics + white overlapping cards (`#FFFFFF`) | Intentional light card surface + 6 real distinct thumbnails (fixes live duplicate bug) | Keep distinct thumbnails & white cards; link destination `/blogs/` preserved per 16-route rule | `public/images/blog/blog-1..6.jpg` (6) | `INTENTIONAL IMPROVEMENT` |
| **13. FAQ** | White bg + 10 flat bordered accordion items (`618.5px`) | White bg + 10 bordered rounded accordion items (`898.3px`) | Slightly taller row padding on local; both clean white lists | Keep accessible single-open accordion | N/A | `MATCH` |
| **14. Let's Talk** | Full-width `.bg-fixed` grayscale staircase (`banner2-1.jpg`, `480.6px`) | `#F5F7F4` bg + `lets-talk-bg.jpg` (`opacity-20`) + `bg-white/75` (`383px`) | Staircase background texture is slightly faint (`5%` effective) & shorter height | Increase image visibility (`opacity-35` + `bg-white/60`) and restore `py-24 sm:py-28` banner presence (~`440px`) | `public/images/hero/lets-talk-bg.jpg` | `MINOR DIFFERENCE` |
| **15. Offices** | 6 `#55B202`-bordered cards (`INDIA` shorter, `UAE` light gray heading, **hidden on mobile**) | 6 equal-height `#55B202`-bordered cards (**visible Desktop, Tablet `3×2`, Mobile `1-col`**) | Preserves uniform dark headings, equal heights, and required mobile visibility | Keep exact implementation | `public/images/flags/*.png` (6) | `INTENTIONAL IMPROVEMENT` |
| **Footer** | Dark `#111/#181818` 4-col (`705px`), squished tablet badges, unapproved legal links | Dark `#171717` 4-col (`465px`), clean `2×2` tablet badges, centered tablet copyright, 16 routes only | Preserves approved dark footer & approved 16-route Quick Links | Keep exact implementation | `raga-logo.png`, `footer-badge-1..4.png` | `INTENTIONAL IMPROVEMENT` |

---

## 3. Section-by-Section Detailed Audit

### Header & Sticky Navigation
- **Live (`4e07625e`):** Fixed `100px` dark header on scroll (`bg-black`), 7 links (`Home`–`Contact Us`, `Pricing` dropdown with 4 package items), green phone icon + `Call Us Today` / `+91 9115591312`. Tablet/Mobile drawer (`step_43_shot_1`, `step_55_shot_2`) lacks scroll locking and lets the Hero H1 bleed over the open menu.
- **Local (`cbbabe2f`):** `80.80px` sticky white bar (`step_8_shot_1`, `step_8_shot_2`), active pale-green highlight pill, `Pricing` dropdown with exact 4 approved package links, right pill `+91-9115591312`. Mobile drawer (`step_24_shot_1`) opens cleanly with `X` close, Pricing accordion, and phone CTA.
- **Differences & Findings:** `overflow: hidden` only set on `document.body` (not `document.documentElement`), leaving mouse wheel scroll unlocked behind mobile drawer (**BROKEN / P0 Fix**).
- **Status:** `MINOR DIFFERENCE` (drawer scroll-lock fix approved; light sticky header styling `INTENTIONAL IMPROVEMENT`).

### Section 1: Hero
- **Screenshots:** Live `step_430_shot_1_desktop_01_hero.png` vs Local `step_8_shot_1.png`.
- **Live:** `900px` full-screen hero with dark grayscale laptop photo (`3-2-1.jpg`), hollow-stroke `Creative` / `IT & Digital` + solid white `Solutions`, 2-line subtitle, green pill CTA (`/book-an-appointment/`), vertical green bottom line. Static (did not rotate over `4.1s`; extra empty DOM H1s present).
- **Local:** `680px` tall light hero (`y: 80.80`), hollow `#171717` stroke `Creative` / `IT & Digital` + `#55B202` `Solutions`, verbatim subtitle, green pill CTA (`/contact-us/`), vertical green line.
- **Differences:** Hero photo heavily washed out (`~3–5%` effective opacity) and vertical height shorter than live's generous hero framing. CTA destination `/book-an-appointment/` -> `/contact-us/` is an intentional Phase 1 approved-route mapping.
- **Required Correction (Approved P1/P2):** Increase background visibility (`opacity-35`, `from-white/70 via-white/55 to-white/85`) and expand height slightly (`min-h-[600px] sm:min-h-[680px] lg:min-h-[750px]`) while retaining white theme & text legibility.
- **Status:** `MINOR DIFFERENCE`.

### Section 2: Stats
- **Screenshots:** Live `step_10_shot_1_desktop_02_stats_whoweare.png` vs Local `step_8_shot_3.png`.
- **Live:** `212.5px` textured green strip (`1-3.jpg`), 4 horizontal white metrics (`12+`, `5K +`, `50+`, `1K +`).
- **Local:** `224px` `#55B202` strip (`stats-bg.jpg`, `opacity-15 mix-blend-multiply`), matching 4 metrics (`2×2` on mobile `<640px`, `4` columns desktop).
- **Required Correction:** Minor polish (`opacity-20` texture clarity) — otherwise closely aligned.
- **Status:** `MATCH`.

### Section 3: Who We Are
- **Screenshots:** Live `step_10_shot_1_desktop_02_stats_whoweare.png` vs Local `step_8_shot_4.png`.
- **Live:** `575px`, blue-bordered box with blank vertical padding around `who-we-are.jpg`, right-side serif `Who We Are`, large green `h2`, paragraph, royal-blue `/service/` CTA.
- **Local:** `553px`, `#55B202`-bordered tight `3:2` frame for `who-we-are.jpg`, green script `Who We Are`, green `h2`, dark pill `/service/` CTA.
- **Status:** `INTENTIONAL IMPROVEMENT` (eliminates blank frame padding and 7-line tablet heading wrapping while preserving layout & verbatim content).

### Section 4: Partner Credentials Carousel
- **Screenshots:** Live `step_17_shot_1_desktop_03b_credentials.png` vs Local `step_8_shot_5.png`.
- **Live:** `#55B202`-bordered outer container housing 5 compact dark-bordered squircles (`207×137px`) with prominent badges (`Google Ads`, `Clutch 4.9`, `Bing Ads`, `Marketing Insider`, `GoodFirms`) + short green divider line below. No arrows visible on desktop; static over `3s`.
- **Local:** `#55B202`-bordered container housing 5 wide gray-bordered cards with smaller `max-h-20` logos; Badge #4 shows pale sage background tint against pure white.
- **Required Correction (Approved P1):** Style badge cards as centered squircles (`max-w-[190px] w-full mx-auto h-32 rounded-2xl border border-[#171717]/65 overflow-hidden`), enlarge logos cleanly (`max-h-24`), and blend/frame Badge #4 seamlessly.
- **Status:** `MINOR DIFFERENCE`.

### Sections 5 & 6: Core Services & Specialized Industry Marketing Cards
- **Screenshots:** Live `step_10_shot_2` & `step_10_shot_3` vs Local `step_10_shot_1` & `step_10_shot_2`.
- **Live:** Script `What We Offer` + bold `h2` (`RaGa Solution` typo / space before `.`) + short divider, then 2 rows of 3 `#55B202` green cards (`346.7×406.7px`) with white icons, white copy, and blue CTA buttons below cards. Core headings link to unapproved `/web-mobile-solutions-india/` etc. Tablet (`step_43_shot_2`) squeezes 3 columns awkwardly.
- **Local:** Matches green card composition (`386.7×320px`), crisp white icon containers, dark `#171717` CTA buttons cleanly centered below each card, and `2+1` centered layout on tablet. Headings map to approved Phase 1 routes (`/webdevelopment-services-in-panchkula/`, `/digital-marketing-company-in-panchkula/`, `/service/`). Verbatim copy preserved.
- **Note Requiring Approval:** Fixing the live copy typo (`"RaGa Solution a creative digital agency ."`) is marked **NEEDS APPROVAL** per client-copy preservation rule.
- **Status:** `MATCH` (copy edit `NEEDS APPROVAL`).

### Section 7: Promo Video
- **Screenshots:** Live `step_10_shot_3_desktop_04_specialized_promo.png` vs Local `step_10_shot_3.png`.
- **Live:** Full-width fixed parallax banner (`464.1px`) displaying the blue/red speckled face art (`Screenshot-2024-10-24-171241.png`) behind dark overlay, script `Our Agency Video`, white `Promo Video`, circular play button that **opens an in-page YouTube lightbox modal**.
- **Local:** `447.1px` light `#F5F7F4` section where `promo-bg.png` at `opacity-15` + `bg-white/75` is **practically invisible (~3.75%)**, and clicking Play opens an external tab instead of a modal.
- **Required Correction (Approved P1):**
  1. Restore visual visibility of `promo-bg.png` (`scale-110` crop cleanly hiding outer screenshot borders, `opacity-40` + `bg-white/60` light scrim, keeping dark ink readability in approved white theme). Full dark background inversion marked `NEEDS APPROVAL`.
  2. Add an accessible in-page YouTube modal player (`role="dialog"`, Escape/Close `X`, lazy iframe loaded **only on click**, plus fallback `Watch Promo Video on YouTube` external link).
- **Status:** `MINOR DIFFERENCE` (background faint + missing inline playback modal).

### Sections 8 & 9: Technology Stacks & Digital Stacks
- **Screenshots:** Live `step_92.png` vs Local `step_10_shot_4.png` & `step_10_shot_5.png`.
- **Live:** `TECHSTACKS` (`17` slides) & `Digital stacks` (`8` slides) in 5-per-row carousels of compact square gray-bordered cards (`208×138px`) displaying **only large centered brand logos (no extra caption lines below)** + flanking arrows (arrows had click issues on live; mobile collapsed cards to tiny `~1px` specks). Two green pill CTAs below (`+91-9115591312`, `Get Free Project Consultation`).
- **Local:** Working side-arrow carousels (`5` desktop, `3` tablet, `2` mobile — mobile logos crisp `80×80px`!). Cards include text captions under every icon (`Oracle`, `Python`, etc.), slightly shrinking logo height (`max-h-20`).
- **Required Correction (Approved P2):** Match live's cleaner squircle stack proportion (`max-w-[195px] mx-auto w-full h-36 border-[#171717]/20`) with larger `max-h-24` logos while keeping accessible `alt` attributes (`sr-only` label or subtle optional caption). Let's check: keeping `sr-only` text (`Oracle`, `Flutter`, etc.) makes icon-only tiles look clean & faithful to live while staying screen-reader accessible!
- **Status:** `MINOR DIFFERENCE`.

### Section 10: Our Global Clients
- **Screenshots:** Live `step_17_shot_2_desktop_06_global_clients.png` vs Local `step_12_shot_1.png`.
- **Live:** Navy `#131B69` band + green inner box + white `Our Global Clients` (no underline divider) + two 14-slide carousels (5 visible per row) + `Start Your Growth Journey`. Arrows hidden unless hovered; mobile collapses logos to `4.8×4.8px`.
- **Local:** `#F5F7F4` band + `#55B202`-bordered white card + `Our Global Clients` + two 14-slide working side-arrow carousels (`5` / `3` / `2`) + green CTA.
- **Required Correction (Approved P3):** Pass `showDivider={false}` on `SectionHeading` for `Our Global Clients` to match live's clean divider-free heading. Keep light white/green container per approved light theme.
- **Status:** `INTENTIONAL IMPROVEMENT` / `MINOR DIFFERENCE` (divider).

### Section 11: Testimonials
- **Screenshots:** Live `step_17_shot_3_desktop_07_testimonials.png` vs Local `step_12_shot_2.png`.
- **Live:** White bg + `What Clients Say?` + green underline; 2 `#55B202` cards (autoplaying, 8 dots on desktop / 15 dots tablet+mobile), bold double quote glyph (`"` without box), quote text, hairline divider, white circular logo + bold client name.
- **Local:** Matches 2 `#55B202` cards (`h-full` equal height), white circular avatars, 8 dots + prev/next arrows. Differences: quote icon sits inside a `rounded-xl bg-white/15` box, and carousel does not autoplay.
- **Required Correction (Approved P1/P2):** Remove outer square box around `Quote` icon to render a clean typographic white quote mark, and add polite `autoplayMs={6500}` (pauses on hover/focus and disabled if `prefers-reduced-motion`).
- **Status:** `MINOR DIFFERENCE`.

### Section 12: Latest News & Blogs
- **Screenshots:** Live `step_22_shot_1_desktop_08_latest_news.png` vs Local `step_12_shot_3.png`.
- **Live:** Identical "SEO keyboard 2027" image across cards, dark overlapping `#1b1b1b` boxes with unequal height, green date pill, author/category, title.
- **Local:** Distinct custom graphics (`blog-1..6.jpg`), crisp `#FFFFFF` overlapping cards with uniform `h-full` heights, green date pills, author/category, title, `View All Blogs -> /blogs/`, 2 pagination dots + arrows.
- **Status:** `INTENTIONAL IMPROVEMENT` (light theme + fixes live duplicate thumbnail & uneven box heights; individual post URLs skipped per 16-route scope).

### Section 13: FAQ
- **Screenshots:** Live `step_27_shot_1_desktop_09a_faq_top.png` vs Local `step_14_shot_2.png`.
- **Comparison:** All 10 questions & service chips preserved accurately with smooth single-open expand/collapse accessibility.
- **Status:** `MATCH`.

### Section 14: Let's Talk CTA
- **Screenshots:** Live `step_22_shot_2_desktop_09_faq_letstalk.png` vs Local `step_14_shot_3.png`.
- **Live:** Full-width `480.6px` fixed staircase photo banner (`banner2-1.jpg`), green script subtitle, outlined `Let's` + solid white `Talk?`, green `+91-9115591312` + white `Make an enquiry` CTAs.
- **Local:** `383.2px` `#F5F7F4` banner with faint `lets-talk-bg.jpg` (`opacity-20` + `bg-white/75` -> ~5% effective texture), outlined `Let's` + green `Talk?`, matching pill CTAs.
- **Required Correction (Approved P1):** Increase `lets-talk-bg.jpg` contrast (`opacity-35` + `bg-white/60`) and vertical padding (`py-24 sm:py-28`) so the staircase backdrop reads crisply inside the approved light banner.
- **Status:** `MINOR DIFFERENCE`.

### Section 15: Global Offices
- **Screenshots:** Live `step_22_shot_3` vs Local `step_14_shot_5`.
- **Comparison:** Live has uneven height on `INDIA`, light-gray heading text on `UAE`, cramped 6-col tablet cards, and **hides the entire section on mobile**. Local displays 6 equal-height cards across desktop (`6`), tablet (`3×2`), and mobile (`1-col`) with dark headings and restored flags.
- **Status:** `INTENTIONAL IMPROVEMENT`.

### Footer & Floating Contact / Back-to-Top
- **Screenshots:** Live `step_27_shot_2`, `step_43_shot_4` vs Local `step_14_shot_5`, `step_14_shot_6`, `step_26_shot_1`.
- **Comparison:** Approved `#171717` dark footer cleanly displays 4 cols desktop, `2×2` tablet (non-squished circular badges), 1-col mobile, centered tablet copyright clearing Back-to-Top (`0` overlap verified at `390px`, `768px`, `1440px`), and approved dual phones (`+91-9115591312` main, `+91-9878979111` floating WhatsApp/Call widget).
- **Status:** `INTENTIONAL IMPROVEMENT`.

---

## 4. Local Image Asset Verification (`public/images/`)

Verified all **84** local files on disk (safe pixel-re-encoded PNG/JPEG assets, Windows Defender scanned earlier with exit code `0`):
- `badges/` (9): `cred-google-ads.png`, `cred-clutch.png`, `cred-bing-ads.png`, `cred-marketing-insider.png`, `cred-best-it.png`, `footer-badge-1..4.png`
- `blog/` (6): `blog-1.jpg`–`blog-6.jpg`
- `brand/` (1): `raga-logo.png`
- `clients/` (28): all 28 Global Client logos (`link.png` through `uob-global.png`)
- `digital-stacks/` (8): `clickfunnels.png` through `youtube.png`
- `flags/` (6): `india.png`, `uae.png`, `uk.png`, `spain.png`, `zambia.png`, `tanzania.png`
- `hero/` (4): `hero-bg.jpg`, `stats-bg.jpg`, `promo-bg.png`, `lets-talk-bg.jpg`
- `sections/` (1): `who-we-are.jpg`
- `techstacks/` (17): `tech-1.png`–`tech-17.png`
- `testimonials/` (4): `laimaa-fertility.jpg`, `1hplus-hospitals.png`, `ivy-testimonial.png`, `looks-salon.png` (plus 11 shared from `clients/`)

Zero missing or broken assets (`0` failed requests in Chromium).

---

## 5. Prioritized Action List

### P0 — Functional Bug Fix (Implement Now)
- **[HeaderNav.tsx] Mobile drawer scroll lock:** Lock `document.documentElement.style.overflow = "hidden"` alongside `document.body.style.overflow = "hidden"` when mobile menu opens, and clean up reliably on unmount/close.

### P1 — Banners, Interactive Playback & Composition (Implement Now)
- **[HeroSection.tsx] Hero photo presence & height:** Increase `hero-bg.jpg` visibility (`opacity-35`, `from-white/70 via-white/55 to-white/85`) and frame height (`min-h-[600px] sm:min-h-[680px] lg:min-h-[750px]`).
- **[PromoVideoSection.tsx] Promo banner visibility & modal playback:** Increase `promo-bg.png` visibility (`scale-110 opacity-40`, `bg-white/60` light wash) and open an accessible YouTube modal (`youtube-nocookie.com/embed/d_xJTQtVLPU?autoplay=1`) on clicking Play while retaining a fallback direct YouTube link.
- **[LetsTalkSection.tsx] Let's Talk banner presence:** Increase `lets-talk-bg.jpg` visibility (`opacity-35`, `bg-white/60`) and padding (`py-24 sm:py-28`).
- **[CredentialsSection.tsx] Squircle badge framing:** Match live's centered compact squircle proportions (`max-w-[190px] w-full mx-auto h-32 border-[#171717]/65`) with `max-h-24` badge artwork.
- **[TestimonialsSection.tsx & Carousel.tsx] Polite autoplay & quote style:** Support optional `autoplayMs` (respecting hover/focus and `prefers-reduced-motion`) on Testimonials (`6500ms`) and remove the square box wrapper around the white quote icon.

### P2 — Stack Card Proportions & Polish (Implement Now)
- **[TechStacksSection.tsx & DigitalStacksSection.tsx] Logo-first squircle cards:** Use compact centered cards (`max-w-[195px] mx-auto w-full h-36 border-[#171717]/20`) with crisp `max-h-24` artwork and accessible `sr-only` labels matching live's uncluttered graphic tiles.

### P3 — Heading & Copy Notes
- **[GlobalClientsSection.tsx] Heading underline (Implement Now):** Set `showDivider={false}` on `Our Global Clients` to match live.
- **Items Requiring Approval (`NEEDS APPROVAL` — DO NOT CHANGE YET):**
  1. Inverting Promo Video section (`PromoVideoSection.tsx`) to a full dark `#171717` background instead of the light theme scrim.
  2. Fixing live copy typos (`"RaGa Solution a creative digital agency ."` / `"Gaurav Jaitely"`) or confirming `Satya Estate` testimonial.
  3. Changing header/footer/hero/blog/card link targets away from the approved 16 Phase 1 routes.
