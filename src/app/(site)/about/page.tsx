import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Target, Check } from "lucide-react";
import { PageHero, SectionHeading, CtaBand } from "@/components/site/Section";
import Reveal from "@/components/site/Reveal";
import { getSettings } from "@/lib/settings";
import { lines } from "@/lib/utils";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "About Us",
  description: "18 years of experience in printing, branding and signage. Learn about Sign Click Graphix — our story, vision, mission and values.",
  alternates: { canonical: "/about" },
};

export default async function About() {
  const s = await getSettings();
  const milestones = lines(s.milestones).map((l) => { const [y, t, d] = l.split("|").map((x) => x.trim()); return { y, t, d }; });
  return (
    <>
      <PageHero title="Built on experience. Driven by quality." eyebrow="About us" image="/images/site/reception.jpg" crumbs={[{ label: "About" }]} />

      <section className="py-24">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Company overview</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl">{s.siteName}</h2>
            <div className="prose-site mt-6 text-lg">{s.aboutText.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}</div>
          </Reveal>
          <Reveal delay={150} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src={s.aboutImage} alt={s.siteName} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="pixels absolute -right-6 -top-6 -z-10 size-40 opacity-60" />
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="container-x">
          <SectionHeading dark eyebrow="Our journey" title={<>Milestones that <span className="text-brand">shaped us</span></>} />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {milestones.map((m, k) => (
              <Reveal key={m.y + m.t} delay={k * 100}>
                <div className="relative h-full rounded-3xl border border-white/10 p-8">
                  <p className="h-display text-6xl text-brand">{m.y}</p>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase text-white">{m.t}</h3>
                  <p className="mt-2 text-white/60">{m.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-brand p-10 text-white">
            <Eye className="size-10" />
            <h3 className="h-display mt-6 text-4xl">Our Vision</h3>
            <p className="mt-4 text-lg text-white/90">{s.vision}</p>
          </div>
          <div className="rounded-3xl bg-ink p-10 text-white">
            <Target className="size-10 text-brand" />
            <h3 className="h-display mt-6 text-4xl">Our Mission</h3>
            <p className="mt-4 text-lg text-white/75">{s.mission}</p>
          </div>
          <div className="rounded-3xl border border-ink/10 p-10">
            <h3 className="h-display text-4xl">Core Values</h3>
            <ul className="mt-6 space-y-3">
              {lines(s.values).map((v) => (
                <li key={v} className="flex items-center gap-3 font-medium"><span className="grid size-7 place-items-center rounded-full bg-brand/10 text-brand"><Check className="size-4" /></span>{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title={s.ctaTitle} text={s.ctaText} phone={s.phone} />
    </>
  );
}
