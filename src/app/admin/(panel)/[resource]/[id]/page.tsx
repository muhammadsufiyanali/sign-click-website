import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import ResourceForm from "@/components/admin/ResourceForm";
import { getResource } from "@/lib/resources";
import { prisma } from "@/lib/db";

export default async function ResourceEdit({ params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource, id } = await params;
  const r = getResource(resource);
  if (!r) notFound();
  const isNew = id === "new";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const item = isNew ? {} : await (prisma as any)[r.model].findUnique({ where: { id } });
  if (!item) notFound();
  const services = r.fields.some((f) => f.type === "service") ? await prisma.service.findMany({ select: { id: true, title: true }, orderBy: { sortOrder: "asc" } }) : [];
  return (
    <>
      <Link href={`/admin/${r.key}`} className="mb-4 inline-flex items-center gap-1 text-sm text-ink/50 hover:text-brand"><ArrowLeft className="size-4" />Back to {r.label}</Link>
      <PageHeader title={isNew ? `Add ${r.singular}` : `Edit ${r.singular}`} text={r.description} />
      <ResourceForm resourceKey={r.key} id={isNew ? null : id} fields={r.fields} values={item} services={services} />
    </>
  );
}
