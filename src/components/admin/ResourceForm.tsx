"use client";
import { useActionState } from "react";
import Link from "next/link";
import type { RField } from "@/lib/resources";
import { saveResourceAction, type ActionState } from "@/app/admin/actions";
import { ServiceIcon, SERVICE_ICON_OPTIONS } from "@/components/icons";
import ImageInput from "./ImageInput";
import { FormMessage, SubmitButton } from "./ui";

type Props = { resourceKey: string; id: string | null; fields: RField[]; values: Record<string, unknown>; services: { id: string; title: string }[] };

export default function ResourceForm({ resourceKey, id, fields, values, services }: Props) {
  const bound = saveResourceAction.bind(null, resourceKey, id) as (s: ActionState, fd: FormData) => Promise<ActionState>;
  const [state, action] = useActionState(bound, undefined);
  const v = (n: string) => values[n];

  return (
    <form action={action} className="rounded-2xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            {f.type === "boolean" ? (
              <label className="flex cursor-pointer items-center gap-3 pt-6">
                <input type="checkbox" name={f.name} defaultChecked={id ? Boolean(v(f.name)) : f.name === "published"} className="size-5 accent-[#ff6e01]" />
                <span className="text-sm font-semibold">{f.label}</span>
              </label>
            ) : (
              <>
                <label className="label" htmlFor={f.name}>{f.label}{f.required && " *"}</label>
                {f.type === "image" ? (
                  <ImageInput name={f.name} defaultValue={String(v(f.name) ?? "")} required={f.required} />
                ) : f.type === "textarea" ? (
                  <textarea id={f.name} name={f.name} defaultValue={String(v(f.name) ?? "")} rows={f.rows || 4} required={f.required} className="input resize-y" />
                ) : f.type === "number" ? (
                  <input id={f.name} name={f.name} type="number" defaultValue={Number(v(f.name) ?? 0)} className="input" />
                ) : f.type === "select" ? (
                  <select id={f.name} name={f.name} defaultValue={String(v(f.name) ?? f.options?.[0] ?? "")} className="input">
                    {f.options?.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.type === "service" ? (
                  <select id={f.name} name={f.name} defaultValue={String(v(f.name) ?? "")} className="input">
                    <option value="">— None —</option>
                    {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                ) : f.type === "icon" ? (
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_ICON_OPTIONS.map((o) => (
                      <label key={o} className="cursor-pointer">
                        <input type="radio" name={f.name} value={o} defaultChecked={(v(f.name) || "signage") === o} className="peer sr-only" />
                        <span className="grid size-12 place-items-center rounded-xl border border-ink/10 text-ink/50 transition peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white hover:border-brand" title={o}><ServiceIcon name={o} className="size-5" /></span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <input id={f.name} name={f.name} defaultValue={String(v(f.name) ?? "")} required={f.required} className="input" />
                )}
              </>
            )}
            {f.help && <p className="mt-1.5 text-xs text-ink/45">{f.help}</p>}
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-ink/5 pt-6 sm:flex-row sm:items-center">
        <FormMessage state={state} />
        <div className="flex gap-2 sm:ml-auto">
          <Link href={`/admin/${resourceKey}`} className="btn-ghost">Cancel</Link>
          <SubmitButton />
        </div>
      </div>
    </form>
  );
}
