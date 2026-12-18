"use client";
import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { saveSettingsAction } from "@/app/admin/actions";
import type { SettingGroup } from "@/lib/settings-schema";
import ImageInput from "./ImageInput";
import { FormMessage, SubmitButton } from "./ui";

export default function SettingsForm({ groups, values, initialTab }: { groups: SettingGroup[]; values: Record<string, string>; initialTab: string }) {
  const [tab, setTab] = useState(groups.some((g) => g.id === initialTab) ? initialTab : groups[0].id);
  const [state, action] = useActionState(saveSettingsAction, undefined);
  const router = useRouter();
  const g = groups.find((x) => x.id === tab)!;

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <nav className="flex gap-2 overflow-x-auto lg:flex-col" aria-label="Settings sections">
        {groups.map((x) => (
          <button key={x.id} type="button" onClick={() => { setTab(x.id); router.replace(`?tab=${x.id}`, { scroll: false }); }}
            className={`shrink-0 rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition ${tab === x.id ? "bg-ink text-white" : "bg-white text-ink/65 ring-1 ring-ink/5 hover:text-brand"}`}>
            {x.title}
          </button>
        ))}
      </nav>
      <form key={g.id} action={action} className="rounded-2xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
        <h2 className="font-display text-2xl font-bold uppercase">{g.title}</h2>
        {g.description && <p className="mt-1 text-sm text-ink/55">{g.description}</p>}
        <input type="hidden" name="__keys" value={g.fields.map((f) => f.key).join(",")} />
        <div className="mt-6 space-y-6">
          {g.fields.map((f) => (
            <div key={f.key}>
              {f.type === "boolean" ? (
                <label className="flex cursor-pointer items-center gap-3">
                  <input type="checkbox" name={f.key} defaultChecked={values[f.key] !== "false"} className="size-5 accent-[#ff6e01]" />
                  <span className="text-sm font-semibold">{f.label}</span>
                </label>
              ) : (
                <>
                  <label className="label" htmlFor={f.key}>{f.label}</label>
                  {f.type === "image" ? (
                    <ImageInput name={f.key} defaultValue={values[f.key]} dark={f.key === "logoDark"} />
                  ) : f.type === "textarea" ? (
                    <textarea id={f.key} name={f.key} defaultValue={values[f.key]} rows={Math.min(10, Math.max(3, values[f.key].split("\n").length + 1))} className="input resize-y" />
                  ) : (
                    <input id={f.key} name={f.key} defaultValue={values[f.key]} type={f.type === "tel" ? "tel" : f.type === "email" ? "email" : f.type === "url" ? "url" : "text"} className="input" />
                  )}
                </>
              )}
              {f.help && <p className="mt-1.5 text-xs text-ink/45">{f.help}</p>}
            </div>
          ))}
        </div>
        <div className="sticky bottom-0 -mx-6 mt-8 flex flex-col gap-3 border-t border-ink/5 bg-white/95 px-6 pt-5 pb-1 backdrop-blur sm:-mx-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <FormMessage state={state} />
          <SubmitButton className="sm:ml-auto" />
        </div>
      </form>
    </div>
  );
}
