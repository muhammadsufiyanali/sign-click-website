import Link from "next/link";
import { ArrowRight, Inbox, Layers, FolderKanban, Users, Factory, Settings, Activity, Phone, Mail, ImageIcon } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const [s, enq, newEnq, services, projects, clients, machines, recent] = await Promise.all([
    getSettings(),
    prisma.enquiry.count(),
    prisma.enquiry.count({ where: { status: "new" } }),
    prisma.service.count(),
    prisma.project.count(),
    prisma.client.count(),
    prisma.machine.count(),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
  ]);
  const cards = [
    { href: "/admin/enquiries", label: "New enquiries", v: newEnq, sub: `${enq} total`, I: Inbox, hot: newEnq > 0 },
    { href: "/admin/services", label: "Services", v: services, I: Layers },
    { href: "/admin/projects", label: "Portfolio projects", v: projects, I: FolderKanban },
    { href: "/admin/clients", label: "Clients", v: clients, I: Users },
    { href: "/admin/machines", label: "Machines", v: machines, I: Factory },
  ];
  const quick = [
    { href: "/admin/settings?tab=brand", label: "Change logo", I: ImageIcon },
    { href: "/admin/settings?tab=contact", label: "Change phone / WhatsApp", I: Phone },
    { href: "/admin/settings?tab=contact", label: "Change email", I: Mail },
    { href: "/admin/settings?tab=locations", label: "Update address & map", I: Settings },
    { href: "/admin/projects/new", label: "Add portfolio project", I: FolderKanban },
    { href: "/admin/health", label: "Check website health", I: Activity },
  ];
  return (
    <>
      <PageHeader title="Dashboard" text={`Welcome back! Here is an overview of ${s.siteName}.`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(({ href, label, v, sub, I, hot }) => (
          <Link key={href} href={href} className={`rounded-2xl p-5 ring-1 transition hover:-translate-y-0.5 hover:shadow-lg ${hot ? "bg-brand text-white ring-brand" : "bg-white ring-ink/5"}`}>
            <I className={`size-6 ${hot ? "text-white" : "text-brand"}`} />
            <p className="h-display mt-4 text-4xl">{v}</p>
            <p className={`text-sm ${hot ? "text-white/85" : "text-ink/55"}`}>{label}</p>
            {sub && <p className={`text-xs ${hot ? "text-white/70" : "text-ink/40"}`}>{sub}</p>}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl bg-white p-6 ring-1 ring-ink/5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold uppercase">Latest enquiries</h2>
            <Link href="/admin/enquiries" className="text-sm font-semibold text-brand hover:underline">View all</Link>
          </div>
          <ul className="mt-4 divide-y divide-ink/5">
            {recent.length === 0 && <li className="py-8 text-center text-sm text-ink/45">No enquiries yet. They will appear here when customers submit the quote or contact form.</li>}
            {recent.map((e) => (
              <li key={e.id}>
                <Link href={`/admin/enquiries/${e.id}`} className="flex items-center gap-4 py-3 hover:text-brand">
                  <span className={`size-2.5 shrink-0 rounded-full ${e.status === "new" ? "bg-brand" : e.status === "won" ? "bg-emerald-500" : "bg-ink/20"}`} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{e.name} {e.company && <span className="font-normal text-ink/45">· {e.company}</span>}</p>
                    <p className="truncate text-sm text-ink/55">{e.service || "General"} — {e.message}</p>
                  </div>
                  <span className="shrink-0 text-xs text-ink/40">{e.createdAt.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-2xl bg-white p-6 ring-1 ring-ink/5">
          <h2 className="font-display text-xl font-bold uppercase">Quick actions</h2>
          <ul className="mt-4 grid gap-2">
            {quick.map(({ href, label, I }) => (
              <li key={label}><Link href={href} className="flex items-center gap-3 rounded-xl border border-ink/5 px-4 py-3 text-sm font-medium transition hover:border-brand hover:text-brand"><I className="size-4 text-brand" /><span className="flex-1">{label}</span><ArrowRight className="size-4" /></Link></li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
