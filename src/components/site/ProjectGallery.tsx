"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

type P = { id: string; title: string; client: string; image: string; location: string; description: string; service: { slug: string; title: string } | null };

export default function ProjectGallery({ projects, showFilters = true, initial = "all", syncUrl = false }: { projects: P[]; showFilters?: boolean; initial?: string; syncUrl?: boolean }) {
  const cats = useMemo(() => {
    const m = new Map<string, string>();
    projects.forEach((p) => p.service && m.set(p.service.slug, p.service.title));
    return [...m.entries()];
  }, [projects]);
  const [cat, setCatState] = useState(initial);
  useEffect(() => {
    if (!syncUrl) return;
    const c = new URLSearchParams(window.location.search).get("category");
    if (c) setCatState(c);
  }, [syncUrl]);
  const setCat = (c: string) => {
    setCatState(c);
    if (syncUrl) window.history.replaceState(null, "", c === "all" ? window.location.pathname : `?category=${c}`);
  };
  const list = cat === "all" ? projects : projects.filter((p) => p.service?.slug === cat);
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)), [list.length]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, step]);

  const cur = open !== null ? list[open] : null;

  return (
    <div>
      {showFilters && cats.length > 1 && (
        <div className="mb-10 flex flex-wrap gap-2" role="tablist">
          {[["all", "All Work"] as [string, string], ...cats].map(([slug, title]) => (
            <button key={slug} role="tab" aria-selected={cat === slug} onClick={() => setCat(slug)}
              className={cn("rounded-full px-5 py-2.5 text-sm font-semibold transition",
                cat === slug ? "bg-ink text-white" : "bg-mist text-ink/70 hover:bg-brand-50 hover:text-brand")}>
              {title}
            </button>
          ))}
        </div>
      )}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {list.map((p, k) => (
          <button key={p.id} onClick={() => setOpen(k)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-mist text-left">
            <Image src={p.image} alt={`${p.client} – ${p.title}`} width={800} height={600} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
              className="h-auto w-full transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-90 transition group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              {p.service && <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">{p.service.title}</p>}
              <p className="mt-1 font-display text-2xl font-bold uppercase leading-tight text-white">{p.client}</p>
              <p className="text-sm text-white/75">{p.title}</p>
            </div>
            <span className="absolute right-4 top-4 grid size-10 scale-75 place-items-center rounded-full bg-brand text-white opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
              <Maximize2 className="size-4" />
            </span>
          </button>
        ))}
      </div>
      {!list.length && <p className="py-20 text-center text-ink/50">No projects in this category yet.</p>}

      {cur && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur" role="dialog" aria-modal="true" aria-label={cur.title} onClick={() => setOpen(null)}>
          <button className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-brand" aria-label="Close" onClick={() => setOpen(null)}><X /></button>
          <button className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-brand sm:left-6" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }}><ChevronLeft /></button>
          <button className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-brand sm:right-6" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }}><ChevronRight /></button>
          <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[72vh] w-[88vw] max-w-5xl">
              <Image src={cur.image} alt={cur.title} fill sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="mt-4 text-center text-white">
              <p className="font-display text-2xl font-bold uppercase">{cur.client} <span className="text-brand">|</span> {cur.title}</p>
              {(cur.description || cur.location) && <p className="mt-1 text-sm text-white/60">{[cur.description, cur.location].filter(Boolean).join(" · ")}</p>}
              <p className="mt-1 text-xs text-white/40">{(open ?? 0) + 1} / {list.length}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
