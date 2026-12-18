import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, ShieldCheck, Timer, Factory, PenTool, HardHat, Headphones, Smile, Quote } from "lucide-react";
import HeroSlider from "@/components/site/HeroSlider";
import ClientMarquee from "@/components/site/ClientMarquee";
import Reveal from "@/components/site/Reveal";
import MapEmbed from "@/components/site/MapEmbed";
import { SectionHeading, CtaBand } from "@/components/site/Section";
import { ServiceIcon } from "@/components/icons";
import { getClients, getMachines, getProjects, getServices, getSlides, getTestimonials } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import { lines } from "@/lib/utils";

export const revalidate = 3600;

const WHY_ICONS = [Award, ShieldCheck, Timer, Factory, PenTool, HardHat, Headphones, Smile];
const PROCESS = [
  ["Consult & Survey", "We understand your brief, visit the site and take precise measurements."],
  ["Design & Approve", "Our in-house designers create visuals and mock-ups for your approval."],
  ["Produce In-house", "Printing, laser cutting and fabrication in our Korangi facility."],
  ["Install & Support", "Our trained team installs on-site and supports you after handover."],
];

export default async function Home() {
  const [s, slides, services, projects, clients, machines, testimonials] = await Promise.all([
    getSettings(), getSlides(), getServices(), getProjects(), getClients(), getMachines(), getTestimonials(),
  ]);
  const featured = (projects.filter((p) => p.featured).length ? projects.filter((p) => p.featured) : projects).slice(0, 8);
  const stats = [1, 2, 3, 4].map((n) => ({ v: s[`stat${n}Value`], l: s[`stat${n}Label`] })).filter((x) => x.v);
  const why = lines(s.whyItems).map((l) => { const [t, d] = l.split("|").map((x) => x.trim()); return { t, d }; });

  return (
    <>
      <HeroSlider slides={slides} />

      {/* Intro + stats */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist">
              <Image src={s.aboutImage} alt={`${s.siteName} reception`} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="pixels absolute -bottom-8 -left-8 -z-10 size-48 opacity-50" />
            <div className="absolute -bottom-8 right-6 rounded-3xl bg-ink p-6 text-white shadow-2xl sm:right-10 sm:p-8">
              <p className="h-display text-6xl text-brand sm:text-7xl">{s.stat1Value}</p>
              <p className="mt-1 max-w-[10rem] text-sm font-medium uppercase tracking-wider text-white/70">{s.stat1Label}</p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow">About {s.siteName}</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl lg:text-6xl">{s.introTitle}</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/65">{s.introText}</p>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10">
              {stats.map((x) => (
                <div key={x.l} className="bg-white p-6">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-ink/50">{x.l}</dt>
                  <dd className="h-display mt-2 text-4xl text-ink">{x.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/about" className="btn-dark px-7 py-4">Our Story <ArrowRight className="size-4" /></Link>
              <Link href="/facility" className="btn-ghost px-7 py-4">Production Facility</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
        <div className="pixels absolute left-0 top-0 h-64 w-64 opacity-10" />
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading dark eyebrow="What we do" title={<>Integrated solutions <span className="text-brand">for every brand</span></>}
              text="From the first sketch to the final bolt — signage, printing, branding, cladding and fabrication, all produced under one roof." />
            <Link href="/services" className="btn-outline shrink-0 text-white">All Services <ArrowRight className="size-4" /></Link>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((sv, k) => (
              <Reveal key={sv.id} delay={(k % 4) * 80}>
                <Link href={`/services/${sv.slug}`} className="group relative flex h-full min-h-[260px] flex-col sm:min-h-[340px] overflow-hidden rounded-3xl border border-white/10 bg-ink-800 p-7 transition duration-500 hover:-translate-y-1 hover:border-brand/60">
                  {sv.image && <Image src={sv.image} alt="" fill sizes="(max-width:640px) 100vw, 25vw" className="object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-25" />}
                  <div className="relative flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white"><ServiceIcon name={sv.icon} className="size-7" /></span>
                    <span className="font-display text-5xl font-bold text-white/10">{String(k + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="relative mt-auto pt-10 font-display text-2xl font-bold uppercase leading-tight text-white">{sv.title}</h3>
                  <p className="relative mt-3 line-clamp-3 text-sm leading-relaxed text-white/60">{sv.summary}</p>
                  <span className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">Explore <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Selected projects" title={<>Work that <span className="text-brand">gets noticed</span></>} text={s.portfolioNote} />
            <Link href="/portfolio" className="btn-ghost shrink-0">View Full Portfolio <ArrowRight className="size-4" /></Link>
          </div>
          <div className="mt-14 grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, k) => (
              <Reveal key={p.id} delay={(k % 4) * 80} className={k === 0 ? "sm:col-span-2 sm:row-span-2" : k === 3 ? "lg:row-span-2" : ""}>
                <Link href={p.service ? `/portfolio?category=${p.service.slug}` : "/portfolio"} className="group relative block h-full overflow-hidden rounded-3xl bg-mist">
                  <Image src={p.image} alt={`${p.client} – ${p.title}`} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    {p.service && <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">{p.service.title}</p>}
                    <p className="mt-1 font-display text-2xl font-bold uppercase text-white">{p.client}</p>
                    <p className="text-sm text-white/70">{p.title}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-mist py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={`Why ${s.siteName}`} title={<>Your vision. Our expertise. <span className="text-brand">Exceptional results.</span></>} />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, k) => {
              const I = WHY_ICONS[k % WHY_ICONS.length];
              return (
                <Reveal key={w.t} delay={(k % 4) * 80}>
                  <div className="group h-full rounded-3xl bg-white p-7 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5">
                    <div className="flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-xl bg-ink text-brand transition group-hover:bg-brand group-hover:text-white"><I className="size-6" /></span>
                      <span className="font-display text-sm font-bold text-ink/25">{String(k + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold uppercase">{w.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">{w.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="How we work" title={<>From concept <span className="text-brand">to installation</span></>}
            text="A single accountable team manages your project at every stage — so quality, timelines and budgets stay under control." />
          <ol className="relative grid gap-4 sm:grid-cols-2">
            {PROCESS.map(([t, d], k) => (
              <li key={t} className="relative overflow-hidden rounded-3xl border border-ink/10 p-7">
                <span className="h-display absolute -right-2 -top-4 text-8xl text-brand/10">{k + 1}</span>
                <span className="inline-block rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">STEP {k + 1}</span>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase">{t}</h3>
                <p className="mt-2 text-sm text-ink/60">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Facility */}
      {machines.length > 0 && (
        <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
          <div className="container-x">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading dark eyebrow="Production facility" title={<>Modern machinery. <span className="text-brand">In-house control.</span></>}
                text="Our Korangi production facility is equipped for large-format printing, laser cutting, vinyl cutting and lamination — so we never depend on third parties for quality or timelines." />
              <Link href="/facility" className="btn-outline shrink-0 text-white">Explore Facility <ArrowRight className="size-4" /></Link>
            </div>
            <div className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
              {machines.map((m) => (
                <div key={m.id} className="group w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl bg-ink-800 sm:w-[45%] lg:w-[30%]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={m.image} alt={m.name} fill sizes="(max-width:640px) 80vw, 30vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand">{m.model}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">{m.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Clients */}
      <section className="py-24">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Trusted by" title={<>Brands we have <span className="text-brand">worked with</span></>} text={s.clientsNote} />
        </div>
        <div className="mt-12"><ClientMarquee clients={clients.filter((c) => c.logo)} /></div>
        <div className="mt-8 text-center"><Link href="/clients" className="btn-ghost">See all clients <ArrowRight className="size-4" /></Link></div>
      </section>

      {testimonials.length > 0 && (
        <section className="bg-mist py-24">
          <div className="container-x">
            <SectionHeading align="center" eyebrow="Testimonials" title="What our clients say" />
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.id} className="rounded-3xl bg-white p-8 ring-1 ring-ink/5">
                  <Quote className="size-8 text-brand" />
                  <blockquote className="mt-4 leading-relaxed text-ink/75">{t.quote}</blockquote>
                  <figcaption className="mt-6 font-display text-lg font-bold uppercase">{t.name}{t.company && <span className="block text-sm font-medium normal-case text-ink/50">{t.company}</span>}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={s.ctaTitle} text={s.ctaText} phone={s.phone} />

      <section className="container-x pb-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <MapEmbed query={s.officeMap} title={s.officeTitle} address={s.officeAddress} />
          {s.outletAddress && <MapEmbed query={s.outletMap} title={s.outletTitle} address={s.outletAddress} />}
        </div>
      </section>
    </>
  );
}
