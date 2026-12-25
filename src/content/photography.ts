import type { HomepageFaqItem } from "@/content/home";
import { siteConfig } from "@/content/site";
import { SITE_URL } from "@/lib/constants";
import type { CtaLink, ImageAsset } from "@/types/content";

export interface PhotographyFeatureItem {
  label: string;
  description: string;
}

export interface PhotographyServiceBlock {
  id: string;
  heading: string;
  image: ImageAsset;
  intro: string;
  servicesHeading: string;
  services: readonly PhotographyFeatureItem[];
  whyChooseHeading: string;
  whyChoose: readonly PhotographyFeatureItem[];
  closingHighlight: string;
  closingPrefix: string;
  closingLinkLabel: string;
  closingLinkHref: string;
  closingSuffix: string;
}

export interface RelatedServiceSidebarItem {
  label: string;
  href?: string;
}

export const photographySeo = {
  title: "Photography Services in Panchkula | Professional Photoshoots",
  description:
    "Looking for professional photography services in Panchkula? Explore product, event, portrait, family and fashion photography by RaGa Advertisers.",
  canonicalPath: "/photography-service-in-panchkula/",
  openGraph: {
    title: "Professional Photography Services in Panchkula",
    description:
      "Explore professional photography services for products, events, portraits, families and fashion in Panchkula.",
    url: `${SITE_URL}/photography-service-in-panchkula/`,
    type: "website" as const,
  },
  ogImage: {
    url: `${SITE_URL}/images/photography/event-photography-panchkula.webp`,
    width: 1200,
    height: 800,
    alt: "Event Photography Services in Panchkula by RaGa Advertisers",
  },
} as const;

export const photographySchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/photography-service-in-panchkula/#webpage`,
      url: `${SITE_URL}/photography-service-in-panchkula/`,
      name: photographySeo.title,
      description: photographySeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/photography-service-in-panchkula/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/photography-service-in-panchkula/#primaryimage`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/photography-service-in-panchkula/#service`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/photography-service-in-panchkula/#primaryimage`,
      inLanguage: "en-US",
      url: photographySeo.ogImage.url,
      contentUrl: photographySeo.ogImage.url,
      width: photographySeo.ogImage.width,
      height: photographySeo.ogImage.height,
      caption:
        "Professional photography studio and event photoshoot coverage in Panchkula by RaGa Advertisers",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/photography-service-in-panchkula/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Photography Services",
          item: `${SITE_URL}/photography-service-in-panchkula/`,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/photography-service-in-panchkula/#service`,
      name: "Professional Photography Services in Panchkula",
      serviceType: "Photography Services",
      description: photographySeo.description,
      url: `${SITE_URL}/photography-service-in-panchkula/`,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: {
        "@type": "City",
        name: "Panchkula",
      },
    },
  ],
};

export const photographyContent = {
  hero: {
    heading: "Professional Photography Services in Panchkula",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Photography Services",
    backgroundImage: {
      src: "/images/hero/about-hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  intro: {
    heading: "Professional Photography Services in Panchkula",
    paragraphs: [
      "Capture the moments that matter most with professional photography services in Panchkula by RaGa Advertisers. We deliver dependable commercial and personal photoshoots tailored for products, events, corporate portraits, family sessions, and fashion editorials. Every shoot focuses on thoughtful framing, natural expression, and clean post-processing to meet your personal or brand objectives.",
      "Combining controlled studio lighting, composed framing, and careful editing, our photography solutions help elevate your digital marketing visuals, ecommerce listings, and personal milestones across both on-location and studio shoots.",
    ],
    cta: {
      label: "Talk to an Expert Now!",
      href: "/contact-us/",
    } satisfies CtaLink,
  },
  services: [
    {
      id: "portrait-photography",
      heading: "Portrait Photography in Panchkula",
      image: {
        src: "/images/photography/portrait-photography-panchkula.webp",
        alt: "Professional Portrait Photography Services in Panchkula",
        width: 300,
        height: 200,
      },
      intro:
        "Looking to strengthen your personal brand or mark an important career milestone? Our portrait photography in Panchkula focuses on authentic expressions, clean lighting, and natural posing—whether you need executive headshots, professional LinkedIn portraits, or personal branding photography.",
      servicesHeading: "Our Portrait Photography Services:",
      services: [
        {
          label: "Headshots",
          description:
            "Clean, approachable headshots tailored for LinkedIn profiles, corporate bios, resumes, and company websites.",
        },
        {
          label: "Personal Branding",
          description:
            "Custom portrait sessions designed around varied poses, outfits, and settings to reflect your professional identity.",
        },
        {
          label: "Executive & Corporate Portraits",
          description:
            "Consistent studio and workplace portraits suited for leadership profiles, press kits, and team pages.",
        },
        {
          label: "Couple Portraits",
          description:
            "Warm, relaxed portrait sessions that capture genuine connection and natural expression.",
        },
      ],
      whyChooseHeading: "Why Choose Us for Portrait Photography in Panchkula?",
      whyChoose: [
        {
          label: "Experienced Photographers",
          description:
            "Focused guidance on posture, expression, and composition so subjects look comfortable and confident.",
        },
        {
          label: "Controlled Lighting & Camera Setup",
          description:
            "Balanced lighting and crisp portrait lenses suited for sharp detail and natural skin tones.",
        },
        {
          label: "Personalized Approach",
          description:
            "Pre-shoot coordination around your attire, backdrop preferences, and intended usage.",
        },
        {
          label: "Professional Retouching",
          description:
            "Careful color grading and natural finishing without over-processed textures.",
        },
      ],
      closingHighlight: "Let’s Capture Your Best Moments.",
      closingPrefix: "",
      closingLinkLabel: "Contact us today",
      closingLinkHref: "/contact-us/",
      closingSuffix:
        " to discuss your portrait photography session in Panchkula.",
    },
    {
      id: "family-photography",
      heading: "Family Photography Services in Panchkula",
      image: {
        src: "/images/photography/family-photography-panchkula.webp",
        alt: "Family Photography Services in Panchkula",
        width: 626,
        height: 417,
      },
      intro:
        "Preserve life’s everyday warmth with thoughtful family photography services in Panchkula. From classic posed portraits to candid storytelling with parents and children, we aim to capture genuine affection and connection in a relaxed, comfortable setting.",
      servicesHeading: "Our Family Photography Services:",
      services: [
        {
          label: "Family Portraits",
          description:
            "Timeless family portraits photographed in calm studio spaces or scenic outdoor settings across Panchkula.",
        },
        {
          label: "Candid Photography",
          description:
            "Unscripted, natural moments that reflect shared laughter and genuine interactions.",
        },
        {
          label: "Milestone Photography",
          description:
            "Dedicated coverage for meaningful family celebrations such as birthdays, anniversaries, and graduations.",
        },
        {
          label: "Maternity and Newborn Photography",
          description:
            "Gentle, thoughtfully paced sessions celebrating pregnancy and your child’s earliest milestones.",
        },
        {
          label: "Extended Family Sessions",
          description:
            "Organized multi-generational group portraits crafted to look balanced and cohesive.",
        },
      ],
      whyChooseHeading: "Why Choose Us for Family Photography in Panchkula?",
      whyChoose: [
        {
          label: "Attentive Storytelling",
          description:
            "Photographers who watch for candid expressions while guiding clean, flattering group arrangements.",
        },
        {
          label: "Child-Friendly Pace",
          description:
            "A patient, relaxed session environment that helps toddlers and children feel completely at ease.",
        },
        {
          label: "Cohesive Composition",
          description:
            "Soft lighting and harmonious framing designed for albums, framed prints, and digital keepsakes.",
        },
      ],
      closingHighlight: "Let’s Create Lasting Memories.",
      closingPrefix: "",
      closingLinkLabel: "Contact us today",
      closingLinkHref: "/contact-us/",
      closingSuffix:
        " to plan your family photography photoshoot in Panchkula.",
    },
    {
      id: "product-photography",
      heading: "Product Photography in Panchkula",
      image: {
        src: "/images/photography/product-photography-panchkula.webp",
        alt: "Professional Product Photography in Panchkula",
        width: 640,
        height: 427,
      },
      intro:
        "Present your merchandise with clarity and confidence through our commercial and product photography in Panchkula. Crisp, color-accurate product images help attract buyers, improve brand presentation, and strengthen online product catalogs across ecommerce websites and campaigns.",
      servicesHeading: "Our Product Photography Services:",
      services: [
        {
          label: "E-commerce Photography",
          description:
            "Clean, sharp product images tailored for online storefronts, product catalogs, and digital listings.",
        },
        {
          label: "Lifestyle Product Shoots",
          description:
            "Contextual shoots showing how your products look and function in curated everyday settings.",
        },
        {
          label: "Food Photography",
          description:
            "Styled culinary compositions crafted to highlight freshness, plating detail, and appetizing textures.",
        },
        {
          label: "Apparel & Accessory Shoots",
          description:
            "Detailed commercial coverage for clothing, footwear, jewelry, and packaged retail goods.",
        },
      ],
      whyChooseHeading: "Why Choose Us for Product Photography in Panchkula?",
      whyChoose: [
        {
          label: "Experienced Photography & Editing Team",
          description:
            "Photographers and image retouchers experienced in lighting glass, matte surfaces, packaging, and textiles.",
        },
        {
          label: "Controlled Studio Lighting",
          description:
            "Precision multi-light tabletop setups engineered for consistent exposure and accurate color fidelity.",
        },
        {
          label: "Purpose-Built Angles & Styling",
          description:
            "Hero angles, detail close-ups, and clean framing aligned with website banners and ad creatives.",
        },
        {
          label: "Post-Production Editing",
          description:
            "Careful blemish cleanup, color balancing, and web-ready optimization for digital storefronts.",
        },
      ],
      closingHighlight: "Let’s Capture Your Products’ Potential.",
      closingPrefix: "",
      closingLinkLabel: "Contact us today",
      closingLinkHref: "/contact-us/",
      closingSuffix:
        " to discuss your commercial product photography requirements.",
    },
    {
      id: "event-photography",
      heading: "Event Photography Services in Panchkula",
      image: {
        src: "/images/photography/event-photography-panchkula.webp",
        alt: "Event Photography Services in Panchkula",
        width: 1200,
        height: 800,
      },
      intro:
        "Document important gatherings reliably with our event photography services in Panchkula. Whether it is a wedding celebration, corporate seminar, workshop, or brand launch, our photographers focus on key stage highlights and candid moments without disrupting the flow of your program.",
      servicesHeading: "Our Event Photography Services:",
      services: [
        {
          label: "Weddings",
          description:
            "Warm, attentive coverage capturing ceremonies, guest interactions, and the atmosphere of your special day.",
        },
        {
          label: "Corporate Events",
          description:
            "Thorough coverage of conferences, panel discussions, workshops, and annual company gatherings.",
        },
        {
          label: "Parties and Celebrations",
          description:
            "Energetic candid photography documenting birthdays, anniversaries, and private milestone events.",
        },
        {
          label: "Product Launches",
          description:
            "Focused event coverage highlighting stage presentations, product reveals, and attendee engagement.",
        },
      ],
      whyChooseHeading: "Why Choose Us for Event Photography in Panchkula?",
      whyChoose: [
        {
          label: "Experienced Event Coverage",
          description:
            "Photographers skilled at working across varied indoor venues, stage lighting, and outdoor celebrations.",
        },
        {
          label: "Attention to Key Moments",
          description:
            "Careful framing of keynote speakers, branding details, audience reactions, and candid guest interactions.",
        },
        {
          label: "Discreet On-Site Presence",
          description:
            "Unobtrusive shooting so speakers, hosts, and attendees stay focused on the event itself.",
        },
        {
          label: "Client-Centric Planning",
          description:
            "Pre-event coordination around your run-of-show and priority moments to ensure smooth coverage.",
        },
      ],
      closingHighlight: "Let Us Capture Your Special Moments.",
      closingPrefix: "",
      closingLinkLabel: "Contact us today",
      closingLinkHref: "/contact-us/",
      closingSuffix:
        " to discuss coverage for your upcoming event in Panchkula.",
    },
    {
      id: "fashion-photography",
      heading: "Fashion Photography Services in Panchkula",
      image: {
        src: "/images/photography/fashion-photography-panchkula.webp",
        alt: "Professional Fashion Photography in Panchkula",
        width: 626,
        height: 754,
      },
      intro:
        "Bring your clothing collections and creative concepts to life with our fashion photography services in Panchkula. We work closely with models, stylists, designers, and makeup artists to produce cohesive lookbooks, ecommerce apparel photos, and editorial visuals tailored for your brand.",
      servicesHeading: "Our Fashion Photography Services:",
      services: [
        {
          label: "Lookbook Photography",
          description:
            "Cohesive seasonal lookbooks styled and lit to highlight silhouettes, drape, and outfit pairings.",
        },
        {
          label: "E-commerce Fashion Shoots",
          description:
            "Consistent front, back, and fabric-detail apparel imagery suited for online stores and marketplaces.",
        },
        {
          label: "Fashion Editorials",
          description:
            "Concept-driven studio and location shoots developed alongside stylists and creative teams.",
        },
        {
          label: "Beauty & Accessory Close-Ups",
          description:
            "Sharp portraiture emphasizing styling, makeup artistry, jewelry, and textured accessories.",
        },
      ],
      whyChooseHeading: "Why Choose Us for Fashion Photography in Panchkula?",
      whyChoose: [
        {
          label: "Creative Posing & Framing Direction",
          description:
            "Clear direction on posture, movement, and camera angles that showcase garments cleanly.",
        },
        {
          label: "Precision Studio Lighting",
          description:
            "Sculpted key and fill lighting calibrated to preserve fabric textures, garment tones, and natural skin detail.",
        },
        {
          label: "Collaborative On-Set Workflow",
          description:
            "Smooth coordination between designers, stylists, models, and makeup artists throughout each look.",
        },
        {
          label: "Cohesive Color Grading & Retouching",
          description:
            "Consistent tonal finishing suitable for lookbooks, social campaigns, and website banners.",
        },
      ],
      closingHighlight: "Let’s Create Fashion Imagery Together.",
      closingPrefix: "",
      closingLinkLabel: "Contact us today",
      closingLinkHref: "/contact-us/",
      closingSuffix:
        " to plan your fashion photography photoshoot in Panchkula.",
    },
  ] satisfies readonly PhotographyServiceBlock[],
  sidebar: {
    heading: "Related Services",
    allServicesCta: {
      label: "Explore All Services",
      href: "/service/",
    } satisfies CtaLink,
    items: [
      {
        label: "Media Planning/Media Distribution",
        href: "/digital-marketing-company-in-panchkula/",
      },
      { label: "CRM Solutions" },
      {
        label: "Custom Software Development",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "UI/UX Design",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "Application Deployment and Maintenance",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "Cross Platform App Development",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "(CMS) Content Management Systems",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "(SEO) Search Engine Optimization",
        href: "/seo-services-panchkula/",
      },
      {
        label: "(PPC) Pay-per-click Advertising Solution",
        href: "/digital-marketing-company-in-panchkula/",
      },
      {
        label: "Content Marketing",
        href: "/digital-marketing-company-in-panchkula/",
      },
      {
        label: "Social Media Marketing",
        href: "/digital-marketing-company-in-panchkula/",
      },
      {
        label: "Email Campaigns",
        href: "/digital-marketing-company-in-panchkula/",
      },
      { label: "Influencer Marketing" },
      {
        label: "Brand Consulting",
        href: "/brand-consulting-company-panchkula/",
      },
      { label: "ERP Solutions" },
      { label: "Copy Writing" },
      { label: "Video Production" },
      { label: "Collateral Designs" },
      { label: "Corporate/Professional Photoshoots" },
      { label: "Products Photography" },
      { label: "Crisis Communication" },
      { label: "Social Media PR" },
      { label: "Events Planning & Management" },
      { label: "Voiceover Services" },
      {
        label: "Email Marketing",
        href: "/digital-marketing-company-in-panchkula/",
      },
      {
        label: "Lead Generation Funnels",
        href: "/lead-generation-services-in-panchkula/",
      },
      { label: "Fintech Application & Software Solutions" },
    ] satisfies readonly RelatedServiceSidebarItem[],
  },
  enquiry: {
    bannerHeading: "We're Ready. Are You?",
    bannerDescription:
      "From photography and creative production to IT solutions, web development, and digital marketing, we help businesses communicate clearly and achieve their goals.",
    bannerCtaText: "Book an Appointment today!",
    headOffice: {
      heading: "Head Office",
      intro:
        "Ready to embark on your digital marketing journey with Raga? We'd love to hear from you!",
      phoneDisplay: siteConfig.contact.primaryPhone,
      phoneHref: "tel:+919115591312",
      email: siteConfig.contact.email,
      emailHref: siteConfig.contact.emailHref,
      address:
        "RaGa Advertiser's Pvt Ltd, SCO 81, Sector 12, Panchkula, Haryana 134112",
      hoursHeading: "Opening Hours",
      hours: [
        { days: "Monday - Saturday", time: "10:00 AM - 6:30 PM" },
        { days: "Sunday", time: "Closed" },
      ],
    },
    form: {
      heading: "Get in touch!",
      fields: {
        name: {
          label: "Name",
          placeholder: "Name *",
        },
        email: {
          label: "Email Address",
          placeholder: "Email Address *",
        },
        phone: {
          label: "Phone",
          placeholder: "Phone *",
        },
        subject: {
          label: "Subject",
          placeholder: "Subject *",
        },
        message: {
          label: "How can we help you? Feel free to get in touch!",
          placeholder: "How can we help you? Feel free to get in touch! *",
        },
      },
      submitLabel: "Submit",
    },
  },
  letsTalk: {
    eyebrow: "We develop digital future",
    heading: "Let's Talk?",
    phoneDisplay: siteConfig.contact.primaryPhone,
    phoneHref: "tel:+919115591312",
    cta: {
      label: "Make an enquiry",
      href: "/contact-us/",
    } satisfies CtaLink,
    backgroundImage: {
      src: "/images/hero/lets-talk-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "What types of photography services do you offer?",
        answer:
          "We offer a comprehensive range of photography services in Panchkula, including portrait photography, family photography, product photography, corporate and personal event photography, and fashion photography.",
      },
      {
        question: "What kind of equipment do you use?",
        answer:
          "We use modern professional cameras, lenses, and studio lighting setups tailored to capture sharp, well-exposed photography across both studio and on-location shoots.",
      },
      {
        question: "How long does it take to receive the final photos?",
        answer:
          "The turnaround time for photo delivery depends on the scope and complexity of the shoot. We aim to deliver edited final images promptly without compromising quality.",
      },
      {
        question: "Can you provide photo editing and retouching services?",
        answer:
          "Yes, we provide professional photo editing, color correction, and retouching services to refine the visual presentation of your photographs.",
      },
    ] satisfies readonly HomepageFaqItem[],
  },
} as const;
