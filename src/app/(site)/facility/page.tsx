import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionHeading, CtaBand } from "@/components/site/Section";
import Reveal from "@/components/site/Reveal";
import { getMachines } from "@/lib/data";
import { getSettings } from "@/lib/settings";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Production Facility & Machinery",
  description: "In-house production facility in Korangi, Karachi with large-format printers, Roland VersaEXPRESS, 130W laser cutter, vinyl plotter and lamination.",
  alternates: { canonical: "/facility" },
};

export default async function Facility() {
  const [s, machines] = await Promise.all([getSettings(), getMachines()]);
  return (
    <>
      <PageHero title="Machinery & production facility" eyebrow="In-house production" text="Quality and timelines we control — because everything is produced in our own facility." image="/images/machines/production-floor.jpg" crumbs={[{ label: "Facility" }]} />
      <section className="py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <SectionHeading eyebrow="Korangi, Karachi" title={<>Our production <span className="text-brand">facility</span></>}
            text={`${s.officeTitle}: ${s.officeAddress} From printing and lamination to laser cutting and fabrication, our team produces every job in-house using modern equipment and quality materials.`} />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src="/images/machines/production-floor.jpg" alt="Production floor" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="bg-ink py-24">
        <div className="container-x">
          <SectionHeading dark eyebrow="Equipment" title={<>In-house production <span className="text-brand">equipment</span></>} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {machines.map((m, k) => (
              <Reveal key={m.id} delay={(k % 3) * 100}>
                <article className="group h-full overflow-hidden rounded-3xl bg-ink-800 ring-1 ring-white/10">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={m.image} alt={m.name} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-5 top-5 rounded-full bg-brand px-3 py-1 font-display text-sm font-bold text-white">{String(k + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="p-7">
                    {m.model && <p className="text-xs font-semibold uppercase tracking-widest text-brand">{m.model}</p>}
                    <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">{m.name}</h3>
                    {m.description && <p className="mt-3 text-sm leading-relaxed text-white/60">{m.description}</p>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={s.ctaTitle} text={s.ctaText} phone={s.phone} />
    </>
  );
}
