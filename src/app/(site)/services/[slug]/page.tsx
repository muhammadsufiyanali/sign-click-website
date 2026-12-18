import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "lucide-react";
import { PageHero, CtaBand } from "@/components/site/Section";
import ProjectGallery from "@/components/site/ProjectGallery";
import { ServiceIcon, WhatsAppIcon } from "@/components/icons";
import { getProjects, getService, getServices } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { lines, telLink, waLink } from "@/lib/utils";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const sv = await getService((await params).slug);
  if (!sv) return { title: "Service not found" };
  return {
    title: sv.seoTitle || `${sv.title} in Karachi`,
    description: sv.seoDesc || sv.summary,
    alternates: { canonical: `/services/${sv.slug}` },
    openGraph: { images: sv.image ? [{ url: sv.image }] : undefined },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [sv, s, services, projects] = await Promise.all([getService(slug), getSettings(), getServices(), getProjects()]);
  if (!sv) notFound();
  const related = projects.filter((p) => p.service?.slug === sv.slug);

  return (
    <>
      <PageHero title={sv.title} eyebrow="Our services" text={sv.summary} image={sv.image} crumbs={[{ href: "/services", label: "Services" }, { label: sv.title }]} />
      <section className="py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_360px]">
          <div>
            {sv.image && (
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-mist">
                <Image src={sv.image} alt={sv.title} fill priority sizes="(max-width:1024px) 100vw, 66vw" className="object-cover" />
              </div>
            )}
            <div className="prose-site mt-10 text-lg">{sv.description.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}</div>
            {lines(sv.features).length > 0 && (
              <>
                <h2 className="h-display mt-12 text-3xl">What we offer</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {lines(sv.features).map((f) => (
                    <li key={f} className="flex items-center gap-3 rounded-2xl bg-mist px-5 py-4 font-medium"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-white"><Check className="size-4" /></span>{f}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-ink p-8 text-white">
              <ServiceIcon name={sv.icon} className="size-10 text-brand" />
              <h3 className="h-display mt-5 text-3xl">Need {sv.title.toLowerCase()}?</h3>
              <p className="mt-3 text-sm text-white/65">Share your requirements and get a detailed quotation from our team.</p>
              <div className="mt-6 grid gap-3">
                <Link href={`/quote?service=${encodeURIComponent(sv.title)}`} className="btn-primary">Request a Quote <ArrowRight className="size-4" /></Link>
                <a href={waLink(s.whatsapp, `Hello, I need a quotation for ${sv.title}.`)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white"><WhatsAppIcon className="size-5" />WhatsApp Us</a>
                <a href={telLink(s.phone)} className="btn-outline text-white"><Phone className="size-4" />{s.phone}</a>
              </div>
            </div>
            <nav className="rounded-3xl border border-ink/10 p-6" aria-label="Other services">
              <p className="font-display text-lg font-bold uppercase">All services</p>
              <ul className="mt-4 space-y-1">
                {services.map((o) => (
                  <li key={o.id}>
                    <Link href={`/services/${o.slug}`} className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${o.slug === sv.slug ? "bg-brand text-white" : "hover:bg-mist hover:text-brand"}`}>
                      {o.title}<ArrowRight className="size-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-mist py-24">
          <div className="container-x">
            <p className="eyebrow">Related projects</p>
            <h2 className="h-display mt-4 mb-12 text-4xl sm:text-5xl">{sv.title} <span className="text-brand">portfolio</span></h2>
            <ProjectGallery projects={related} showFilters={false} />
          </div>
        </section>
      )}
      <CtaBand title={s.ctaTitle} text={s.ctaText} phone={s.phone} />
    </>
  );
}
