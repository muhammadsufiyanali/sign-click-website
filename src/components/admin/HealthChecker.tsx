"use client";
import { useState } from "react";
import { CircleCheck, CircleX, LoaderCircle, Play, TriangleAlert } from "lucide-react";

type Row = { url: string; label: string; status: "wait" | "ok" | "warn" | "fail"; info: string };

export default function HealthChecker({ pages, images }: { pages: { url: string; label: string; kind: "html" | "json" | "xml" | "text" }[]; images: { url: string; label: string }[] }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [imgRows, setImgRows] = useState<Row[]>([]);
  const [running, setRunning] = useState(false);

  async function run() {
    setRunning(true);
    setRows(pages.map((p) => ({ url: p.url, label: p.label, status: "wait", info: "" })));
    setImgRows([]);
    await Promise.all(
      pages.map(async (p, i) => {
        const t = performance.now();
        let row: Row;
        try {
          const r = await fetch(p.url, { cache: "no-store" });
          const ms = Math.round(performance.now() - t);
          const body = await r.text();
          let status: Row["status"] = r.ok ? "ok" : "fail";
          let info = `HTTP ${r.status} · ${ms} ms`;
          if (r.ok && p.kind === "html") {
            const title = body.match(/<title>([^<]*)<\/title>/)?.[1];
            if (!title) { status = "warn"; info += " · missing <title>"; }
            else info += ` · “${(new DOMParser().parseFromString(title, "text/html").body.textContent || title).slice(0, 60)}”`;
            if (!/name="description"/.test(body)) { status = "warn"; info += " · missing meta description"; }
          }
          if (r.ok && p.kind === "json") { try { JSON.parse(body); } catch { status = "fail"; info += " · invalid JSON"; } }
          if (r.ok && ms > 3000 && status === "ok") { status = "warn"; info += " · slow"; }
          row = { url: p.url, label: p.label, status, info };
        } catch (e) {
          row = { url: p.url, label: p.label, status: "fail", info: (e as Error).message };
        }
        setRows((prev) => prev.map((x, k) => (k === i ? row : x)));
      }),
    );
    const res = await Promise.all(
      images.map(
        (im) =>
          new Promise<Row>((resolve) => {
            const img = new Image();
            const t = setTimeout(() => resolve({ ...im, status: "fail", info: "timeout" }), 15000);
            img.onload = () => { clearTimeout(t); resolve({ ...im, status: "ok", info: `${img.naturalWidth}×${img.naturalHeight}` }); };
            img.onerror = () => { clearTimeout(t); resolve({ ...im, status: "fail", info: "image not loading" }); };
            img.src = im.url;
          }),
      ),
    );
    setImgRows(res);
    setRunning(false);
  }

  const icon = (s: Row["status"]) =>
    s === "ok" ? <CircleCheck className="size-5 text-emerald-500" /> : s === "warn" ? <TriangleAlert className="size-5 text-amber-500" /> : s === "fail" ? <CircleX className="size-5 text-red-500" /> : <LoaderCircle className="size-5 animate-spin text-ink/30" />;
  const failedImgs = imgRows.filter((r) => r.status !== "ok");
  const summary = rows.length ? { ok: rows.filter((r) => r.status === "ok").length, warn: rows.filter((r) => r.status === "warn").length, fail: rows.filter((r) => r.status === "fail").length } : null;

  return (
    <section className="rounded-2xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase">Live page & image test</h2>
          <p className="text-sm text-ink/55">Opens every page, API and image of the website and reports anything broken.</p>
        </div>
        <button onClick={run} disabled={running} className="btn-primary">{running ? <LoaderCircle className="size-4 animate-spin" /> : <Play className="size-4" />}{running ? "Testing…" : rows.length ? "Run again" : "Run full test"}</button>
      </div>
      {summary && (
        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-emerald-50 p-4"><p className="h-display text-3xl text-emerald-600">{summary.ok}</p><p className="text-xs text-emerald-700">Working</p></div>
          <div className="rounded-xl bg-amber-50 p-4"><p className="h-display text-3xl text-amber-600">{summary.warn}</p><p className="text-xs text-amber-700">Warnings</p></div>
          <div className="rounded-xl bg-red-50 p-4"><p className="h-display text-3xl text-red-600">{summary.fail}</p><p className="text-xs text-red-700">Broken</p></div>
        </div>
      )}
      {rows.length > 0 && (
        <ul className="mt-6 divide-y divide-ink/5 rounded-xl ring-1 ring-ink/5">
          {rows.map((r) => (
            <li key={r.url} className="flex items-center gap-3 px-4 py-3 text-sm">
              {icon(r.status)}
              <a href={r.url} target="_blank" className="w-40 shrink-0 truncate font-semibold hover:text-brand sm:w-56">{r.label}</a>
              <span className="min-w-0 flex-1 truncate text-ink/50">{r.info || r.url}</span>
            </li>
          ))}
        </ul>
      )}
      {imgRows.length > 0 && (
        <div className="mt-6 rounded-xl p-4 ring-1 ring-ink/5">
          <p className="flex items-center gap-2 font-semibold">{failedImgs.length ? <CircleX className="size-5 text-red-500" /> : <CircleCheck className="size-5 text-emerald-500" />}Images: {imgRows.length - failedImgs.length} of {imgRows.length} loading correctly</p>
          {failedImgs.map((r) => <p key={r.url} className="mt-2 text-sm text-red-600">✗ {r.label} — {r.url}</p>)}
        </div>
      )}
    </section>
  );
}
