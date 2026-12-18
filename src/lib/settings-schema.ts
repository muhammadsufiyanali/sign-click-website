// Every editable site setting lives here. Add a field and it automatically
// appears in Admin → Site Settings and becomes available as settings.<key>.
export type FieldType = "text" | "textarea" | "image" | "email" | "tel" | "url" | "boolean" | "color";

export type SettingField = {
  key: string;
  label: string;
  type: FieldType;
  default: string;
  help?: string;
};

export type SettingGroup = { id: string; title: string; description?: string; fields: SettingField[] };

export const SETTINGS_SCHEMA: SettingGroup[] = [
  {
    id: "brand",
    title: "Brand & Logo",
    description: "Company name, logo and favicon shown across the website.",
    fields: [
      { key: "siteName", label: "Company name", type: "text", default: "Sign Click Graphix" },
      { key: "tagline", label: "Tagline", type: "text", default: "Printing • Branding • Signage" },
      { key: "logo", label: "Logo (for light backgrounds)", type: "image", default: "/images/brand/logo.png", help: "Used in the header. Transparent PNG works best." },
      { key: "logoDark", label: "Logo (for dark backgrounds)", type: "image", default: "/images/brand/logo-white.png", help: "Used in the footer and dark sections." },
      { key: "favicon", label: "Favicon / browser icon", type: "image", default: "/images/brand/icon.png", help: "Square image, at least 192×192." },
    ],
  },
  {
    id: "contact",
    title: "Contact Details",
    description: "Phone numbers, WhatsApp and email used everywhere on the site.",
    fields: [
      { key: "phone", label: "Primary phone", type: "tel", default: "0308-3880448" },
      { key: "phone2", label: "Secondary phone (optional)", type: "tel", default: "" },
      { key: "whatsapp", label: "WhatsApp number (international format)", type: "tel", default: "923083880448", help: "Digits only with country code, e.g. 923083880448" },
      { key: "whatsappMessage", label: "Default WhatsApp message", type: "textarea", default: "Hello Sign Click Graphix, I would like a quotation for…" },
      { key: "showWhatsapp", label: "Show floating WhatsApp button", type: "boolean", default: "true" },
      { key: "email", label: "Primary email", type: "email", default: "signclickgraphix@gmail.com" },
      { key: "email2", label: "Secondary email (optional)", type: "email", default: "" },
      { key: "notifyEmail", label: "Send new enquiries to (email)", type: "email", default: "signclickgraphix@gmail.com", help: "Requires SMTP settings on the server. Enquiries are always saved in the admin panel." },
      { key: "businessHours", label: "Business hours", type: "text", default: "Mon – Sat: 10:00 AM – 7:00 PM" },
    ],
  },
  {
    id: "locations",
    title: "Locations & Map",
    description: "Addresses and Google Map locations. For the map, enter an address or exact coordinates like 24.8380,67.1390",
    fields: [
      { key: "officeTitle", label: "Office title", type: "text", default: "Corporate Office & Production Facility" },
      { key: "officeAddress", label: "Office address", type: "textarea", default: "Plot No. 33/A, Block-D, Sector 31-D, Gate No. 5, P&T Cooperative Housing Society, Korangi, Karachi, Pakistan." },
      { key: "officeMap", label: "Office map location (address or lat,lng)", type: "text", default: "P&T Cooperative Housing Society, Sector 31-D, Korangi, Karachi" },
      { key: "outletTitle", label: "Second location title", type: "text", default: "Retail Outlet – Urdu Bazaar" },
      { key: "outletAddress", label: "Second location address (leave empty to hide)", type: "textarea", default: "Shop G-37, Rooman Building, Robson Road, Near Sobhraj Hospital, Karachi." },
      { key: "outletMap", label: "Second location map (address or lat,lng)", type: "text", default: "Rooman Building, Robson Road, Urdu Bazaar, Karachi" },
    ],
  },
  {
    id: "social",
    title: "Social Media",
    description: "Leave a field empty to hide that icon.",
    fields: [
      { key: "facebook", label: "Facebook URL", type: "url", default: "" },
      { key: "instagram", label: "Instagram URL", type: "url", default: "" },
      { key: "linkedin", label: "LinkedIn URL", type: "url", default: "" },
      { key: "tiktok", label: "TikTok URL", type: "url", default: "" },
      { key: "youtube", label: "YouTube URL", type: "url", default: "" },
    ],
  },
  {
    id: "home",
    title: "Homepage Content",
    fields: [
      { key: "introTitle", label: "Intro heading", type: "text", default: "Built on experience. Driven by quality." },
      { key: "introText", label: "Intro text", type: "textarea", default: "Backed by 18 years of professional industry experience, Sign Click Graphix delivers integrated printing, branding and signage solutions through modern technology and in-house production capabilities — from concept and design to fabrication and installation." },
      { key: "stat1Value", label: "Stat 1 value", type: "text", default: "18+" },
      { key: "stat1Label", label: "Stat 1 label", type: "text", default: "Years of Industry Experience" },
      { key: "stat2Value", label: "Stat 2 value", type: "text", default: "8" },
      { key: "stat2Label", label: "Stat 2 label", type: "text", default: "Core Services Under One Roof" },
      { key: "stat3Value", label: "Stat 3 value", type: "text", default: "2" },
      { key: "stat3Label", label: "Stat 3 label", type: "text", default: "Locations in Karachi" },
      { key: "stat4Value", label: "Stat 4 value", type: "text", default: "100%" },
      { key: "stat4Label", label: "Stat 4 label", type: "text", default: "In-house Design & Production" },
      { key: "whyItems", label: "Why choose us (one per line: Title | Text)", type: "textarea", default: "18 Years of Experience | Professional industry experience across printing, branding and signage.\nQuality Assurance | Premium materials and careful quality checks throughout production.\nTimely Delivery | Efficient workflows and coordinated project execution.\nModern Machinery | In-house printing, cutting and fabrication capabilities.\nIn-house Design | Creative and customized solutions tailored to your brand.\nProfessional Installation | Skilled teams for on-site implementation and finishing.\nAfter-sales Support | Continued assistance beyond project completion.\nCustomer Satisfaction | Reliable service with attention to client requirements." },
      { key: "ctaTitle", label: "Call-to-action heading", type: "text", default: "Let’s build your brand together." },
      { key: "ctaText", label: "Call-to-action text", type: "textarea", default: "Tell us about your project and get a detailed quotation from our team — usually within one working day." },
    ],
  },
  {
    id: "about",
    title: "About Page",
    fields: [
      { key: "aboutText", label: "Company overview", type: "textarea", default: "Backed by 18 years of professional industry experience across various organizations, our business journey began in 2019 with a retail outlet in Urdu Bazaar, Karachi.\n\nIn July 2026, Sign Click Graphix was established, followed by formal registration and expansion into a dedicated production facility in Korangi. We deliver integrated printing, branding and signage solutions through modern technology and in-house production capabilities." },
      { key: "aboutImage", label: "About image", type: "image", default: "/images/projects/scg-3d-reception-logo.jpg" },
      { key: "vision", label: "Vision", type: "textarea", default: "To become a trusted name in printing, branding and signage solutions through innovation, quality and reliability." },
      { key: "mission", label: "Mission", type: "textarea", default: "To deliver creative, high-quality and cost-effective solutions that enhance our clients’ brand presence." },
      { key: "values", label: "Core values (one per line)", type: "textarea", default: "Quality & Excellence\nCreativity & Innovation\nIntegrity & Commitment\nCustomer Satisfaction\nTimely Delivery" },
      { key: "milestones", label: "Milestones (one per line: Year | Title | Text)", type: "textarea", default: "18 Years | Industry Experience | Professional experience across printing, branding and signage organizations.\n2019 | Retail Operations | Our journey began with a retail outlet in Urdu Bazaar, Karachi.\n2026 | Registration & Expansion | Sign Click Graphix established with a dedicated production facility in Korangi." },
    ],
  },
  {
    id: "other",
    title: "Other Text",
    fields: [
      { key: "clientsNote", label: "Clients page note", type: "textarea", default: "Brand references include direct engagements, agency collaborations and prior industry experience." },
      { key: "portfolioNote", label: "Portfolio note", type: "textarea", default: "Portfolio includes prior industry and agency experience." },
      { key: "footerText", label: "Footer about text", type: "textarea", default: "Integrated printing, branding and signage solutions — designed, produced and installed in-house in Karachi." },
      { key: "announcement", label: "Top announcement bar (leave empty to hide)", type: "text", default: "" },
    ],
  },
  {
    id: "seo",
    title: "SEO & Google",
    description: "How the website appears on Google and when shared on social media.",
    fields: [
      { key: "seoTitle", label: "Homepage SEO title", type: "text", default: "Sign Click Graphix | Signage, Digital Printing & Branding in Karachi" },
      { key: "seoDescription", label: "Homepage meta description", type: "textarea", default: "Sign Click Graphix — premium signage, 3D illuminated letters, digital printing, ACM cladding, corporate branding, acrylic fabrication and professional installation in Karachi, Pakistan." },
      { key: "seoKeywords", label: "Keywords (comma separated)", type: "textarea", default: "signage company Karachi, sign board Karachi, 3D letters, LED signs, digital printing Karachi, ACM cladding, corporate branding, acrylic fabrication, laser cutting, vehicle branding, Pakistan" },
      { key: "ogImage", label: "Social share image", type: "image", default: "/images/projects/salt-illuminated-letters.jpg" },
      { key: "googleVerification", label: "Google Search Console verification code", type: "text", default: "" },
    ],
  },
];

export const ALL_SETTING_FIELDS = SETTINGS_SCHEMA.flatMap((g) => g.fields);
export const SETTING_DEFAULTS: Record<string, string> = Object.fromEntries(ALL_SETTING_FIELDS.map((f) => [f.key, f.default]));
export type Settings = Record<string, string>;
