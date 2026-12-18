"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Slide = { id: string; eyebrow: string; title: string; subtitle: string; image: string };

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);
  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [go, n, i]);
  if (!n) return null;

  return (
    <section className="relative isolate h-[88svh] min-h-[560px] overflow-hidden bg-ink" aria-roledescription="carousel">
      {slides.map((s, k) => (
        <div key={s.id} className={cn("absolute inset-0 transition-opacity duration-1000", k === i ? "opacity-100" : "opacity-0")} aria-hidden={k !== i}>
          <Image src={s.image} alt={s.title} fill priority={k === 0} sizes="100vw" className={cn("object-cover", k === i && "animate-ken")} />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        </div>
      ))}
      <div className="pixels absolute right-0 top-0 h-full w-1/3 opacity-[0.12]" />

      <div className="container-x relative flex h-full flex-col justify-center">
        {slides.map((s, k) =>
          k === i ? (
            <div key={s.id} className="max-w-3xl">
              <p className="eyebrow animate-fade-up">{s.eyebrow}</p>
              <h1 className="h-display mt-5 animate-fade-up text-5xl text-white [animation-delay:120ms] sm:text-7xl lg:text-8xl">
                {s.title}
              </h1>
              <p className="mt-6 max-w-xl animate-fade-up text-lg text-white/75 [animation-delay:240ms]">{s.subtitle}</p>
              <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:360ms]">
                <Link href="/quote" className="btn-primary px-7 py-4">Get a Free Quote <ArrowRight className="size-4" /></Link>
                <Link href="/portfolio" className="btn-outline px-7 py-4 text-white">View Our Work</Link>
              </div>
            </div>
          ) : null,
        )}
      </div>

      {n > 1 && (
        <div className="absolute inset-x-0 bottom-8">
          <div className="container-x flex items-center justify-between">
            <div className="flex gap-2">
              {slides.map((s, k) => (
                <button key={s.id} onClick={() => setI(k)} aria-label={`Go to slide ${k + 1}`}
                  className={cn("h-1.5 rounded-full transition-all duration-500", k === i ? "w-12 bg-brand" : "w-6 bg-white/30 hover:bg-white/60")} />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => go(-1)} aria-label="Previous slide" className="grid size-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-brand hover:bg-brand"><ChevronLeft className="size-5" /></button>
              <button onClick={() => go(1)} aria-label="Next slide" className="grid size-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-brand hover:bg-brand"><ChevronRight className="size-5" /></button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
