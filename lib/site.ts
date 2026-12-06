/** Single source of truth for company details used on every legal page. */
export const company = {
  legalName: "Qunosis Solutions LLP",
  shortName: "Qunosis",
  website: "https://www.qunosis.com",
  email: "mail@qunosis.com",
  city: "Surat",
  state: "Gujarat",
  country: "India",
  businessType: "Software Development and SaaS Solutions",
  llpin: "ADB-1884",
  registeredOffice: "PL-18, Rameshvar Villa V-1, Near Ananta Homes, Kholwad, Kamrej, Surat, Gujarat – 394190, India.",
  postalCode: "394190",
  grievanceOfficerName: "Keval Chauhan",
  grievanceOfficerEmail: "keval@qunosis.com",
} as const;

export const SITE_URL = "https://www.qunosis.com";

/** Shown at the top of every legal page. Update whenever the content changes. */
export const LAST_UPDATED = "7 December 2026";
export const LAST_UPDATED_ISO = "2026-12-07";

export const DELETION_MAILTO = `mailto:${company.email}?subject=Data%20Deletion%20Request`;

/** The only three public content routes on this site. */
export const legalPages = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/data-deletion", label: "Data Deletion" },
] as const;

export const socials = {
  linkedin: "https://www.linkedin.com/company/qunosis-solutions/",
  instagram: "https://www.instagram.com/qunosis.solutions",
} as const;
