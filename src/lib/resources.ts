// Declarative config for every content type managed in the admin panel.
// The admin list/edit screens and save actions are generated from this.
export type RField = {
  name: string;
  label: string;
  type: "text" | "textarea" | "image" | "number" | "boolean" | "select" | "icon" | "slug" | "service";
  required?: boolean;
  help?: string;
  options?: string[];
  rows?: number;
  half?: boolean;
};

export type Resource = {
  key: string;
  model: "slide" | "service" | "project" | "client" | "machine" | "testimonial";
  label: string;
  singular: string;
  description: string;
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  fields: RField[];
};

const common: RField[] = [
  { name: "sortOrder", label: "Display order (lower shows first)", type: "number", half: true },
  { name: "published", label: "Published (visible on website)", type: "boolean", half: true },
];

export const RESOURCES: Resource[] = [
  {
    key: "slides",
    model: "slide",
    label: "Homepage Slider",
    singular: "Slide",
    description: "Large images and headlines at the top of the homepage.",
    titleField: "title",
    subtitleField: "eyebrow",
    imageField: "image",
    fields: [
      { name: "image", label: "Background image", type: "image", required: true, help: "Wide landscape photo, at least 1600px wide." },
      { name: "eyebrow", label: "Small text above heading", type: "text" },
      { name: "title", label: "Heading", type: "text", required: true },
      { name: "subtitle", label: "Sub text", type: "textarea", rows: 2 },
      ...common,
    ],
  },
  {
    key: "services",
    model: "service",
    label: "Services",
    singular: "Service",
    description: "Services shown on the Services page, homepage and footer. Each gets its own SEO page.",
    titleField: "title",
    subtitleField: "summary",
    imageField: "image",
    fields: [
      { name: "title", label: "Service title", type: "text", required: true, half: true },
      { name: "slug", label: "URL slug (auto from title if empty)", type: "slug", half: true, help: "Page address: /services/your-slug" },
      { name: "icon", label: "Icon", type: "icon", half: true },
      { name: "image", label: "Cover image", type: "image" },
      { name: "summary", label: "Short summary", type: "textarea", rows: 2, required: true },
      { name: "description", label: "Full description (blank line = new paragraph)", type: "textarea", rows: 7 },
      { name: "features", label: "Features (one per line)", type: "textarea", rows: 6 },
      { name: "seoTitle", label: "SEO title (optional)", type: "text", half: true },
      { name: "seoDesc", label: "SEO description (optional)", type: "text", half: true },
      ...common,
    ],
  },
  {
    key: "projects",
    model: "project",
    label: "Portfolio Projects",
    singular: "Project",
    description: "Project photos shown in the portfolio, homepage and service pages.",
    titleField: "client",
    subtitleField: "title",
    imageField: "image",
    fields: [
      { name: "image", label: "Project photo", type: "image", required: true },
      { name: "client", label: "Client / brand", type: "text", half: true },
      { name: "title", label: "Project title", type: "text", required: true, half: true },
      { name: "serviceId", label: "Category (service)", type: "service", half: true },
      { name: "location", label: "Location", type: "text", half: true },
      { name: "description", label: "Short description (optional)", type: "textarea", rows: 2 },
      { name: "featured", label: "Featured on homepage", type: "boolean", half: true },
      ...common,
    ],
  },
  {
    key: "clients",
    model: "client",
    label: "Clients",
    singular: "Client",
    description: "Client logos for the homepage slider and Clients page.",
    titleField: "name",
    subtitleField: "category",
    imageField: "logo",
    fields: [
      { name: "name", label: "Client name", type: "text", required: true, half: true },
      { name: "category", label: "Group", type: "select", options: ["Direct Client", "Agency Collaboration", "Corporate Client", "Retail Client"], half: true },
      { name: "logo", label: "Logo (optional — name is shown if empty)", type: "image" },
      { name: "website", label: "Website (optional)", type: "text" },
      ...common,
    ],
  },
  {
    key: "machines",
    model: "machine",
    label: "Machinery",
    singular: "Machine",
    description: "Production equipment shown on the Facility page and homepage.",
    titleField: "name",
    subtitleField: "model",
    imageField: "image",
    fields: [
      { name: "image", label: "Photo", type: "image", required: true },
      { name: "name", label: "Machine name", type: "text", required: true, half: true },
      { name: "model", label: "Model / spec", type: "text", half: true },
      { name: "description", label: "Description", type: "textarea", rows: 3 },
      ...common,
    ],
  },
  {
    key: "testimonials",
    model: "testimonial",
    label: "Testimonials",
    singular: "Testimonial",
    description: "Client reviews. The section appears on the homepage once at least one is published.",
    titleField: "name",
    subtitleField: "company",
    fields: [
      { name: "name", label: "Person name", type: "text", required: true, half: true },
      { name: "company", label: "Company / designation", type: "text", half: true },
      { name: "quote", label: "Review", type: "textarea", rows: 4, required: true },
      ...common,
    ],
  },
];

export const getResource = (key: string) => RESOURCES.find((r) => r.key === key);
