import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero, CtaBand } from "@/components/site/Section";
import Reveal from "@/components/site/Reveal";
import { ServiceIcon } from "@/components/icons";
import { getServices } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { cn, lines } from "@/lib/utils";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Services – Signage, Digital Printing, ACM Cladding & Branding",
  description: "Indoor & outdoor signage, digital printing, corporate branding, ACM cladding, laser cutting & acrylic fabrication, vehicle branding and installation in Karachi.",
  alternates: { canonical: "/services" },
};

export default async function Services() {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  return (
    <>
      <PageHero title="Our services & solutions" eyebrow="What we do" text="Everything your brand needs to be seen — designed, produced and installed by one team." image="/images/projects/salt-rooftop-letters.jpg" crumbs={[{ label: "Services" }]} />
      <section className="py-24">
        <div className="container-x space-y-24">
          {services.map((sv, k) => (
            <Reveal key={sv.id}>
              <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Link href={`/services/${sv.slug}`} className={cn("group relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-mist", k % 2 === 1 && "lg:order-2")}>
                  {sv.image && <Image src={sv.image} alt={sv.title} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />}
                  <span className="absolute left-6 top-6 grid size-16 place-items-center rounded-2xl bg-brand text-white shadow-lg"><ServiceIcon name={sv.icon} className="size-8" /></span>
                </Link>
                <div>
                  <p className="font-display text-6xl font-bold text-brand/20">{String(k + 1).padStart(2, "0")}</p>
                  <h2 className="h-display mt-2 text-4xl sm:text-5xl"><Link href={`/services/${sv.slug}`} className="hover:text-brand">{sv.title}</Link></h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink/65">{sv.summary}</p>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {lines(sv.features).slice(0, 6).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm font-medium"><Check className="size-4 shrink-0 text-brand" />{f}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={`/services/${sv.slug}`} className="btn-dark">Learn more <ArrowRight className="size-4" /></Link>
                    <Link href={`/quote?service=${encodeURIComponent(sv.title)}`} className="btn-ghost">Get a quote</Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title={s.ctaTitle} text={s.ctaText} phone={s.phone} />
    </>
  );
}
