import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, text, align = "left", dark = false, className }: {
  eyebrow?: string; title: React.ReactNode; text?: string; align?: "left" | "center"; dark?: boolean; className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow", align === "center" && "justify-center")}>{eyebrow}</p>}
      <h2 className={cn("h-display mt-4 text-4xl sm:text-5xl lg:text-6xl", dark ? "text-white" : "text-ink")}>{title}</h2>
      {text && <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-white/65" : "text-ink/65")}>{text}</p>}
    </div>
  );
}

export function PageHero({ title, eyebrow, text, image, crumbs }: {
  title: string; eyebrow?: string; text?: string; image?: string; crumbs: { href?: string; label: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {image && <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-30" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="pixels absolute -right-10 bottom-0 -z-10 h-48 w-80 opacity-30" />
      <div className="container-x py-20 sm:py-28">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-white/50">
          <Link href="/" className="hover:text-brand">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight className="size-3" />
              {c.href ? <Link href={c.href} className="hover:text-brand">{c.label}</Link> : <span className="text-brand">{c.label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="h-display mt-3 max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{text}</p>}
      </div>
      <div className="h-1.5 bg-gradient-to-r from-brand via-brand-400 to-transparent" />
    </section>
  );
}

export function CtaBand({ title, text, phone }: { title: string; text: string; phone?: string }) {
  return (
    <section className="container-x py-20">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand px-6 py-14 text-white sm:px-14 sm:py-16">
        <div className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-white/10" />
        <div className="absolute -bottom-32 right-40 -z-10 size-72 rounded-full bg-ink/10" />
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
            <p className="mt-4 max-w-2xl text-white/85 sm:text-lg">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/quote" className="btn bg-ink px-7 py-4 text-white hover:bg-ink-700">Request a Quote <ArrowRight className="size-4" /></Link>
            {phone && <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="btn border border-white/60 px-7 py-4 hover:bg-white hover:text-brand">Call {phone}</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
