"use client";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, LoaderCircle, Paperclip, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { waLink } from "@/lib/utils";

type Props = { services: string[]; whatsapp: string; compact?: boolean; defaultService?: string };

export default function QuoteForm({ services, whatsapp, compact = false, defaultService = "" }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");
  const [fileName, setFileName] = useState("");
  const started = useRef(Date.now());
  const serviceRef = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("service");
    if (q && serviceRef.current && services.includes(q)) serviceRef.current.value = q;
  }, [services]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("elapsed", String(Date.now() - started.current));
    fd.set("source", compact ? "contact" : "quote");
    const file = fd.get("attachment") as File | null;
    if (file && file.size > 4 * 1024 * 1024) { setState("error"); setError("Attachment must be smaller than 4 MB."); return; }
    setState("sending"); setError("");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again or contact us on WhatsApp.");
      setSummary(
        `Hello, I just sent a quotation request.\nName: ${fd.get("name")}\nService: ${fd.get("service") || "-"}\nDetails: ${fd.get("message")}`,
      );
      setState("done");
      form.reset(); setFileName("");
    } catch (err) {
      setState("error"); setError((err as Error).message);
    }
  }

  if (state === "done")
    return (
      <div className="rounded-3xl border border-ink/10 bg-white p-8 text-center shadow-sm sm:p-12">
        <CheckCircle2 className="mx-auto size-16 text-brand" />
        <h3 className="h-display mt-5 text-4xl">Thank you!</h3>
        <p className="mx-auto mt-3 max-w-md text-ink/65">Your enquiry has been received. Our team will contact you shortly with a quotation.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={waLink(whatsapp, summary)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-95"><WhatsAppIcon className="size-5" />Also send on WhatsApp</a>
          <button onClick={() => { setState("idle"); started.current = Date.now(); }} className="btn-ghost">Send another enquiry</button>
        </div>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid min-w-0 grid-cols-1 gap-5 rounded-3xl border border-ink/10 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-10" noValidate={false}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div><label className="label" htmlFor="q-name">Full name *</label><input id="q-name" name="name" required maxLength={100} className="input" placeholder="Your name" /></div>
      <div><label className="label" htmlFor="q-company">Company</label><input id="q-company" name="company" maxLength={120} className="input" placeholder="Company / brand" /></div>
      <div><label className="label" htmlFor="q-phone">Phone / WhatsApp *</label><input id="q-phone" name="phone" type="tel" required maxLength={30} pattern="[0-9+\-\s()]{7,}" className="input" placeholder="03XX-XXXXXXX" /></div>
      <div><label className="label" htmlFor="q-email">Email</label><input id="q-email" name="email" type="email" maxLength={120} className="input" placeholder="you@company.com" /></div>
      <div className={compact ? "sm:col-span-2" : ""}>
        <label className="label" htmlFor="q-service">Service required</label>
        <select ref={serviceRef} id="q-service" name="service" defaultValue={defaultService} className="input">
          <option value="">Select a service</option>
          {services.map((s) => <option key={s}>{s}</option>)}
          <option>Other</option>
        </select>
      </div>
      {!compact && (
        <>
          <div><label className="label" htmlFor="q-location">Project location</label><input id="q-location" name="location" maxLength={120} className="input" placeholder="e.g. Clifton, Karachi" /></div>
          <div><label className="label" htmlFor="q-size">Size / quantity</label><input id="q-size" name="size" maxLength={120} className="input" placeholder="e.g. 20ft × 4ft, 2 signs" /></div>
          <div><label className="label" htmlFor="q-deadline">Required by</label><input id="q-deadline" name="deadline" type="date" className="input" /></div>
        </>
      )}
      <div className="sm:col-span-2"><label className="label" htmlFor="q-message">Project details *</label><textarea id="q-message" name="message" required rows={5} maxLength={3000} className="input resize-y" placeholder="Tell us about your project — type of sign/print, material, illumination, installation needs…" /></div>
      {!compact && (
        <div className="sm:col-span-2">
          <label className="flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border border-dashed border-ink/20 px-4 py-4 text-sm text-ink/60 transition hover:border-brand hover:text-brand">
            <Paperclip className="size-4 shrink-0" />
            <span className="truncate">{fileName || "Attach artwork, logo or site photo (optional · JPG, PNG, PDF · max 4 MB)"}</span>
            <input type="file" name="attachment" accept="image/*,application/pdf" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} />
          </label>
        </div>
      )}
      {state === "error" && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2" role="alert">{error}</p>}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink/50">We respect your privacy. Your details are only used to respond to your enquiry.</p>
        <button type="submit" disabled={state === "sending"} className="btn-primary px-8 py-4">
          {state === "sending" ? <><LoaderCircle className="size-4 animate-spin" />Sending…</> : <><Send className="size-4" />{compact ? "Send Message" : "Request Quotation"}</>}
        </button>
      </div>
    </form>
  );
}
