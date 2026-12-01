export const SITE_URL = "https://ragaadvertisers.com";
export const SITE_NAME = "Raga Advertisers";

export const CONTACT_CONFIG = {
  primaryPhone: "+91-9115591312",
  floatingWidgetPhone: "+91-9878979111",
  whatsappNumber: "919878979111",
  email: "info@ragaadvertisers.com",
} as const;

export const LAYOUT_FLAGS = {
  showGlobalOfficesOnAllViewports: true,
} as const;

export const APPROVED_PHASE_1_ROUTES = [
  "/",
  "/about-us/",
  "/service/",
  "/academy/",
  "/ppc-packages/",
  "/website-development-packages/",
  "/seo-packages/",
  "/digital-marketing-packages/",
  "/blogs/",
  "/contact-us/",
  "/photography-service-in-panchkula/",
  "/brand-consulting-company-panchkula/",
  "/digital-marketing-company-in-panchkula/",
  "/lead-generation-services-in-panchkula/",
  "/seo-services-panchkula/",
  "/webdevelopment-services-in-panchkula/",
] as const;

export type ApprovedRoute = (typeof APPROVED_PHASE_1_ROUTES)[number];
