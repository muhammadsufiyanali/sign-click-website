import type { Metadata } from "next";
import { Clock, FileText, Phone } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import QuoteForm from "@/components/site/QuoteForm";
import { WhatsAppIcon } from "@/components/icons";
import { getServices } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { telLink, waLink } from "@/lib/utils";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Request a Quotation",
  description: "Get a free quotation for signage, 3D letters, digital printing, ACM cladding, branding, fabrication or installation in Karachi.",
  alternates: { canonical: "/quote" },
};

export default async function QuotePage() {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  return (
    <>
      <PageHero title="Request a quotation" eyebrow="Free estimate" text="Tell us about your project. The more detail you share, the more accurate our quotation will be." image="/images/projects/deluxe-holidays-led-signs.jpg" crumbs={[{ label: "Get a Quote" }]} />
      <section className="bg-mist py-20">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
          <QuoteForm services={services.map((x) => x.title)} whatsapp={s.whatsapp} />
          <aside className="space-y-5">
            {[
              [FileText, "Share your brief", "Sizes, materials, artwork or photos of the site."],
              [Clock, "Fast response", "We usually reply within one working day."],
              [Phone, "Site survey", "For larger jobs we visit to measure and advise."],
            ].map(([I, t, d]) => {
              const Icon = I as typeof Clock;
              return (
                <div key={t as string} className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-ink/5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand"><Icon className="size-6" /></span>
                  <div><p className="font-display text-lg font-bold uppercase">{t as string}</p><p className="text-sm text-ink/60">{d as string}</p></div>
                </div>
              );
            })}
            <div className="rounded-3xl bg-ink p-7 text-white">
              <p className="font-display text-xl font-bold uppercase">Prefer to talk?</p>
              <div className="mt-5 grid gap-3">
                <a href={waLink(s.whatsapp, s.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white"><WhatsAppIcon className="size-5" />WhatsApp</a>
                <a href={telLink(s.phone)} className="btn-outline text-white"><Phone className="size-4" />{s.phone}</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
