export interface MegaMenuLink {
  label: string;
  subclass?: string;
  href: string;
}

export interface MegaMenuCategory {
  title: string;
  description: string;
  href: string;
  items: MegaMenuLink[];
}

export const siteConfig = {
  name: "Immi Way Migration Services",
  shortName: "Immi Way",
  domain: "immiway.com.au",
  url: "https://immiway.com.au",
  description:
    "Australian migration advice and visa assistance by Registered Migration Agent Sandip Patel (MARN 2619660), based in Heathwood, Queensland.",
  agent: {
    name: "Sandip Patel",
    role: "Registered Migration Agent",
    marn: "2619660",
    omaraRegisterUrl:
      "https://www.mara.gov.au/search-the-register-of-migration-agents",
    omaraCodeUrl:
      "https://www.mara.gov.au/tools-for-registered-agents/code-of-conduct",
  },
  contact: {
    email: "info@immiway.com.au",
    phone: "0469 744 524",
    phoneLink: "tel:+61469744524",
    whatsapp: "https://wa.me/61469744524",
    address: "9 Empress Close, Heathwood QLD 4110, Australia",
    shortAddress: "Heathwood QLD 4110, Australia",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Visa Services", href: "/services", hasMegaMenu: true },
    { label: "Skills Assessment", href: "/skills-assessment" },
    { label: "Contact", href: "/contact" },
  ],
  visaMegaMenu: [
    {
      title: "Skilled Migration",
      description: "Points-tested and regional skilled pathways.",
      href: "/services#skilled",
      items: [
        {
          label: "Skilled Independent",
          subclass: "189",
          href: "/services/skilled-independent-189",
        },
        {
          label: "Skilled Nominated",
          subclass: "190",
          href: "/services/skilled-nominated-190",
        },
        {
          label: "Skilled Work Regional",
          subclass: "491",
          href: "/services/skilled-work-regional-491",
        },
        {
          label: "Permanent Residence (Skilled Regional)",
          subclass: "191",
          href: "/services/skilled-regional-191",
        },
      ],
    },
    {
      title: "Employer Sponsored",
      description: "Work visas backed by an approved Australian employer.",
      href: "/services#employer-sponsored",
      items: [
        {
          label: "Skills in Demand",
          subclass: "482",
          href: "/services/skills-in-demand-482",
        },
        {
          label: "Employer Nomination Scheme",
          subclass: "186",
          href: "/services/employer-nomination-186",
        },
        {
          label: "Skilled Employer Sponsored Regional",
          subclass: "494",
          href: "/services/employer-sponsored-regional-494",
        },
        {
          label: "Training Visa",
          subclass: "407",
          href: "/services/training-visa-407",
        },
      ],
    },
    {
      title: "Student & Graduate",
      description: "Study in Australia and post-study work pathways.",
      href: "/services#student-graduate",
      items: [
        {
          label: "Student Visa",
          subclass: "500",
          href: "/services/student-visa-500",
        },
        {
          label: "Temporary Graduate",
          subclass: "485",
          href: "/services/temporary-graduate-485",
        },
        {
          label: "Trade Courses",
          href: "/trade-courses",
        },
        {
          label: "Skills Assessment",
          href: "/skills-assessment",
        },
      ],
    },
    {
      title: "Family, Visitor & Reviews",
      description: "Family reunion, visitor visas, and tribunal matters.",
      href: "/services#family-visitor-reviews",
      items: [
        {
          label: "Partner Visa (Onshore)",
          subclass: "820/801",
          href: "/services/partner-visa-820-801",
        },
        {
          label: "Partner Visa (Offshore)",
          subclass: "309/100",
          href: "/services/partner-visa-309-100",
        },
        {
          label: "Parent Visas",
          href: "/services/parent-visas",
        },
        {
          label: "Child Visas",
          href: "/services/child-visas",
        },
        {
          label: "Visitor Visa",
          subclass: "600",
          href: "/services/visitor-visa-600",
        },
        {
          label: "ART Appeals",
          href: "/services/art-appeals",
        },
        {
          label: "NOICC Responses",
          href: "/services/noicc-responses",
        },
      ],
    },
  ] satisfies MegaMenuCategory[],
  footerServices: [
    { label: "Skilled Visas (189, 190, 491, 191)", href: "/services#skilled" },
    {
      label: "Employer Sponsored (482, 186, 494, 407)",
      href: "/services#employer-sponsored",
    },
    { label: "Student & Graduate (500, 485)", href: "/services#student-graduate" },
    { label: "Partner, Parent & Child Visas", href: "/services#family" },
    { label: "Visitor Visa (Subclass 600)", href: "/services/visitor-visa-600" },
    { label: "ART Appeals & NOICC Responses", href: "/services/art-appeals" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Sandip Patel", href: "/about" },
    { label: "All Visa Services", href: "/services" },
    { label: "Trade Courses", href: "/trade-courses" },
    { label: "Skills Assessment", href: "/skills-assessment" },
    { label: "Contact & Enquiry", href: "/contact" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "OMARA Code of Conduct", href: "/code-of-conduct" },
  ],
  disclaimer:
    "General information only: Content on this website is general information and does not constitute migration advice. Australian migration laws and policy settings change regularly. Please book a consultation with a Registered Migration Agent for advice tailored to your circumstances.",
} as const;
