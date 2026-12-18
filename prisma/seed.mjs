// Idempotent seed: only fills tables that are empty, so admin edits are never overwritten.
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const url =
  process.env.DATABASE_URL || process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL || process.env.STORAGE_URL || process.env.NEON_DATABASE_URL;
const prisma = new PrismaClient(url ? { datasourceUrl: url } : undefined);
const P = (f) => `/images/projects/${f}.jpg`;

const services = [
  {
    slug: "signage",
    title: "Indoor & Outdoor Signage",
    icon: "signage",
    image: P("salt-illuminated-letters"),
    summary: "3D illuminated letters, backlit signboards, LED signs, pylon and projecting signs built to stand out day and night.",
    description:
      "Your sign is the first handshake with every customer. We design, fabricate and install signage that is bright, durable and perfectly on-brand — from reception logos and wayfinding to rooftop illuminated letters visible from the street.\n\nEvery sign is produced in our Korangi facility using quality acrylic, aluminium, stainless steel and energy-efficient LED modules, then installed by our own trained team.",
    features:
      "3D acrylic & steel letters\nBacklit & front-lit signboards\nLED & neon flex signs\nProjecting / blade signs\nReception & lobby logos\nWayfinding & directional signs",
  },
  {
    slug: "digital-printing",
    title: "Digital Printing",
    icon: "printer",
    image: P("abl-large-format-branding"),
    summary: "Large-format eco-solvent printing on vinyl, flex, one-way vision, canvas and more — sharp colour at any size.",
    description:
      "Our in-house Roland and large-format printers produce vibrant, weather-resistant prints for indoor and outdoor use. From building wraps and billboards to wall graphics and elevator branding, we control quality from file to finish.\n\nLamination, mounting and precise contour cutting are all done in-house for a clean, long-lasting result.",
    features:
      "Flex & vinyl printing\nOne-way vision & frosted film\nWall & elevator graphics\nCanvas & backlit film\nLamination & mounting\nContour cutting",
  },
  {
    slug: "corporate-branding",
    title: "Corporate & Retail Branding",
    icon: "building",
    image: P("huawei-retail-vinyl-branding"),
    summary: "Branch, office and retail outlet branding that keeps your identity consistent across every location.",
    description:
      "We help banks, telecom brands, healthcare providers and retailers roll out a consistent brand experience — shop fronts, glass branding, interior graphics, counters and in-store displays.\n\nWhether it is one flagship outlet or a multi-branch rollout, we manage survey, design adaptation, production and installation end to end.",
    features:
      "Branch & shop-front branding\nGlass & window graphics\nInterior wall branding\nRetail counters & back walls\nMulti-location rollouts\nSite survey & measurement",
  },
  {
    slug: "acm-cladding",
    title: "ACM Cladding",
    icon: "layers",
    image: P("dib-branch-signage"),
    summary: "Aluminium composite panel fascias and façades that give buildings and shop fronts a sleek, modern finish.",
    description:
      "ACM (aluminium composite material) cladding is the modern standard for shop fronts, branch façades and building elevations. It is light, weather-proof and available in a wide range of colours and finishes.\n\nWe handle framing, panel routing, folding and fixing, and integrate illuminated letters and logos directly into the cladding for a seamless look.",
    features:
      "Shop-front fascias\nBuilding façade cladding\nPylon & totem structures\nRouted & folded panels\nIntegrated 3D lettering\nSteel framing & fixing",
  },
  {
    slug: "fabrication",
    title: "Laser Cutting & Acrylic Fabrication",
    icon: "laser",
    image: P("dib-mirror-gift-box"),
    summary: "Precision laser-cut acrylic, wood and MDF — displays, awards, gift boxes, POS units and custom fabrication.",
    description:
      "Our 130W ECO Laser cuts and engraves acrylic, MDF and wood with clean, precise edges. We turn ideas into corporate gifts, awards and shields, counter displays, suggestion boxes and fully custom fabricated pieces.\n\nOur workshop combines laser cutting, bending, polishing and assembly so every piece leaves ready to impress.",
    features:
      "Acrylic counter displays\nCorporate awards & shields\nCustom gift boxes\nSuggestion & donation boxes\nLaser engraving\nWood & MDF fabrication",
  },
  {
    slug: "display-solutions",
    title: "Display & Promotional Solutions",
    icon: "display",
    image: P("zyn-backlit-wall-unit"),
    summary: "POS displays, back-wall units, exhibition stands and event branding that drive attention where it matters.",
    description:
      "From retail back-wall units and lightboxes to exhibition stands and event backdrops, we create promotional displays that are built to sell.\n\nWe work with brands and agencies on product launches, trade shows, conferences and in-store activations — delivered on time, ready for the big day.",
    features:
      "POS & retail display units\nBacklit lightboxes\nExhibition stands\nEvent & stage backdrops\nStandees & roll-ups\nPromotional merchandise",
  },
  {
    slug: "vehicle-branding",
    title: "Vehicle Branding",
    icon: "truck",
    image: P("dominos-vehicle-branding"),
    summary: "Full and partial vehicle wraps that turn your fleet into moving billboards across the city.",
    description:
      "Vehicle graphics are one of the most cost-effective forms of advertising. We print on premium cast vinyl and apply wraps on vans, cars, rickshaws, food carts and delivery fleets.\n\nOur team measures each vehicle precisely so graphics fit perfectly and last.",
    features:
      "Full & partial wraps\nFleet branding\nFood cart & rickshaw branding\nReflective & cut vinyl\nWindow graphics\nRemoval & replacement",
  },
  {
    slug: "installation",
    title: "Professional Installation",
    icon: "wrench",
    image: P("salt-rooftop-letters"),
    summary: "Safe, skilled on-site installation and after-sales support — so the finished result looks exactly as designed.",
    description:
      "A great sign is only as good as its installation. Our trained teams handle site survey, structure, electrical connection and final finishing — at height, on rooftops, in malls and in branches across Karachi.\n\nWe also provide maintenance, repairs and after-sales support long after the project is complete.",
    features:
      "Site survey & measurement\nRooftop & height installation\nElectrical & LED connection\nMall & branch installation\nMaintenance & repairs\nAfter-sales support",
  },
];

// [file, title, client, serviceSlug, featured]
const projects = [
  ["salt-illuminated-letters", "Illuminated 3D Letters", "SALT Restaurant", "signage", true],
  ["dib-branch-signage", "Branch Signage & ACM Fascia", "Dubai Islamic Bank", "acm-cladding", true],
  ["dominos-vehicle-branding", "Vehicle Branding", "Domino's", "vehicle-branding", true],
  ["zyn-backlit-wall-unit", "Backlit Wall Unit", "ZYN", "display-solutions", true],
  ["sicvd-backlit-signage", "Backlit Signage", "SICVD", "signage", true],
  ["hbl-elevator-graphics", "Elevator Graphics", "HBL", "digital-printing", true],
  ["oppo-corner-shop", "Corner Shop Branding", "OPPO", "acm-cladding", true],
  ["dib-mirror-gift-box", "Mirror Acrylic Gift Box", "Dubai Islamic Bank", "fabrication", true],
  ["scg-3d-reception-logo", "3D Reception Logo", "Sign Click Graphix", "signage", false],
  ["salt-rooftop-letters", "Rooftop Illuminated Letters", "SALT Restaurant", "installation", false],
  ["salt-entrance-signage", "Elevated Entrance Signage", "SALT Restaurant", "signage", false],
  ["deluxe-holidays-led-signs", "LED Signs", "Deluxe Holidays", "signage", false],
  ["abl-large-format-branding", "Large Format Building Branding", "Allied Bank", "digital-printing", false],
  ["huawei-retail-vinyl-branding", "Retail Vinyl Branding", "Huawei", "corporate-branding", false],
  ["healthcare-wall-graphics", "Healthcare Wall Graphics", "Healthcare", "digital-printing", false],
  ["city-dental-frosted-glass", "Frosted Glass Film", "City Dental Clinic", "corporate-branding", false],
  ["corporate-awards-shields", "Corporate Awards & Shields", "Corporate", "fabrication", false],
  ["independence-day-desk-clock", "Independence Day Desk Clock", "Corporate Gift", "fabrication", false],
  ["ubl-pay-counter-display", "Acrylic Counter Display", "UBL Pay", "fabrication", false],
  ["acrylic-suggestion-box", "Acrylic Suggestion Box", "Banking", "fabrication", false],
  ["zyn-retail-display-units", "Retail Display Units", "ZYN", "display-solutions", false],
  ["zyn-custom-pos", "Custom POS Fabrication", "ZYN", "display-solutions", false],
  ["a-stop-back-wall-unit", "Back Wall Unit", "A Stop", "display-solutions", false],
  ["advance-telecom-led-sign", "LED Sign", "Advance Telecom", "signage", false],
  ["hh-mobile-zone-signage", "Shop Signage & Interior", "HH Mobile Zone", "corporate-branding", false],
  ["hh-mobile-zone-counter", "Counter Branding", "HH Mobile Zone", "corporate-branding", false],
  ["ubl-pay-projecting-sign", "Projecting Sign", "UBL Pay", "signage", false],
  ["wajaha-backlit-sign", "Backlit Sign", "Wajaha", "signage", false],
  ["mcb-glass-branding", "Glass Branding", "MCB", "corporate-branding", false],
  ["nokia-tecno-shopfront", "Shop-front Signboards", "Nokia / Tecno", "acm-cladding", false],
  ["food-cart-vehicle-branding", "Food Cart Branding", "Food Business", "vehicle-branding", false],
  ["alkhidmat-wall-graphics", "Wall Graphics", "Alkhidmat Hospital", "digital-printing", false],
  ["wedding-hall-branding", "Event Branding", "Wedding Hall", "display-solutions", false],
  ["sonex-vinyl-branding", "Vinyl Branding", "Sonex", "corporate-branding", false],
  ["devfest-led-event-sign", "LED Event Sign", "Google DevFest", "display-solutions", false],
  ["print-pack-exhibition", "Exhibition Branding", "Print Pack Expo", "display-solutions", false],
];

const machines = [
  ["Large Format Digital Printer", "Eco-solvent, wide format", "High-speed wide-format printing for flex, vinyl, banners and building wraps.", "large-format-printer"],
  ["Roland VersaEXPRESS RF-640", "64\" eco-solvent printer", "Premium photo-quality output for vinyl, wall graphics, vehicle wraps and backlit film.", "roland-versaexpress-rf-640"],
  ["ECO Laser EL-1310", "130W CO₂ laser", "Precision cutting and engraving of acrylic, MDF and wood for displays, awards and signage.", "eco-laser-el-1310"],
  ["Vinyl Cutting Plotter", "Contour & sticker cutting", "Accurate cutting of vinyl lettering, stickers, frosted film and vehicle graphics.", "vinyl-cutting-plotter"],
  ["Roll Lamination Machine", "Hot & cold lamination", "Protective lamination that extends the life and finish of every print.", "roll-lamination-machine"],
];

const clients = [
  ["SICVD", "sicvd", "Direct Client"],
  ["Rizwan Sweets", "rizwan-sweets", "Direct Client"],
  ["Advance Telecom", "advance-telecom", "Direct Client"],
  ["NLC", "", "Direct Client"],
  ["Deluxe Holidays", "", "Direct Client"],
  ["SALT Restaurant", "", "Direct Client"],
  ["City Dental Clinic", "", "Direct Client"],
  ["Alkhidmat Hospital", "", "Direct Client"],
  ["HH Mobile Zone", "", "Direct Client"],
  ["Dubai Islamic Bank", "dubai-islamic-bank", "Agency Collaboration"],
  ["UBL", "ubl", "Agency Collaboration"],
  ["HBL", "hbl", "Agency Collaboration"],
  ["Huawei", "huawei", "Agency Collaboration"],
  ["Nokia", "nokia", "Agency Collaboration"],
  ["OPPO", "oppo", "Agency Collaboration"],
  ["vivo", "vivo", "Agency Collaboration"],
  ["Sonex", "sonex", "Agency Collaboration"],
  ["MCB", "", "Agency Collaboration"],
  ["Allied Bank", "", "Agency Collaboration"],
  ["JS Bank", "", "Agency Collaboration"],
  ["Domino's", "", "Agency Collaboration"],
  ["ZYN", "", "Agency Collaboration"],
];

const slides = [
  ["Signage • Printing • Branding", "We make brands impossible to miss", "Premium signage, digital printing and corporate branding — designed, produced and installed in-house in Karachi.", P("salt-illuminated-letters")],
  ["ACM Cladding & Shop Fronts", "Façades that make a first impression", "Modern ACM cladding with integrated illuminated lettering for branches, showrooms and retail outlets.", P("dib-branch-signage")],
  ["Fabrication & Displays", "Crafted in our own production facility", "Laser cutting, acrylic fabrication and POS displays built with precision and installed by our own team.", P("zyn-backlit-wall-unit")],
];

async function main() {
  const email = (process.env.ADMIN_EMAIL || "admin@signclickgraphix.com").toLowerCase();
  if ((await prisma.admin.count()) === 0) {
    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "ChangeMe@123", 10);
    await prisma.admin.create({ data: { email, passwordHash, name: "Administrator" } });
    console.log("Seed: admin created ->", email);
  }

  if ((await prisma.service.count()) === 0) {
    for (const [i, s] of services.entries()) await prisma.service.create({ data: { ...s, sortOrder: i } });
    console.log("Seed: services");
  }

  if ((await prisma.project.count()) === 0) {
    const map = Object.fromEntries((await prisma.service.findMany()).map((s) => [s.slug, s.id]));
    for (const [i, [file, title, client, slug, featured]] of projects.entries()) {
      await prisma.project.create({
        data: { title, client, image: P(file), serviceId: map[slug] ?? null, featured, sortOrder: i, location: "Karachi" },
      });
    }
    console.log("Seed: projects");
  }

  if ((await prisma.machine.count()) === 0) {
    for (const [i, [name, model, description, file]] of machines.entries())
      await prisma.machine.create({ data: { name, model, description, image: `/images/machines/${file}.jpg`, sortOrder: i } });
    console.log("Seed: machines");
  }

  if ((await prisma.client.count()) === 0) {
    for (const [i, [name, logo, category]] of clients.entries())
      await prisma.client.create({ data: { name, logo: logo ? `/images/clients/${logo}.png` : "", category, sortOrder: i } });
    console.log("Seed: clients");
  }

  if ((await prisma.slide.count()) === 0) {
    for (const [i, [eyebrow, title, subtitle, image]] of slides.entries())
      await prisma.slide.create({ data: { eyebrow, title, subtitle, image, sortOrder: i } });
    console.log("Seed: slides");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
