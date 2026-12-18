"use client";
import { useFormStatus } from "react-dom";
import { CircleCheck, LoaderCircle, Save, Trash2, TriangleAlert } from "lucide-react";
import { useTransition } from "react";

export function SubmitButton({ children = "Save changes", className = "" }: { children?: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`btn-primary ${className}`}>
      {pending ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
      {pending ? "Saving…" : children}
    </button>
  );
}

export function FormMessage({ state }: { state?: { ok?: boolean; error?: string; message?: string } }) {
  if (!state) return null;
  if (state.error) return <p className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert"><TriangleAlert className="size-4" />{state.error}</p>;
  if (state.ok) return <p className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700" role="status"><CircleCheck className="size-4" />{state.message || "Saved"}</p>;
  return null;
}

export function ConfirmButton({ action, label = "Delete", confirmText = "Are you sure? This cannot be undone.", className = "" }: { action: () => Promise<void>; label?: string; confirmText?: string; className?: string }) {
  const [pending, start] = useTransition();
  return (
    <button type="button" disabled={pending} onClick={() => confirm(confirmText) && start(() => action())}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 ${className}`}>
      {pending ? <LoaderCircle className="size-4 animate-spin" /> : <Trash2 className="size-4" />}{label}
    </button>
  );
}

export function Toggle({ checked, action, label }: { checked: boolean; action: (v: boolean) => Promise<void>; label: string }) {
  const [pending, start] = useTransition();
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={pending} onClick={() => start(() => action(!checked))}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? "bg-emerald-500" : "bg-ink/20"} ${pending ? "opacity-50" : ""}`}>
      <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all ${checked ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}
