"use client";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { waLink } from "@/lib/utils";

export default function WhatsAppButton({ number, message }: { number: string; message: string }) {
  const [tip, setTip] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setTip(true), 4000);
    const t2 = setTimeout(() => setTip(false), 12000);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3">
      <div className={`hidden rounded-2xl bg-white px-4 py-2.5 text-sm font-medium text-ink shadow-xl ring-1 ring-ink/5 transition-all duration-500 sm:block ${tip ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-4 opacity-0"}`}>
        Need a quote? Chat with us 👋
      </div>
      <a
        href={waLink(number, message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <WhatsAppIcon className="relative size-7" />
      </a>
    </div>
  );
}
