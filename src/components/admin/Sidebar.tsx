"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, Settings, Images, Layers, FolderKanban, Users, Factory, Quote, Inbox, Activity, KeyRound, LogOut, Menu, X, ExternalLink } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";

const ITEMS = [
  { href: "/admin", label: "Dashboard", I: LayoutDashboard },
  { href: "/admin/enquiries", label: "Enquiries", I: Inbox, badge: true },
  { href: "/admin/settings", label: "Site Settings", I: Settings },
  { href: "/admin/slides", label: "Homepage Slider", I: Images },
  { href: "/admin/services", label: "Services", I: Layers },
  { href: "/admin/projects", label: "Portfolio", I: FolderKanban },
  { href: "/admin/clients", label: "Clients", I: Users },
  { href: "/admin/machines", label: "Machinery", I: Factory },
  { href: "/admin/testimonials", label: "Testimonials", I: Quote },
  { href: "/admin/health", label: "Website Health", I: Activity },
  { href: "/admin/account", label: "Account & Password", I: KeyRound },
];

export default function Sidebar({ logo, newCount, email }: { logo: string; newCount: number; email: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const active = (h: string) => (h === "/admin" ? path === "/admin" : path.startsWith(h));

  const nav = (
    <div className="flex h-full flex-col">
      <div className="flex h-20 items-center border-b border-white/10 px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="" className="h-10 w-auto" />
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-4" aria-label="Admin">
        {ITEMS.map(({ href, label, I, badge }) => (
          <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${active(href) ? "bg-brand text-white" : "text-white/65 hover:bg-white/5 hover:text-white"}`}>
            <I className="size-4.5 shrink-0" /><span className="flex-1">{label}</span>
            {badge && newCount > 0 && <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${active(href) ? "bg-white text-brand" : "bg-brand text-white"}`}>{newCount}</span>}
          </Link>
        ))}
      </nav>
      <div className="space-y-1 border-t border-white/10 p-4">
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/65 hover:bg-white/5 hover:text-white"><ExternalLink className="size-4" />View website</a>
        <form action={logoutAction}><button className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-white/65 hover:bg-white/5 hover:text-white"><LogOut className="size-4" />Log out</button></form>
        <p className="truncate px-4 pt-2 text-xs text-white/35">{email}</p>
      </div>
    </div>
  );

  return (
    <>
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between bg-ink px-4 lg:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="" className="h-9 w-auto" />
        <button onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-lg text-white" aria-label="Open menu"><Menu /></button>
      </div>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 bg-ink lg:block">{nav}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-ink">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-5 text-white" aria-label="Close menu"><X /></button>
            {nav}
          </aside>
        </div>
      )}
    </>
  );
}
