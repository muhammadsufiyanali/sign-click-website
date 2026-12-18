"use client";
import { useRef, useState } from "react";
import { ImageUp, LoaderCircle, Link2, X } from "lucide-react";

async function shrink(file: File): Promise<Blob> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 600 * 1024) return file;
  const bmp = await createImageBitmap(file);
  const max = 2000;
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  const type = file.type === "image/jpeg" ? "image/jpeg" : "image/webp";
  return new Promise((res) => c.toBlob((b) => res(b || file), type, 0.85));
}

export default function ImageInput({ name, defaultValue = "", required, dark }: { name: string; defaultValue?: string; required?: boolean; dark?: boolean }) {
  const [url, setUrl] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [manual, setManual] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  async function upload(f: File) {
    setBusy(true); setErr("");
    try {
      const blob = await shrink(f);
      if (blob.size > 4 * 1024 * 1024) throw new Error("Image is larger than 4 MB even after compression");
      const ext = blob.type.split("/")[1] || "img";
      const fd = new FormData();
      fd.append("file", new File([blob], f.name.replace(/\.\w+$/, "") + "." + (ext === "jpeg" ? "jpg" : ext), { type: blob.type }));
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Upload failed");
      setUrl(j.url);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  }

  return (
    <div>
      <input type="hidden" name={name} value={url} required={required} />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className={`relative grid h-28 w-44 shrink-0 place-items-center overflow-hidden rounded-xl border border-ink/10 ${dark ? "bg-ink" : "bg-[conic-gradient(#f2f2f2_25%,#fff_0_50%,#f2f2f2_0_75%,#fff_0)] bg-[length:16px_16px]"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {url ? <img src={url} alt="" className="max-h-full max-w-full object-contain" /> : <span className="text-xs text-ink/40">No image</span>}
          {busy && <div className="absolute inset-0 grid place-items-center bg-white/70"><LoaderCircle className="size-6 animate-spin text-brand" /></div>}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => ref.current?.click()} disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink-700 disabled:opacity-50">
              <ImageUp className="size-4" />{url ? "Replace image" : "Upload image"}
            </button>
            <button type="button" onClick={() => setManual((m) => !m)} className="inline-flex items-center gap-2 rounded-lg border border-ink/15 px-3 py-2 text-sm hover:border-brand hover:text-brand"><Link2 className="size-4" />URL</button>
            {url && !required && <button type="button" onClick={() => setUrl("")} className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"><X className="size-4" />Remove</button>}
          </div>
          {manual && <input value={url} onChange={(e) => setUrl(e.target.value)} className="input py-2" placeholder="https://… or /images/…" />}
          {err && <p className="text-sm text-red-600">{err}</p>}
          <p className="text-xs text-ink/45">JPG, PNG, WebP or SVG · large photos are compressed automatically</p>
        </div>
      </div>
      <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
    </div>
  );
}
