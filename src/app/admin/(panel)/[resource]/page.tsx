import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck, Pencil, Plus, Star } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import { ConfirmButton, Toggle } from "@/components/admin/ui";
import { deleteResourceAction, togglePublishedAction } from "@/app/admin/actions";
import { getResource } from "@/lib/resources";
import { prisma } from "@/lib/db";

export default async function ResourceList({ params, searchParams }: { params: Promise<{ resource: string }>; searchParams: Promise<{ saved?: string }> }) {
  const [{ resource }, { saved }] = await Promise.all([params, searchParams]);
  const r = getResource(resource);
  if (!r) notFound();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const items: any[] = await (prisma as any)[r.model].findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    ...(r.model === "project" ? { include: { service: { select: { title: true } } } } : {}),
  });

  return (
    <>
      <PageHeader title={r.label} text={r.description}>
        <Link href={`/admin/${r.key}/new`} className="btn-primary"><Plus className="size-4" />Add {r.singular}</Link>
      </PageHeader>
      {saved && <p className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"><CircleCheck className="size-4" />Saved — the website has been updated.</p>}
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-ink/5">
        {items.length === 0 && <p className="p-12 text-center text-sm text-ink/45">Nothing here yet. Click “Add {r.singular}” to create one.</p>}
        <ul className="divide-y divide-ink/5">
          {items.map((it) => {
            const img = r.imageField ? it[r.imageField] : "";
            const sub = r.model === "project" ? [it.title, it.service?.title].filter(Boolean).join(" · ") : r.subtitleField ? it[r.subtitleField] : "";
            return (
              <li key={it.id} className="flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap">
                {r.imageField && (
                  <div className="grid h-14 w-20 shrink-0 place-items-center overflow-hidden rounded-lg bg-mist">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {img ? <img src={img} alt="" className="h-full w-full object-cover" loading="lazy" /> : <span className="text-[10px] text-ink/40">no image</span>}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 truncate font-semibold">{it[r.titleField] || it.title || "(untitled)"}{it.featured && <Star className="size-4 fill-brand text-brand" aria-label="Featured" />}</p>
                  {sub && <p className="truncate text-sm text-ink/50">{sub}</p>}
                </div>
                <span className="hidden text-xs text-ink/40 sm:block">#{it.sortOrder}</span>
                <Toggle checked={it.published} label="Published" action={togglePublishedAction.bind(null, r.key, it.id) as (v: boolean) => Promise<void>} />
                <Link href={`/admin/${r.key}/${it.id}`} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium hover:bg-mist hover:text-brand"><Pencil className="size-4" />Edit</Link>
                <ConfirmButton action={deleteResourceAction.bind(null, r.key, it.id)} />
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
