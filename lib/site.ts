/**
 * Sitewide copy and navigation.
 * Everything a founder might want to reword lives in /lib, never in JSX.
 */

export const site = {
  name: "Kratya",
  legalName: "Kratya AI",
  tagline: "Kratya means the action that ought to be done.",
  city: "Gurugram, India",
  email: "cvsai@kratya.ai",
  careersEmail: "careers@kratya.ai",
  linkedin: "https://www.linkedin.com/company/kratya",
  description:
    "Kratya combines AI, expert agents and continuous quality control into one CX operation — so customers get fast answers, and you stay accountable for the outcome.",
};

export const nav = [
  { label: "Products", href: "/products" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Outcomes", href: "/#outcomes" },
  { label: "Performance BPO", href: "/performance-bpo" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

export const primaryCta = "See Kratya in action";

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Products", href: "/products" },
      { label: "Performance BPO", href: "/performance-bpo" },
      { label: "Outcomes", href: "/#outcomes" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: `mailto:${site.email}` },
    ],
  },
  {
    title: "Social",
    links: [{ label: "LinkedIn", href: site.linkedin }],
  },
];

/** Section 4.13 — plain reassurance, no spectacle. */
export const trustPoints = [
  { label: "DPDP-aligned", note: "Built around India's data protection rules." },
  { label: "TRAI 160-series ready", note: "Outbound voice on the correct numbering series." },
  { label: "SOC 2 Type II in progress", note: "Underway. We will not claim it before it is done." },
];
