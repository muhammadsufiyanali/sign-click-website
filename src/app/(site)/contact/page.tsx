import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import QuoteForm from "@/components/site/QuoteForm";
import MapEmbed from "@/components/site/MapEmbed";
import { WhatsAppIcon } from "@/components/icons";
import { getServices } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { telLink, waLink } from "@/lib/utils";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Sign Click Graphix — corporate office & production facility in Korangi and retail outlet in Urdu Bazaar, Karachi. Call or WhatsApp 0308-3880448.",
  alternates: { canonical: "/contact" },
};

export default async function Contact() {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  const cards = [
    { I: Phone, t: "Phone", v: [s.phone, s.phone2].filter(Boolean), href: (x: string) => telLink(x) },
    { I: Mail, t: "Email", v: [s.email, s.email2].filter(Boolean), href: (x: string) => `mailto:${x}` },
    { I: Clock, t: "Business hours", v: [s.businessHours], href: null },
  ];
  return (
    <>
      <PageHero title="Let’s build your brand together" eyebrow="Contact us" text="Visit our facility, call us, or send a message — we’d love to hear about your project." image="/images/site/reception-2.jpg" crumbs={[{ label: "Contact" }]} />
      <section className="py-20">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ I, t, v, href }) => (
              <div key={t} className="rounded-3xl border border-ink/10 p-7">
                <I className="size-8 text-brand" />
                <p className="mt-4 font-display text-xl font-bold uppercase">{t}</p>
                {v.map((x) => href ? <a key={x} href={href(x)} className="mt-1 block break-all text-ink/70 hover:text-brand">{x}</a> : <p key={x} className="mt-1 text-ink/70">{x}</p>)}
              </div>
            ))}
            <a href={waLink(s.whatsapp, s.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="group rounded-3xl bg-[#25D366] p-7 text-white">
              <WhatsAppIcon className="size-8" />
              <p className="mt-4 font-display text-xl font-bold uppercase">WhatsApp</p>
              <p className="mt-1 text-white/90">Chat with us instantly →</p>
            </a>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Send a message</p>
              <h2 className="h-display mt-4 mb-8 text-4xl sm:text-5xl">How can we help?</h2>
              <QuoteForm services={services.map((x) => x.title)} whatsapp={s.whatsapp} compact />
            </div>
            <div className="space-y-6">
              <div className="rounded-3xl bg-ink p-8 text-white">
                <div className="flex gap-4"><MapPin className="mt-1 size-6 shrink-0 text-brand" /><div><p className="font-display text-xl font-bold uppercase">{s.officeTitle}</p><p className="mt-1 text-white/65">{s.officeAddress}</p></div></div>
                {s.outletAddress && <div className="mt-6 flex gap-4 border-t border-white/10 pt-6"><MapPin className="mt-1 size-6 shrink-0 text-brand" /><div><p className="font-display text-xl font-bold uppercase">{s.outletTitle}</p><p className="mt-1 text-white/65">{s.outletAddress}</p></div></div>}
              </div>
              <MapEmbed query={s.officeMap} title={s.officeTitle} className="h-[320px]" />
              {s.outletAddress && <MapEmbed query={s.outletMap} title={s.outletTitle} className="h-[260px]" />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
