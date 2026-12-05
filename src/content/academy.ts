import type { HomepageFaqItem } from "@/content/home";
import { SITE_URL } from "@/lib/constants";
import type { ImageAsset } from "@/types/content";

export interface AcademyPillarItem {
  title: string;
  description: string;
}

export interface AcademyCourseItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  relatedLink?: {
    label: string;
    href: string;
  };
}

export interface AcademyAudienceItem {
  title: string;
  description: string;
}

export interface AcademyCareerPathItem {
  role: string;
  description: string;
}

export const academySeo = {
  title: "Digital Marketing Academy in Panchkula | RaGa Academy",
  description:
    "Join RaGa Academy, a digital marketing academy in Panchkula offering practical training in SEO, social media marketing, content marketing and analytics.",
  canonicalPath: "/academy/",
  ogImage: {
    url: `${SITE_URL}/wp-content/uploads/2024/10/Academy-Page-Banner.jpg`,
    width: 1600,
    height: 523,
    alt: "Digital marketing training at RaGa Academy in Panchkula.",
  },
} as const;

export const academySchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/academy/#webpage`,
      url: `${SITE_URL}/academy/`,
      name: academySeo.title,
      description: academySeo.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/academy/#breadcrumb`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/academy/#primaryimage`,
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/academy/#primaryimage`,
      inLanguage: "en-US",
      url: `${SITE_URL}/images/academy/academy-page-banner.jpg`,
      contentUrl: `${SITE_URL}/images/academy/academy-page-banner.jpg`,
      width: 1600,
      height: 523,
      caption: "Digital marketing training at RaGa Academy in Panchkula.",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/academy/#breadcrumb`,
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
          name: "Academy",
          item: `${SITE_URL}/academy/`,
        },
      ],
    },
  ],
};

export interface AcademyContent {
  hero: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    breadcrumbHomeLabel: string;
    breadcrumbCurrentLabel: string;
    enquiryCtaLabel: string;
    enquiryCtaHref: string;
  };
  banner: {
    image: ImageAsset;
    caption: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
    links: readonly { label: string; href: string }[];
  };
  whyChoose: {
    heading: string;
    intro: string;
    pillars: readonly AcademyPillarItem[];
  };
  courses: {
    heading: string;
    intro: string;
    availabilityNote: string;
    items: readonly AcademyCourseItem[];
  };
  audiences: {
    heading: string;
    intro: string;
    items: readonly AcademyAudienceItem[];
  };
  practicalTraining: {
    heading: string;
    lead: string;
    body: string;
    points: readonly string[];
    scopeNote: string;
    relatedLinks: readonly { label: string; href: string }[];
  };
  careerOpportunities: {
    heading: string;
    intro: string;
    supportCardTitle: string;
    supportCardBody: string;
    pathsLabel: string;
    paths: readonly AcademyCareerPathItem[];
    disclaimer: string;
  };
  faq: {
    heading: string;
    items: readonly HomepageFaqItem[];
  };
  enrol: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
}

export const academyContent: AcademyContent = {
  hero: {
    eyebrow: "RaGa Academy",
    heading: "Digital Marketing Academy in Panchkula",
    subtitle:
      "Practical digital marketing training in SEO, social media marketing, content marketing, and analytics for learners across Panchkula and Chandigarh.",
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrentLabel: "Academy",
    enquiryCtaLabel: "Enquire About Admission",
    enquiryCtaHref: "/contact-us/",
  },
  banner: {
    image: {
      src: "/images/academy/academy-page-banner.jpg",
      alt: "Digital marketing training at RaGa Academy in Panchkula.",
      width: 1600,
      height: 523,
    },
    caption:
      "Launch your digital marketing learning journey with practical guidance from the RaGa team in Panchkula.",
  },
  about: {
    eyebrow: "Practical Skill Development",
    heading: "About RaGa Academy",
    paragraphs: [
      "RaGa Academy is the training division of Raga Advertisers, a digital marketing academy in Panchkula built to bridge classroom theory with day-to-day digital marketing practice.",
      "Aspiring marketers from Panchkula, Chandigarh, and nearby Tricity areas can build foundational competence across digital marketing strategy, search engine optimization (SEO), social media marketing, content marketing, and performance analytics.",
      "Because batch schedules, fee details, and course formats may be updated periodically, interested learners are encouraged to connect with our team directly before enrolling.",
    ],
    links: [
      {
        label: "Explore Our Agency Services",
        href: "/service/",
      },
      {
        label: "Digital Marketing in Panchkula",
        href: "/digital-marketing-company-in-panchkula/",
      },
    ],
  },
  whyChoose: {
    heading: "Why Choose RaGa Academy?",
    intro:
      "Structured learning pillars designed to support learners as they build core marketing knowledge.",
    pillars: [
      {
        title: "Expert-Led Instruction",
        description:
          "Learn from experienced professionals who are passionate about digital marketing and committed to your success.",
      },
      {
        title: "Industry-Relevant Curriculum",
        description:
          "Our courses cover relevant digital marketing concepts and strategies to help you build practical capabilities.",
      },
      {
        title: "Hands-On Practical Learning",
        description:
          "We believe in practical application through interactive exercises and structured projects to reinforce your learning.",
      },
      {
        title: "Flexible Learning Options",
        description:
          "Discuss schedule preferences and available learning formats with our team when making your admission enquiry.",
      },
      {
        title: "Career Support",
        description:
          "We provide career guidance, resume assistance, and interview preparation resources as you plan your next career step.",
      },
    ],
  },
  courses: {
    heading: "Digital Marketing Courses Offered",
    intro:
      "Focused training tracks covering core digital marketing channels, search optimization, social media, and content strategy.",
    availabilityNote:
      "Course durations, batch formats, fee structures, and certification availability are shared directly upon enquiry.",
    items: [
      {
        id: "fundamentals",
        title: "Digital Marketing Fundamentals",
        description:
          "Build a strong foundation in digital channels, website visibility basics, campaign planning concepts, and analytics fundamentals for beginners in Panchkula and Chandigarh.",
        ctaLabel: "Enquire for Syllabus",
        ctaHref: "/contact-us/",
        relatedLink: {
          label: "Digital Marketing Agency Practice",
          href: "/digital-marketing-company-in-panchkula/",
        },
      },
      {
        id: "seo",
        title: "Search Engine Optimization (SEO)",
        description:
          "Understand how search engines crawl, index, and rank websites, covering on-page structure, keyword research principles, and organic visibility tracking.",
        ctaLabel: "Enquire for SEO Course",
        ctaHref: "/contact-us/",
        relatedLink: {
          label: "See SEO Services in Panchkula",
          href: "/seo-services-panchkula/",
        },
      },
      {
        id: "smm",
        title: "Social Media Marketing",
        description:
          "Learn practical social media planning, audience communication workflows, content publishing discipline, and campaign performance review across major social channels.",
        ctaLabel: "Enquire for Details",
        ctaHref: "/contact-us/",
      },
      {
        id: "content",
        title: "Content Marketing Specialisation",
        description:
          "Develop structured skills in digital copy planning, audience-centric messaging, editorial consistency, and aligning website content with marketing objectives.",
        ctaLabel: "Enquire for Details",
        ctaHref: "/contact-us/",
      },
    ],
  },
  audiences: {
    heading: "Who Can Join Our Digital Marketing Courses?",
    intro:
      "Our courses in Panchkula are suited to motivated learners across academic, professional, and entrepreneurial backgrounds—including learners travelling from Chandigarh.",
    items: [
      {
        title: "Students",
        description:
          "College students looking to pair formal education with practical digital marketing concepts early on.",
      },
      {
        title: "Fresh Graduates",
        description:
          "Recent graduates seeking structured foundational knowledge before applying for digital marketing roles.",
      },
      {
        title: "Working Professionals",
        description:
          "Professionals aiming to expand their understanding of SEO, content, social media, and analytics for workplace growth.",
      },
      {
        title: "Business Owners",
        description:
          "Founders and business managers wanting clearer judgment over website visibility, online campaigns, and marketing teams.",
      },
      {
        title: "Aspiring Freelancers",
        description:
          "Independent learners preparing to build digital marketing literacy for future client or project work.",
      },
    ],
  },
  practicalTraining: {
    heading: "Practical Training and Live Projects",
    lead: "Our projects are hand-selected to make practical learning exercises accessible to aspiring digital marketing professionals.",
    body: "Effective digital marketing training goes beyond reading definitions. Learners work through structured practical exercises covering search optimization concepts, content structuring, analytics interpretation, and website readiness.",
    points: [
      "Guided practical assignments focused on real marketing workflows",
      "Exposure to how SEO, web structure, and digital marketing channels connect",
      "Hands-on familiarity with reading website metrics and campaign reports",
    ],
    scopeNote:
      "Specific assignment scope and whether active campaign walkthroughs are included are confirmed at admission based on your chosen course and active batch.",
    relatedLinks: [
      {
        label: "Explore SEO Services",
        href: "/seo-services-panchkula/",
      },
      {
        label: "Web Development Services",
        href: "/webdevelopment-services-in-panchkula/",
      },
      {
        label: "View All Agency Services",
        href: "/service/",
      },
    ],
  },
  careerOpportunities: {
    heading: "Career Opportunities After Digital Marketing Training",
    intro:
      "Practical digital marketing skills prepare learners to pursue diverse junior and specialist paths across agencies, startups, and in-house marketing teams.",
    supportCardTitle: "Career Support Services",
    supportCardBody:
      "Get personalized career guidance, resume writing assistance, and interview preparation tips to help you prepare confidently for job applications or freelance planning.",
    pathsLabel: "Possible career paths learners may explore include:",
    paths: [
      {
        role: "SEO Executive",
        description:
          "Supports keyword research, on-page updates, technical checks, and organic search reporting.",
      },
      {
        role: "Digital Marketing Executive",
        description:
          "Coordinates multi-channel campaigns, content calendars, analytics checks, and lead-focused initiatives.",
      },
      {
        role: "Social Media Executive",
        description:
          "Plans social content calendars, manages brand publishing workflows, and tracks audience engagement.",
      },
      {
        role: "Content Marketing Executive",
        description:
          "Drafts website copy, blog articles, and campaign messaging aligned with search and brand goals.",
      },
      {
        role: "PPC Executive",
        description:
          "Assists with paid search and social campaign setup, keyword targeting concepts, and budget monitoring.",
      },
    ],
    disclaimer:
      "Note: Job roles listed above represent common industry career directions for digital marketing learners. Completion of a course does not constitute a guarantee of job placement or specific employment outcomes.",
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "What digital marketing courses does RaGa Academy offer in Panchkula?",
        answer:
          "RaGa Academy offers structured training in Digital Marketing Fundamentals, Search Engine Optimization (SEO), Social Media Marketing, and Content Marketing Specialisation, alongside practical exposure to digital analytics.",
        serviceChips: [
          {
            label: "Search Engine Optimization (SEO)",
            href: "/seo-services-panchkula/",
          },
          {
            label: "Digital Marketing Fundamentals",
            href: "/digital-marketing-company-in-panchkula/",
          },
          {
            label: "Social Media Marketing",
          },
          {
            label: "Content Marketing Specialisation",
          },
          {
            label: "Web Readiness Context",
            href: "/webdevelopment-services-in-panchkula/",
          },
          {
            label: "Agency Services",
            href: "/service/",
          },
        ],
      },
      {
        question: "Who can join digital marketing training at RaGa Academy?",
        answer:
          "Courses are suitable for students, fresh graduates, working professionals, business owners, and aspiring freelancers in Panchkula, Chandigarh, and neighbouring areas looking to build practical marketing skills.",
      },
      {
        question: "Does the training include practical exercises and projects?",
        answer:
          "Yes, training emphasises interactive exercises and hand-selected practical projects. Exact assignment scope and active campaign walkthrough details depend on the enrolled course and current batch schedule.",
      },
      {
        question: "How can I check course fees, duration, batch timings, or certification details?",
        answer:
          "Please reach out through our Contact Us page to confirm current course fees, program duration, training format options, upcoming batch dates, and certification availability.",
        serviceChips: [
          {
            label: "Go to Contact Us",
            href: "/contact-us/",
          },
        ],
      },
      {
        question: "What career opportunities can learners explore after completing training?",
        answer:
          "Alongside resume writing guidance and interview preparation tips, learners often explore entry-level roles such as SEO Executive, Digital Marketing Executive, Social Media Executive, Content Marketing Executive, or PPC Executive. Employment outcomes depend on individual readiness and market hiring.",
      },
      {
        question: "Is the Academy accessible for learners from Chandigarh?",
        answer:
          "Yes. RaGa Academy is based in Panchkula and welcomes enquiries from learners across Panchkula, Chandigarh, and neighbouring areas. Contact our team via Contact Us to confirm current class formats and schedule availability.",
      },
    ],
  },
  enrol: {
    eyebrow: "Start Learning Today",
    heading: "Enrol at RaGa Academy",
    description:
      "Have questions about Digital Marketing Fundamentals, SEO, Social Media Marketing, Content Marketing, or upcoming batches in Panchkula? Connect with our team for guidance.",
    primaryCtaLabel: "Enquire via Contact Us",
    primaryCtaHref: "/contact-us/",
    secondaryCtaLabel: "Explore Agency Services",
    secondaryCtaHref: "/service/",
  },
};
