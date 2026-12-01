import { CONTACT_CONFIG, LAYOUT_FLAGS } from "@/lib/constants";
import type { CtaLink, FaqItem, ImageAsset } from "@/types/content";

export interface StatItem {
  value: string;
  label: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  image: ImageAsset;
}

export interface ServiceCardData {
  id: string;
  title: string;
  href?: string;
  description: string;
  cta: CtaLink;
  iconKey:
    | "laptop"
    | "megaphone"
    | "code"
    | "gem"
    | "building"
    | "heart-pulse";
}

export interface StackItem {
  name: string;
  image: ImageAsset;
}

export interface ClientLogoItem {
  name: string;
  image: ImageAsset;
}

export interface HomepageTestimonial {
  clientName: string;
  quote: string;
  image: ImageAsset;
}

export interface BlogPreviewItem {
  title: string;
  date: string;
  author: string;
  category: string;
  href: string;
  image: ImageAsset;
}

export interface FaqServiceChip {
  label: string;
  href?: string;
}

export interface HomepageFaqItem extends FaqItem {
  serviceChips?: readonly FaqServiceChip[];
}

export interface HomepageOfficeItem {
  country: string;
  code: string;
  address: string;
  flag: ImageAsset;
}

/**
 * Structured Phase 1 homepage content derived from the approved Migration Reference
 * Document and live visible homepage inspection.
 *
 * Verification flags:
 * - "Satya Estate" is mentioned in Reference Doc Section 4.2 summary while the
 *   15 rendered testimonial slides end with UOB Global, Yield4Finance, ICRA, Polo Labs.
 *   Kept flagged here pending client confirmation.
 * - All 82 restored homepage raster assets reside locally in public/images/ after magic-byte
 *   validation, .NET System.Drawing pixel re-encoding, and Windows Defender scanning.
 */
export const homeContent = {
  hero: {
    titleLine1: "Creative",
    titleLine2: "IT & Digital",
    titleHighlight: "Solutions",
    description:
      "RaGa Solutions a creative digital agency offers creative, innovative IT and digital marketing solutions that help grow your business. From web development to lead generation, sales, and IT solutions — we’ve got you covered!",
    cta: {
      label: "Get Free Marketing Audit",
      href: "/contact-us/",
    } satisfies CtaLink,
    backgroundImage: {
      src: "/images/hero/hero-bg.jpg",
      alt: "",
      width: 1600,
      height: 900,
    } satisfies ImageAsset,
  },
  stats: {
    backgroundImage: {
      src: "/images/hero/stats-bg.jpg",
      alt: "",
      width: 1080,
      height: 1080,
    } satisfies ImageAsset,
    items: [
      { value: "12+", label: "Years Experience" },
      { value: "5K +", label: "Keywords Ranked" },
      { value: "50+", label: "Techstacks" },
      { value: "1K +", label: "Reviews" },
    ] satisfies readonly StatItem[],
  },
  whoWeAre: {
    eyebrow: "Who We Are",
    heading: "Best IT Services, Digital Marketing Services, and Web Solutions",
    description:
      "Visit RAGA solutions creative digital agency for the best digital marketing services because we are the best brand consulting firm and digital marketing agency.",
    cta: {
      label: "Explore Free Services Overview",
      href: "/service/",
    } satisfies CtaLink,
    image: {
      src: "/images/sections/who-we-are.jpg",
      alt: "Two colleagues collaborating while reviewing digital strategy on a tablet in an office",
      width: 1600,
      height: 1067,
    } satisfies ImageAsset,
  },
  credentials: [
    {
      id: "google-ads",
      title: "Google Ads Certified Partner",
      image: {
        src: "/images/badges/cred-google-ads.png",
        alt: "Google Ads Certified Partner badge",
        width: 512,
        height: 512,
      },
    },
    {
      id: "clutch",
      title: "Clutch 4.9/5.0 Rating",
      image: {
        src: "/images/badges/cred-clutch.png",
        alt: "Clutch 4.9 out of 5.0 client review badge",
        width: 512,
        height: 512,
      },
    },
    {
      id: "bing-ads",
      title: "Bing Ads Accredited Professional",
      image: {
        src: "/images/badges/cred-bing-ads.png",
        alt: "Bing Ads Accredited Professional badge",
        width: 512,
        height: 512,
      },
    },
    {
      id: "marketing-insider",
      title: "LinkedIn Certified Marketing Insider",
      image: {
        src: "/images/badges/cred-marketing-insider.png",
        alt: "LinkedIn Marketing Labs Certified Marketing Insider badge",
        width: 512,
        height: 512,
      },
    },
    {
      id: "top-it-services",
      title: "Best IT Services Company in Panchkula and Chandigarh",
      image: {
        src: "/images/badges/cred-best-it.png",
        alt: "GoodFirms Top IT Services Company badge",
        width: 512,
        height: 512,
      },
    },
  ] satisfies readonly CredentialItem[],
  servicesHeader: {
    eyebrow: "What We Offer",
    heading:
      "Where Strategy Meets Digital. Your Success Story Begins with RaGa Solution a creative digital agency .",
  },
  coreServices: [
    {
      id: "web-mobile",
      title: "Web & Mobile Solutions",
      href: "/webdevelopment-services-in-panchkula/",
      description:
        "Web Development: Crafting Powerful Digital Experiences RaGa Advertisers creates modern, responsive, and user-friendly websites that strengthen your online presence, engage visitors, and support business growth.",
      cta: { label: "Get Website Quote", href: "/contact-us/" },
      iconKey: "laptop",
    },
    {
      id: "digital-solutions",
      title: "Digital Solutions",
      href: "/digital-marketing-company-in-panchkula/",
      description:
        "Digital Marketing: Accelerating Business Growth Online RaGa Advertisers delivers strategic digital marketing solutions that increase brand visibility, attract qualified leads, and drive measurable business results.",
      cta: { label: "Get Free SEO Audit", href: "/contact-us/" },
      iconKey: "megaphone",
    },
    {
      id: "it-solutions",
      title: "IT Solutions",
      href: "/service/",
      description:
        "Applications & Software Development: Building Smart Digital Solutions RaGa Advertisers develops scalable applications and custom software that improve efficiency, enhance user experiences, and support business success",
      cta: { label: "Talk to Expert", href: "/contact-us/" },
      iconKey: "code",
    },
  ] satisfies readonly ServiceCardData[],
  specializedServices: [
    {
      id: "luxury-brand",
      title: "Luxury Brand Marketing Solutions",
      description:
        "At RaGa Advertisers, we create premium digital marketing strategies for luxury brands that elevate brand perception, engage elite audiences, and build long-term exclusive value.",
      cta: { label: "Elevate Your Brand Presence", href: "/contact-us/" },
      iconKey: "gem",
    },
    {
      id: "real-estate",
      title: "Real Estate Marketing Solutions",
      description:
        "At RaGa Advertisers, we design result-focused real estate marketing strategies that enhance visibility, generate high-intent leads, and convert property listings into strong sales opportunities.",
      cta: { label: "Get Lead Generation Plan", href: "/contact-us/" },
      iconKey: "building",
    },
    {
      id: "healthcare",
      title: "Healthcare Marketing Solutions",
      description:
        "At RaGa Advertisers, we deliver performance-driven healthcare marketing solutions that build trust, strengthen credibility, and attract quality patients to help your brand grow effectively.",
      cta: { label: "Get Patient Growth Strategy", href: "/contact-us/" },
      iconKey: "heart-pulse",
    },
  ] satisfies readonly ServiceCardData[],
  promoVideo: {
    eyebrow: "Our Agency Video",
    heading: "Promo Video",
    youtubeUrl: "https://youtu.be/d_xJTQtVLPU?si=awajKJTPHQFYo2-y",
    ctaLabel: "Watch Promo Video on YouTube",
    backgroundImage: {
      src: "/images/hero/promo-bg.png",
      alt: "",
      width: 1600,
      height: 812,
    } satisfies ImageAsset,
  },
  techStacks: {
    heading: "TECHSTACKS",
    subheading: "Looming technologies & stacks",
    items: [
      {
        name: "Oracle",
        image: {
          src: "/images/techstacks/tech-1.png",
          alt: "Oracle logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "Python",
        image: {
          src: "/images/techstacks/tech-3.png",
          alt: "Python logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "Java",
        image: {
          src: "/images/techstacks/tech-2.png",
          alt: "Java logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "Ruby on Rails",
        image: {
          src: "/images/techstacks/tech-4.png",
          alt: "Ruby on Rails logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: ".NET",
        image: {
          src: "/images/techstacks/tech-5.png",
          alt: ".NET logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "MongoDB",
        image: {
          src: "/images/techstacks/tech-6.png",
          alt: "MongoDB logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "PHP",
        image: {
          src: "/images/techstacks/tech-7.png",
          alt: "PHP logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "Flutter",
        image: {
          src: "/images/techstacks/tech-9.png",
          alt: "Flutter logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "Swift",
        image: {
          src: "/images/techstacks/tech-10.png",
          alt: "Swift logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "WordPress",
        image: {
          src: "/images/techstacks/tech-8.png",
          alt: "WordPress logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "PostgreSQL",
        image: {
          src: "/images/techstacks/tech-17.png",
          alt: "PostgreSQL logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "Kotlin",
        image: {
          src: "/images/techstacks/tech-11.png",
          alt: "Kotlin logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "iOS",
        image: {
          src: "/images/techstacks/tech-13.png",
          alt: "Apple iOS logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "AWS",
        image: {
          src: "/images/techstacks/tech-15.png",
          alt: "Amazon Web Services logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "Firebase",
        image: {
          src: "/images/techstacks/tech-12.png",
          alt: "Firebase logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "Android",
        image: {
          src: "/images/techstacks/tech-14.png",
          alt: "Android logo",
          width: 500,
          height: 500,
        },
      },
      {
        name: "MySQL",
        image: {
          src: "/images/techstacks/tech-16.png",
          alt: "MySQL logo",
          width: 500,
          height: 500,
        },
      },
    ] satisfies readonly StackItem[],
  },
  digitalStacks: {
    heading: "Digital stacks",
    items: [
      {
        name: "ClickFunnels",
        image: {
          src: "/images/digital-stacks/clickfunnels.png",
          alt: "ClickFunnels logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Google Ads",
        image: {
          src: "/images/digital-stacks/google-ads.png",
          alt: "Google Ads logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Meta",
        image: {
          src: "/images/digital-stacks/meta.png",
          alt: "Meta logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "SEMrush",
        image: {
          src: "/images/digital-stacks/semrush.png",
          alt: "SEMrush logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Ahrefs",
        image: {
          src: "/images/digital-stacks/ahrefs.png",
          alt: "Ahrefs logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Google Analytics",
        image: {
          src: "/images/digital-stacks/google-analytics.png",
          alt: "Google Analytics logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Google Search Console",
        image: {
          src: "/images/digital-stacks/google-search-console.png",
          alt: "Google Search Console logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "YouTube",
        image: {
          src: "/images/digital-stacks/youtube.png",
          alt: "YouTube logo",
          width: 512,
          height: 512,
        },
      },
    ] satisfies readonly StackItem[],
    phoneCta: {
      label: CONTACT_CONFIG.primaryPhone,
      href: `tel:${CONTACT_CONFIG.primaryPhone}`,
    } satisfies CtaLink,
    consultationCta: {
      label: "Get Free Project Consultation",
      href: "/contact-us/",
    } satisfies CtaLink,
  },
  globalClients: {
    heading: "Our Global Clients",
    rowOne: [
      {
        name: "Link",
        image: {
          src: "/images/clients/link.png",
          alt: "Link client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "BYD",
        image: {
          src: "/images/clients/byd.png",
          alt: "BYD client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "BMW Motorrad",
        image: {
          src: "/images/clients/bmw.png",
          alt: "BMW Motorrad client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Raymond",
        image: {
          src: "/images/clients/raymond.png",
          alt: "Raymond client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Escorts Kubota",
        image: {
          src: "/images/clients/escorts-kubota.png",
          alt: "Escorts Kubota client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Rubis",
        image: {
          src: "/images/clients/rubis.png",
          alt: "Rubis client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Banco Micro Capital",
        image: {
          src: "/images/clients/banco.png",
          alt: "Banco Micro Capital client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Sagar Ratna",
        image: {
          src: "/images/clients/sagar-ratna.png",
          alt: "Sagar Ratna client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Mahindra EPC",
        image: {
          src: "/images/clients/mahindra-epc.png",
          alt: "Mahindra EPC client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Godrej Interio",
        image: {
          src: "/images/clients/godrej.png",
          alt: "Godrej Interio client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "HDFC Bank",
        image: {
          src: "/images/clients/hdfc.png",
          alt: "HDFC Bank client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "ICRA",
        image: {
          src: "/images/clients/icra.png",
          alt: "ICRA client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Jasmine Sandlas",
        image: {
          src: "/images/clients/jasmine-sandlas.png",
          alt: "Jasmine Sandlas client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Ivy Hospital",
        image: {
          src: "/images/clients/ivy-hospital.png",
          alt: "Ivy Hospital client logo",
          width: 512,
          height: 512,
        },
      },
    ] satisfies readonly ClientLogoItem[],
    rowTwo: [
      {
        name: "Cash Flow Providers",
        image: {
          src: "/images/clients/cash-flow.png",
          alt: "Cash Flow Providers client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Micro Capitals Bank",
        image: {
          src: "/images/clients/micro-capitals.png",
          alt: "Micro Capitals Bank client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "P.khurrana",
        image: {
          src: "/images/clients/p-khurrana.png",
          alt: "P.khurrana client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Patanjali Wellness",
        image: {
          src: "/images/clients/patanjali.png",
          alt: "Patanjali Wellness client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Polo Labs",
        image: {
          src: "/images/clients/polo-labs.png",
          alt: "Polo Labs client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Raga News Zone",
        image: {
          src: "/images/clients/raga-news.png",
          alt: "Raga News Zone client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Shalby Multi-Speciality Hospitals",
        image: {
          src: "/images/clients/shalby.png",
          alt: "Shalby Multi-Speciality Hospitals client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Silverfern Digital",
        image: {
          src: "/images/clients/silverfern.png",
          alt: "Silverfern Digital client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Triumph",
        image: {
          src: "/images/clients/triumph.png",
          alt: "Triumph client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Union Bank of India",
        image: {
          src: "/images/clients/union-bank.png",
          alt: "Union Bank of India client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Yield 4 Group of Companies",
        image: {
          src: "/images/clients/yield4.png",
          alt: "Yield 4 Group of Companies client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Sigma Financial Solutions Limited",
        image: {
          src: "/images/clients/sigma.png",
          alt: "Sigma Financial Solutions Limited client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "Affinity Luxury Salon",
        image: {
          src: "/images/clients/affinity.png",
          alt: "Affinity Luxury Salon client logo",
          width: 512,
          height: 512,
        },
      },
      {
        name: "UOB Global",
        image: {
          src: "/images/clients/uob-global.png",
          alt: "UOB Global client logo",
          width: 512,
          height: 512,
        },
      },
    ] satisfies readonly ClientLogoItem[],
    cta: {
      label: "Start Your Growth Journey",
      href: "/contact-us/",
    } satisfies CtaLink,
  },
  testimonials: {
    heading: "What Clients Say?",
    items: [
      {
        clientName: "Laimaa Fertility",
        quote:
          "RaGa Advertisers a creative digital agency has been instrumental in elevating our online presence and driving patient acquisition. Their comprehensive digital marketing strategies, including SEO, social media, and content marketing, have significantly improved our website traffic and lead generation. We are particularly impressed with their ability to understand our specific needs and tailor their approach accordingly. Highly recommended for healthcare providers looking to enhance their digital footprint.",
        image: {
          src: "/images/testimonials/laimaa-fertility.jpg",
          alt: "Laimaa Fertility logo",
          width: 900,
          height: 900,
        },
      },
      {
        clientName: "1HPlus Hospitals",
        quote:
          "RaGa Advertisers a creative digital agency has been a valuable partner in helping us establish a strong brand identity and reach a wider audience. Their creative team developed stunning visuals and compelling messaging that resonated with our target audience. Their offline marketing efforts, including hoardings and print advertising, have also contributed to our success. We are grateful for their expertise and dedication.",
        image: {
          src: "/images/testimonials/1hplus-hospitals.png",
          alt: "1HPlus Hospitals logo",
          width: 135,
          height: 125,
        },
      },
      {
        clientName: "IVY Hospital",
        quote:
          "RaGa Advertisers creative digital agency has been instrumental in elevating our brand image and generating valuable leads. Their creative branding solutions and effective social media marketing strategies have helped us attract a wider audience and increase customer engagement. We're truly impressed with their professionalism and dedication.",
        image: {
          src: "/images/testimonials/ivy-testimonial.png",
          alt: "IVY Hospital logo",
          width: 75,
          height: 75,
        },
      },
      {
        clientName: "Jasmine Sandlas",
        quote:
          "I'm so grateful to RaGa Advertisers creative digital agency for helping me create a stunning website. Their team was incredibly supportive and patient throughout the entire process. The website is not only visually appealing but also user-friendly, and I've already started receiving positive feedback from my fans.",
        image: {
          src: "/images/clients/jasmine-sandlas.png",
          alt: "Jasmine Sandlas logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "Mahindra Irrigations",
        quote:
          "We're thrilled with the high-quality videos produced by RaGa Advertisers. The team's expertise in 3D animations and product demonstrations has helped us explain complex concepts in a clear and concise manner. These videos have been invaluable in educating our customers and generating leads.",
        image: {
          src: "/images/clients/mahindra-epc.png",
          alt: "Mahindra Irrigations logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "Escorts Kubota",
        quote:
          "Working with Raga Advertisers has been instrumental in helping us connect with our diverse audience across India. Their regional language voiceovers—whether in Hindi, Marathi, Tamil, Telugu, or more—bring authenticity and local flavor to our campaigns. The quality, quick turnaround, and attention to detail have made them a trusted partner for us. Thanks to Raga Advertisers, our brand resonates more deeply with customers in regional markets.",
        image: {
          src: "/images/clients/escorts-kubota.png",
          alt: "Escorts Kubota logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "Sagar Ratna",
        quote:
          "Working with Raga Advertisers on our branding has been a transformative experience for Sagar Ratna. Their deep understanding of our brand’s values and their creative approach has helped us strengthen our identity and reach our target audience more effectively. The branding strategies they developed have brought a fresh and engaging perspective to our communication, making us stand out in the competitive restaurant industry. We couldn’t have asked for a better partner to elevate our brand!",
        image: {
          src: "/images/clients/sagar-ratna.png",
          alt: "Sagar Ratna logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "Affinity Salon",
        quote:
          "Raga Advertisers has been instrumental in shaping the digital presence of Affinity Salon. From our high-quality shoots to the seamless management of our social media platforms, their expertise has taken our brand to the next level. The creative direction behind the shoots, combined with their strategic social media marketing, has helped us connect with our audience on a deeper level. The results speak for themselves, and we are thrilled with the continued success of our campaigns.",
        image: {
          src: "/images/clients/affinity.png",
          alt: "Affinity Salon logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "Looks Salon",
        quote:
          "Partnering with Raga Advertisers for Looks Salon's branding and shoots has been an amazing experience. Their ability to capture the essence of our salon's services through stunning visuals and creative direction has been key in showcasing our brand’s identity. The branding strategies they've put in place have not only helped us stand out but also made our messaging more consistent and impactful. Their attention to detail and professionalism have made them an invaluable partner.",
        image: {
          src: "/images/testimonials/looks-salon.png",
          alt: "Looks Salon logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "BMW",
        quote:
          "RaGa Advertisers has been instrumental in elevating our brand image and creating visually stunning designs that resonate with our target audience. Their creative team consistently delivers high-quality work that exceeds our expectations.",
        image: {
          src: "/images/clients/bmw.png",
          alt: "BMW logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "Shalby Hospitals",
        quote:
          "RaGa Advertisers creative digital agency has been a valuable partner in promoting our brand and attracting new patients. Their creative shoots, effective social media campaigns, and strategic awareness initiatives have helped us build a strong online presence and generate more leads.",
        image: {
          src: "/images/clients/shalby.png",
          alt: "Shalby Hospitals logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "UOB Global",
        quote:
          "RaGa Advertisers creative digital agency has been instrumental in elevating our brand image and creating a strong brand identity. Their creative team has consistently delivered high-quality designs that resonate with our target audience. We are impressed with their ability to understand our specific needs and deliver exceptional results.",
        image: {
          src: "/images/clients/uob-global.png",
          alt: "UOB Global logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "Yield4Finance",
        quote:
          "RaGa Advertisers creative digital agency has helped us significantly improve our online visibility and generate more leads. Their SEO and social media marketing strategies have been particularly effective in reaching our target audience. We are grateful for their expertise and dedication.",
        image: {
          src: "/images/clients/yield4.png",
          alt: "Yield4Finance logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "ICRA",
        quote:
          "RaGa Advertisers has been a valuable partner in promoting our brand and enhancing our online presence. Their creative content and strategic approach have helped us establish ourselves as a leading credit rating agency.",
        image: {
          src: "/images/clients/icra.png",
          alt: "ICRA logo",
          width: 512,
          height: 512,
        },
      },
      {
        clientName: "Polo Labs",
        quote:
          "RaGa Advertisers has been a valuable partner in helping us establish a strong online presence and reach a wider audience. Their expertise in digital marketing, particularly in SEO and social media, has helped us increase website traffic and generate more leads. We are impressed with their professionalism and dedication to achieving our marketing goals.",
        image: {
          src: "/images/clients/polo-labs.png",
          alt: "Polo Labs logo",
          width: 512,
          height: 512,
        },
      },
    ] satisfies readonly HomepageTestimonial[],
    flaggedReferenceNote: "Satya Estate",
  },
  latestNews: {
    eyebrow: "News & Blog",
    heading: "Latest News",
    posts: [
      {
        title:
          "Why Your Website Is Not Generating Leads (and How to Redesign It to Convert)",
        date: "November 26, 2026",
        author: "Gaurav Jaitely",
        category: "Advertising",
        href: "/blogs/",
        image: {
          src: "/images/blog/blog-1.jpg",
          alt: "Why Your Website Is Not Generating Leads and How to Redesign It to Convert",
          width: 1600,
          height: 1047,
        },
      },
      {
        title: "SEO Pricing in Panchkula: How Much Should You Pay Per Month?",
        date: "November 25, 2026",
        author: "Gaurav Jaitely",
        category: "Advertising",
        href: "/blogs/",
        image: {
          src: "/images/blog/blog-2.jpg",
          alt: "SEO Pricing in Panchkula How Much Should You Pay Per Month",
          width: 1600,
          height: 1047,
        },
      },
      {
        title:
          "Why Tricity Businesses Need a Full-Service Digital Marketing Agency in 2026",
        date: "November 24, 2026",
        author: "Gaurav Jaitely",
        category: "Advertising",
        href: "/blogs/",
        image: {
          src: "/images/blog/blog-3.jpg",
          alt: "Why Tricity Businesses Need a Full-Service Digital Marketing Agency in 2026",
          width: 1600,
          height: 1047,
        },
      },
      {
        title:
          "How Real Estate and Education Businesses in Chandigarh Get 100+ Leads a Month",
        date: "November 20, 2026",
        author: "Gaurav Jaitely",
        category: "Advertising",
        href: "/blogs/",
        image: {
          src: "/images/blog/blog-4.jpg",
          alt: "How Real Estate and Education Businesses in Chandigarh Get 100+ Leads a Month",
          width: 1600,
          height: 1047,
        },
      },
      {
        title:
          "Google Business Profile Tips for Panchkula Shops, Clinics and Restaurants",
        date: "November 19, 2026",
        author: "Gaurav Jaitely",
        category: "Advertising",
        href: "/blogs/",
        image: {
          src: "/images/blog/blog-5.jpg",
          alt: "Google Business Profile Tips for Panchkula Shops Clinics and Restaurants",
          width: 1600,
          height: 1047,
        },
      },
      {
        title: "In-House Team vs Digital Marketing Agency: Which Saves More?",
        date: "November 17, 2026",
        author: "Gaurav Jaitely",
        category: "Advertising",
        href: "/blogs/",
        image: {
          src: "/images/blog/blog-6.jpg",
          alt: "In-House Team vs Digital Marketing Agency Which Saves More",
          width: 1600,
          height: 1047,
        },
      },
    ] satisfies readonly BlogPreviewItem[],
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "What services does RaGa Advertisers offer?",
        answer:
          "RaGa Advertisers offers a comprehensive range of digital marketing services, including:",
        serviceChips: [
          {
            label: "Search Engine Optimization (SEO)",
            href: "/seo-services-panchkula/",
          },
          {
            label: "Pay-Per-Click (PPC) Advertising",
            href: "/lead-generation-services-in-panchkula/",
          },
          { label: "ERP" },
          { label: "CRM" },
          {
            label: "Social Media Marketing",
            href: "/digital-marketing-company-in-panchkula/",
          },
          { label: "Content Marketing" },
          { label: "Email Marketing" },
          { label: "FINTECH" },
          { label: "HRM" },
          {
            label: "Web Design and Development",
            href: "/webdevelopment-services-in-panchkula/",
          },
          {
            label: "Brand Consulting",
            href: "/brand-consulting-company-panchkula/",
          },
          { label: "Public Relations" },
          { label: "Creative Services" },
          { label: "UI/UX" },
          { label: "Mobile Applications" },
          {
            label: "Video Production",
            href: "/photography-service-in-panchkula/",
          },
          { label: "IT Services", href: "/service/" },
        ],
      },
      {
        question: "How can RaGa Advertisers help my business grow?",
        answer:
          "RaGa Advertisers can help your business grow by: Increasing your online visibility, generating more leads and sales, building brand awareness, improving your return on investment (ROI), and enhancing your customer experience.",
      },
      {
        question: "What is the cost of your services?",
        answer:
          "The cost of our services varies depending on the specific needs of your business. We offer flexible pricing plans to suit different budgets. Please contact us for a customised quote.",
      },
      {
        question: "How long does it take to see results from your services?",
        answer:
          "The time it takes to see results varies depending on the specific services you choose and the complexity of your project. However, we strive to deliver results as quickly as possible.",
      },
      {
        question: "Do you offer any guarantees?",
        answer:
          "While we cannot guarantee specific results, we are confident in our ability to deliver high-quality services and achieve your marketing goals. We work closely with our clients to ensure that their campaigns are successful.",
      },
      {
        question: "How can I get in touch with you?",
        answer:
          "You can contact us by phone, email, or through our website. We are happy to answer any questions you may have.",
      },
      {
        question: "How does Raga Solutions ensure the quality of its services?",
        answer:
          "We uphold a rigorous quality assurance process, using industry best practices and continuous testing to ensure all solutions meet the highest standards. Our team of experts works diligently to deliver exceptional results, ensuring your satisfaction every time.",
      },
      {
        question: "Can Raga Solutions help with international projects?",
        answer:
          "Absolutely! With our global presence and experience, we are equipped to handle projects of any size and complexity across multiple regions. We work closely with international clients, providing solutions that cater to diverse markets and cultures.",
      },
      {
        question:
          "How does Raga Solutions communicate with clients during a project?",
        answer:
          "We prioritise transparency and communication. You’ll receive regular updates, detailed reports, and access to a dedicated project manager who will keep you informed throughout the project. We ensure a smooth collaboration through clear, consistent, and timely communication.",
      },
      {
        question:
          "What makes Raga Solutions different from other IT and digital marketing companies?",
        answer:
          "At Raga Solutions, we focus on building long-term relationships based on trust, transparency, and quality. We take a personalised approach to every project, ensuring solutions are tailored to your business goals. Our commitment to excellence sets us apart from the competition.",
      },
    ] satisfies readonly HomepageFaqItem[],
  },
  letsTalk: {
    eyebrow: "We develop digital future",
    headingLine1: "Let's",
    headingLine2: "Talk?",
    phoneCta: {
      label: CONTACT_CONFIG.primaryPhone,
      href: `tel:${CONTACT_CONFIG.primaryPhone}`,
    } satisfies CtaLink,
    enquiryCta: {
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
  offices: {
    heading: "Our Global Offices",
    visibleOnAllViewports: LAYOUT_FLAGS.showGlobalOfficesOnAllViewports,
    items: [
      {
        country: "INDIA",
        code: "IN",
        address: "Haryana: SCO 81, Sector-12, Panchkula-134112, India",
        flag: {
          src: "/images/flags/india.png",
          alt: "India flag",
          width: 260,
          height: 130,
        },
      },
      {
        country: "UAE",
        code: "AE",
        address: "Suite 2903 & 2902, The Prism Tower, Business Bay, Dubai, UAE",
        flag: {
          src: "/images/flags/uae.png",
          alt: "United Arab Emirates flag",
          width: 260,
          height: 130,
        },
      },
      {
        country: "UK",
        code: "GB",
        address: "Unit 67 Level 37 One Canada Square, Canary Wharf, London, UK",
        flag: {
          src: "/images/flags/uk.png",
          alt: "United Kingdom flag",
          width: 260,
          height: 130,
        },
      },
      {
        country: "SPAIN",
        code: "ES",
        address:
          "Paseo de Chil 313, Edificio Vigo, (35010) Las Palmas de Gran Canaria",
        flag: {
          src: "/images/flags/spain.png",
          alt: "Spain flag",
          width: 260,
          height: 130,
        },
      },
      {
        country: "ZAMBIA",
        code: "ZM",
        address:
          "Corporate Park, Block 4, Stand No. 20849, Alick Nkhata Road Lusaka, Zambia",
        flag: {
          src: "/images/flags/zambia.png",
          alt: "Zambia flag",
          width: 260,
          height: 130,
        },
      },
      {
        country: "TANZANIA",
        code: "TZ",
        address:
          "Office No.1003/2, 10th Floor, Block Number B, Ward Kisutu, Tanzania",
        flag: {
          src: "/images/flags/tanzania.png",
          alt: "Tanzania flag",
          width: 260,
          height: 130,
        },
      },
    ] satisfies readonly HomepageOfficeItem[],
  },
} as const;
