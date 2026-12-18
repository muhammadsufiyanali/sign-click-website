import Link from "next/link";
import bcrypt from "bcryptjs";
import { CircleCheck, CircleX, TriangleAlert } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import HealthChecker from "@/components/admin/HealthChecker";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { smtpConfigured } from "@/lib/mailer";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Website Health" };

type Check = { label: string; status: "ok" | "warn" | "fail"; info: string; fix?: string };

export default async function Health() {
  const session = await requireAdmin();
  const checks: Check[] = [];
  const t = Date.now();
  let dbOk = true;
  try { await prisma.$queryRaw`SELECT 1`; } catch { dbOk = false; }
  checks.push({ label: "Database connection", status: dbOk ? "ok" : "fail", info: dbOk ? `Connected (${Date.now() - t} ms)` : "Cannot reach the database — check DATABASE_URL on Vercel" });

  const s = await getSettings();
  const secret = process.env.AUTH_SECRET || "";
  checks.push({ label: "Login security key (AUTH_SECRET)", status: secret.length >= 32 && !secret.startsWith("change-this") && !secret.startsWith("local-dev") ? "ok" : "warn", info: secret.length >= 32 ? "Set" : "Too short — use a long random value (32+ characters)" });
  const admin = await prisma.admin.findUnique({ where: { id: session.id } });
  const defaultPw = admin ? await bcrypt.compare("ChangeMe@123", admin.passwordHash) : false;
  checks.push({ label: "Admin password", status: defaultPw ? "fail" : "ok", info: defaultPw ? "You are still using the default password" : "Custom password set", fix: defaultPw ? "/admin/account" : undefined });
  const site = process.env.NEXT_PUBLIC_SITE_URL || "";
  checks.push({ label: "Website URL (for Google / sitemap)", status: site && !site.includes("localhost") ? "ok" : "warn", info: site || "NEXT_PUBLIC_SITE_URL is not set" });
  checks.push({ label: "Email notifications (SMTP)", status: smtpConfigured() ? "ok" : "warn", info: smtpConfigured() ? `Enquiries are emailed to ${s.notifyEmail}` : "Not configured — enquiries are still saved here in the admin panel" });
  checks.push({ label: "WhatsApp number", status: /^\d{11,13}$/.test(s.whatsapp) ? "ok" : "fail", info: s.whatsapp || "missing", fix: "/admin/settings?tab=contact" });
  checks.push({ label: "Phone number", status: s.phone ? "ok" : "fail", info: s.phone || "missing", fix: "/admin/settings?tab=contact" });
  checks.push({ label: "Email address", status: /^\S+@\S+\.\S+$/.test(s.email) ? "ok" : "fail", info: s.email || "missing", fix: "/admin/settings?tab=contact" });
  checks.push({ label: "Office map location", status: s.officeMap ? "ok" : "warn", info: s.officeMap || "missing", fix: "/admin/settings?tab=locations" });

  const [services, projects, slides, clients, machines, noImg] = await Promise.all([
    prisma.service.count({ where: { published: true } }),
    prisma.project.count({ where: { published: true } }),
    prisma.slide.count({ where: { published: true } }),
    prisma.client.count({ where: { published: true } }),
    prisma.machine.count({ where: { published: true } }),
    prisma.service.count({ where: { published: true, image: "" } }),
  ]);
  checks.push({ label: "Published services", status: services ? "ok" : "fail", info: `${services}`, fix: "/admin/services" });
  checks.push({ label: "Services without cover image", status: noImg ? "warn" : "ok", info: noImg ? `${noImg} service(s)` : "All have images", fix: "/admin/services" });
  checks.push({ label: "Portfolio projects", status: projects ? "ok" : "warn", info: `${projects}`, fix: "/admin/projects" });
  checks.push({ label: "Homepage slides", status: slides ? "ok" : "fail", info: `${slides}`, fix: "/admin/slides" });
  checks.push({ label: "Clients", status: clients ? "ok" : "warn", info: `${clients}`, fix: "/admin/clients" });
  checks.push({ label: "Machines", status: machines ? "ok" : "warn", info: `${machines}`, fix: "/admin/machines" });

  const svc = await prisma.service.findMany({ where: { published: true }, select: { slug: true, title: true, image: true } });
  const pages = [
    ["/", "Home"], ["/about", "About"], ["/services", "Services"], ...svc.map((x) => [`/services/${x.slug}`, `Service: ${x.title}`]),
    ["/portfolio", "Portfolio"], ["/facility", "Facility"], ["/clients", "Clients"], ["/contact", "Contact"], ["/quote", "Get a Quote"],
  ].map(([url, label]) => ({ url, label, kind: "html" as const }));
  const tech = [
    { url: "/sitemap.xml", label: "Sitemap (SEO)", kind: "xml" as const },
    { url: "/robots.txt", label: "Robots.txt (SEO)", kind: "text" as const },
    { url: "/api/health", label: "API: health", kind: "json" as const },
    { url: "/api/services", label: "API: services", kind: "json" as const },
    { url: "/api/projects", label: "API: projects", kind: "json" as const },
    { url: "/api/clients", label: "API: clients", kind: "json" as const },
    { url: "/api/settings", label: "API: settings", kind: "json" as const },
  ];
  const [pr, sl, cl, mc] = await Promise.all([
    prisma.project.findMany({ where: { published: true }, select: { image: true, client: true, title: true } }),
    prisma.slide.findMany({ where: { published: true }, select: { image: true, title: true } }),
    prisma.client.findMany({ where: { published: true, NOT: { logo: "" } }, select: { logo: true, name: true } }),
    prisma.machine.findMany({ where: { published: true }, select: { image: true, name: true } }),
  ]);
  const images = [
    { url: s.logo, label: "Logo" }, { url: s.logoDark, label: "Logo (dark)" }, { url: s.favicon, label: "Favicon" }, { url: s.aboutImage, label: "About image" },
    ...sl.map((x) => ({ url: x.image, label: `Slide: ${x.title}` })),
    ...svc.filter((x) => x.image).map((x) => ({ url: x.image, label: `Service: ${x.title}` })),
    ...pr.map((x) => ({ url: x.image, label: `Project: ${x.client} ${x.title}` })),
    ...cl.map((x) => ({ url: x.logo, label: `Client: ${x.name}` })),
    ...mc.map((x) => ({ url: x.image, label: `Machine: ${x.name}` })),
  ].filter((x) => x.url);

  const icon = (st: Check["status"]) => st === "ok" ? <CircleCheck className="size-5 shrink-0 text-emerald-500" /> : st === "warn" ? <TriangleAlert className="size-5 shrink-0 text-amber-500" /> : <CircleX className="size-5 shrink-0 text-red-500" />;
  const bad = checks.filter((c) => c.status === "fail").length;

  return (
    <>
      <PageHeader title="Website Health" text="Checks that every page, setting, image and connection of the website is working correctly." />
      <div className={`mb-6 rounded-2xl p-5 font-semibold ${bad ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}>
        {bad ? `${bad} issue(s) need attention.` : "All system checks passed. Run the live test below to check every page."}
      </div>
      <section className="mb-6 rounded-2xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
        <h2 className="font-display text-2xl font-bold uppercase">System checks</h2>
        <ul className="mt-4 divide-y divide-ink/5">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center gap-3 py-3 text-sm">
              {icon(c.status)}
              <span className="w-56 shrink-0 font-semibold">{c.label}</span>
              <span className="min-w-0 flex-1 truncate text-ink/55">{c.info}</span>
              {c.fix && c.status !== "ok" && <Link href={c.fix} className="shrink-0 font-semibold text-brand hover:underline">Fix →</Link>}
            </li>
          ))}
        </ul>
      </section>
      <HealthChecker pages={[...pages, ...tech]} images={images} />
    </>
  );
}
