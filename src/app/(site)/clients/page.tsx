import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, CtaBand } from "@/components/site/Section";
import { getClients } from "@/lib/data";
import { getSettings } from "@/lib/settings";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Our Valued Clients",
  description: "Banks, telecom brands, healthcare, restaurants and retail businesses that trust Sign Click Graphix for signage, printing and branding.",
  alternates: { canonical: "/clients" },
};

const SEGMENTS = ["Local Retail Businesses", "Commercial Shops & Showrooms", "Small & Medium Enterprises (SMEs)", "Independent Business Owners", "Exhibitions & Trade Shows", "Corporate Events & Conferences", "Event Branding & Promotional Displays", "Walk-in & Customized Printing Customers"];

export default async function Clients() {
  const [s, clients] = await Promise.all([getSettings(), getClients()]);
  const groups = [...new Set(clients.map((c) => c.category || "Clients"))];
  return (
    <>
      <PageHero title="Our valued clients" eyebrow="Trusted partnerships" text={s.clientsNote} image="/images/projects/dib-branch-signage.jpg" crumbs={[{ label: "Clients" }]} />
      <section className="py-24">
        <div className="container-x space-y-20">
          {groups.map((g, gi) => (
            <div key={g}>
              <div className="flex items-baseline gap-4">
                <span className="h-display text-5xl text-brand">{String(gi + 1).padStart(2, "0")}</span>
                <h2 className="h-display text-3xl sm:text-4xl">{g}{g.endsWith("s") ? "" : "s"}</h2>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {clients.filter((c) => (c.category || "Clients") === g).map((c) => {
                  const inner = c.logo ? (
                    <Image src={c.logo} alt={c.name} width={180} height={72} className="max-h-16 w-auto object-contain" />
                  ) : (
                    <span className="text-center font-display text-xl font-bold uppercase leading-tight text-ink/80">{c.name}</span>
                  );
                  const cls = "grid h-32 place-items-center rounded-2xl border border-ink/10 bg-white p-5 transition hover:-translate-y-1 hover:border-brand hover:shadow-lg";
                  return c.website ? (
                    <a key={c.id} href={c.website} target="_blank" rel="noopener noreferrer" className={cls} title={c.name}>{inner}</a>
                  ) : (
                    <div key={c.id} className={cls} title={c.name}>{inner}</div>
                  );
                })}
              </div>
            </div>
          ))}
          <div>
            <div className="flex items-baseline gap-4">
              <span className="h-display text-5xl text-brand">{String(groups.length + 1).padStart(2, "0")}</span>
              <h2 className="h-display text-3xl sm:text-4xl">Local businesses & events</h2>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SEGMENTS.map((x) => <li key={x} className="rounded-2xl bg-mist px-5 py-4 font-medium">{x}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand title={s.ctaTitle} text={s.ctaText} phone={s.phone} />
    </>
  );
}
