import Link from "next/link";
import { Download, Paperclip, Search } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import { prisma } from "@/lib/db";

export const metadata = { title: "Enquiries" };
const STATUSES = [
  { v: "new", label: "New", cls: "bg-brand text-white" },
  { v: "contacted", label: "Contacted", cls: "bg-sky-100 text-sky-700" },
  { v: "quoted", label: "Quoted", cls: "bg-violet-100 text-violet-700" },
  { v: "won", label: "Won", cls: "bg-emerald-100 text-emerald-700" },
  { v: "lost", label: "Closed", cls: "bg-ink/10 text-ink/60" },
];

export default async function Enquiries({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const { status, q } = await searchParams;
  const where = {
    ...(status ? { status } : {}),
    ...(q ? { OR: ["name", "phone", "email", "company", "message", "service"].map((k) => ({ [k]: { contains: q, mode: "insensitive" as const } })) } : {}),
  };
  const [items, counts] = await Promise.all([
    prisma.enquiry.findMany({ where, orderBy: { createdAt: "desc" }, take: 300 }),
    prisma.enquiry.groupBy({ by: ["status"], _count: true }),
  ]);
  const count = (v: string) => counts.find((c) => c.status === v)?._count ?? 0;
  const total = counts.reduce((a, c) => a + c._count, 0);
  const tab = (v?: string) => `/admin/enquiries${v ? `?status=${v}` : ""}`;

  return (
    <>
      <PageHeader title="Enquiries" text="Quotation requests and contact messages from the website.">
        <a href="/api/admin/enquiries/export" className="btn-ghost"><Download className="size-4" />Export CSV</a>
      </PageHeader>
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <Link href={tab()} className={`rounded-full px-4 py-2 text-sm font-semibold ${!status ? "bg-ink text-white" : "bg-white ring-1 ring-ink/5"}`}>All ({total})</Link>
          {STATUSES.map((s) => (
            <Link key={s.v} href={tab(s.v)} className={`rounded-full px-4 py-2 text-sm font-semibold ${status === s.v ? "bg-ink text-white" : "bg-white ring-1 ring-ink/5"}`}>{s.label} ({count(s.v)})</Link>
          ))}
        </div>
        <form className="relative">
          {status && <input type="hidden" name="status" value={status} />}
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink/40" />
          <input name="q" defaultValue={q} placeholder="Search name, phone…" className="input py-2.5 pl-9 lg:w-64" />
        </form>
      </div>
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-ink/5">
        {items.length === 0 && <p className="p-12 text-center text-sm text-ink/45">No enquiries found.</p>}
        <ul className="divide-y divide-ink/5">
          {items.map((e) => {
            const st = STATUSES.find((s) => s.v === e.status) ?? STATUSES[0];
            return (
              <li key={e.id}>
                <Link href={`/admin/enquiries/${e.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 p-4 hover:bg-mist/60 sm:flex-nowrap">
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${st.cls}`}>{st.label}</span>
                  <div className="min-w-0 flex-1 basis-full sm:basis-auto">
                    <p className="truncate font-semibold">{e.name}{e.company && <span className="font-normal text-ink/45"> · {e.company}</span>}</p>
                    <p className="truncate text-sm text-ink/55">{e.service || "General enquiry"} — {e.message}</p>
                  </div>
                  {e.attachmentId && <Paperclip className="size-4 shrink-0 text-ink/40" aria-label="Has attachment" />}
                  <span className="shrink-0 text-sm text-ink/60">{e.phone}</span>
                  <span className="shrink-0 text-xs text-ink/40">{e.createdAt.toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" })}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
