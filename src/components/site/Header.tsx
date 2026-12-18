"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail, Clock } from "lucide-react";
import { cn, telLink } from "@/lib/utils";
import { NAV } from "@/lib/nav";


type Props = { logo: string; siteName: string; phone: string; email: string; hours: string; announcement: string };

export default function Header({ logo, siteName, phone, email, hours, announcement }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <>
      {announcement && (
        <div className="bg-brand px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">{announcement}</div>
      )}
      <div className="hidden bg-ink text-white/70 lg:block">
        <div className="container-x flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a href={telLink(phone)} className="flex items-center gap-2 hover:text-brand"><Phone className="size-3.5 text-brand" />{phone}</a>
            <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-brand"><Mail className="size-3.5 text-brand" />{email}</a>
          </div>
          <div className="flex items-center gap-2"><Clock className="size-3.5 text-brand" />{hours}</div>
        </div>
      </div>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled ? "border-ink/10 bg-white/90 shadow-sm backdrop-blur-xl" : "border-transparent bg-white",
        )}
      >
        <div className={cn("container-x flex items-center justify-between transition-all", scrolled ? "h-16" : "h-20")}>
          <Link href="/" className="flex shrink-0 items-center" aria-label={`${siteName} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt={siteName} className={cn("w-auto transition-all", scrolled ? "h-10" : "h-12")} />
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "relative px-3.5 py-2 font-display text-[15px] font-semibold uppercase tracking-wider transition-colors",
                  active(n.href) ? "text-brand" : "text-ink/80 hover:text-brand",
                )}
              >
                {n.label}
                {active(n.href) && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 bg-brand" />}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/quote" className="btn-primary hidden sm:inline-flex">Get a Quote</Link>
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid size-11 place-items-center rounded-full bg-ink text-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-ink/95 backdrop-blur transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav className="container-x flex h-full flex-col justify-center gap-1 pt-20" aria-label="Mobile">
          {NAV.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              className={cn(
                "h-display border-b border-white/10 py-3 text-4xl transition-all duration-500",
                open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0",
                active(n.href) ? "text-brand" : "text-white",
              )}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/quote" className="btn-primary mt-8 w-full py-4 text-base">Get a Free Quote</Link>
          <a href={telLink(phone)} className="mt-4 text-center text-white/70">{phone}</a>
        </nav>
      </div>
    </>
  );
}
