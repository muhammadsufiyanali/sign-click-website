import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Paperclip, Phone } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import EnquiryForm from "@/components/admin/EnquiryForm";
import { ConfirmButton } from "@/components/admin/ui";
import { WhatsAppIcon } from "@/components/icons";
import { deleteEnquiryAction } from "@/app/admin/actions";
import { prisma } from "@/lib/db";
import { telLink, waLink } from "@/lib/utils";

export const metadata = { title: "Enquiry" };

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const e = await prisma.enquiry.findUnique({ where: { id } });
  if (!e) notFound();
  const att = e.attachmentId ? await prisma.media.findUnique({ where: { id: e.attachmentId }, select: { id: true, filename: true, mime: true } }) : null;
  const wa = e.phone.replace(/\D/g, "").replace(/^0/, "92");
  const rows = [["Company", e.company], ["Email", e.email], ["Phone", e.phone], ["Service", e.service], ["Location", e.location], ["Size / quantity", e.size], ["Required by", e.deadline], ["Source", e.source === "quote" ? "Quote form" : "Contact form"], ["Received", e.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Karachi" })]].filter(([, v]) => v);

  return (
    <>
      <Link href="/admin/enquiries" className="mb-4 inline-flex items-center gap-1 text-sm text-ink/50 hover:text-brand"><ArrowLeft className="size-4" />All enquiries</Link>
      <PageHeader title={e.name} text={e.service || "General enquiry"}>
        <a href={waLink(wa, `Hello ${e.name}, thank you for contacting Sign Click Graphix regarding ${e.service || "your enquiry"}.`)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white"><WhatsAppIcon className="size-4" />WhatsApp</a>
        <a href={telLink(e.phone)} className="btn-dark"><Phone className="size-4" />Call</a>
        {e.email && <a href={`mailto:${e.email}?subject=Your quotation request – Sign Click Graphix`} className="btn-ghost"><Mail className="size-4" />Email</a>}
      </PageHeader>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="rounded-2xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
          <dl className="grid gap-4 sm:grid-cols-2">
            {rows.map(([k, v]) => <div key={k}><dt className="text-xs font-semibold uppercase tracking-wider text-ink/45">{k}</dt><dd className="mt-1 break-words">{v}</dd></div>)}
          </dl>
          <h2 className="mt-8 text-xs font-semibold uppercase tracking-wider text-ink/45">Message</h2>
          <p className="mt-2 whitespace-pre-wrap rounded-xl bg-mist p-5 leading-relaxed">{e.message}</p>
          {att && (
            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink/45">Attachment</h2>
              <a href={`/api/media/${att.id}`} target="_blank" className="mt-2 inline-flex items-center gap-2 rounded-xl border border-ink/10 px-4 py-3 text-sm font-medium hover:border-brand hover:text-brand"><Paperclip className="size-4" />{att.filename}</a>
              {att.mime.startsWith("image/") && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/api/media/${att.id}`} alt="Attachment" className="mt-4 max-h-96 rounded-xl" />
              )}
            </div>
          )}
        </section>
        <aside className="space-y-4">
          <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/5"><EnquiryForm id={e.id} status={e.status} notes={e.notes} /></div>
          <ConfirmButton action={deleteEnquiryAction.bind(null, e.id)} label="Delete enquiry" className="w-full justify-center" />
        </aside>
      </div>
    </>
  );
}
