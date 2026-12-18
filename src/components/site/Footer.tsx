import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import type { Settings } from "@/lib/settings-schema";
import { telLink, waLink } from "@/lib/utils";
import { FacebookIcon, InstagramIcon, LinkedinIcon, TiktokIcon, YoutubeIcon, WhatsAppIcon } from "@/components/icons";
import { NAV } from "@/lib/nav";

export default function Footer({ s, services }: { s: Settings; services: { slug: string; title: string }[] }) {
  const social = [
    { href: s.facebook, I: FacebookIcon, label: "Facebook" },
    { href: s.instagram, I: InstagramIcon, label: "Instagram" },
    { href: s.linkedin, I: LinkedinIcon, label: "LinkedIn" },
    { href: s.tiktok, I: TiktokIcon, label: "TikTok" },
    { href: s.youtube, I: YoutubeIcon, label: "YouTube" },
  ].filter((x) => x.href);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-white/70">
      <div className="pixels pointer-events-none absolute -right-20 -top-20 size-96 opacity-20" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.logoDark} alt={s.siteName} className="h-14 w-auto" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{s.footerText}</p>
          <div className="mt-6 flex gap-2">
            {social.map(({ href, I, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-brand hover:bg-brand hover:text-white">
                <I className="size-4" />
              </a>
            ))}
            <a href={waLink(s.whatsapp, s.whatsappMessage)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
              className="grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-white">
              <WhatsAppIcon className="size-4" />
            </a>
          </div>
        </div>
        <div className="lg:col-span-2">
          <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">Company</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-brand">{n.label}</Link></li>)}
            <li><Link href="/quote" className="hover:text-brand">Get a Quote</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {services.map((sv) => <li key={sv.slug}><Link href={`/services/${sv.slug}`} className="hover:text-brand">{sv.title}</Link></li>)}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-brand" /><span>{s.officeAddress}</span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-brand" /><span><a href={telLink(s.phone)} className="hover:text-brand">{s.phone}</a>{s.phone2 && <><br /><a href={telLink(s.phone2)} className="hover:text-brand">{s.phone2}</a></>}</span></li>
            <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-brand" /><a href={`mailto:${s.email}`} className="break-all hover:text-brand">{s.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-brand" /><span>{s.businessHours}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>© {year} {s.siteName}. All rights reserved.</p>
          <Link href="/quote" className="inline-flex items-center gap-1 text-brand hover:underline">Request a quotation <ArrowUpRight className="size-3.5" /></Link>
        </div>
      </div>
    </footer>
  );
}
