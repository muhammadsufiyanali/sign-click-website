"use client";
import { useActionState } from "react";
import { addAdminAction, updateAccountAction } from "@/app/admin/actions";
import { FormMessage, SubmitButton } from "./ui";

export function AccountForm({ email, name }: { email: string; name: string }) {
  const [state, action] = useActionState(updateAccountAction, undefined);
  return (
    <form action={action} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Name</label><input id="name" name="name" defaultValue={name} className="input" /></div>
        <div><label className="label" htmlFor="email">Login email</label><input id="email" name="email" type="email" defaultValue={email} required className="input" /></div>
        <div><label className="label" htmlFor="password">New password (leave empty to keep)</label><input id="password" name="password" type="password" minLength={8} autoComplete="new-password" className="input" /></div>
        <div><label className="label" htmlFor="confirm">Confirm new password</label><input id="confirm" name="confirm" type="password" autoComplete="new-password" className="input" /></div>
      </div>
      <div className="sm:w-1/2"><label className="label" htmlFor="current">Current password (required) *</label><input id="current" name="current" type="password" required autoComplete="current-password" className="input" /></div>
      <FormMessage state={state} />
      <SubmitButton />
    </form>
  );
}

export function AddAdminForm() {
  const [state, action] = useActionState(addAdminAction, undefined);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-3">
      <input name="name" placeholder="Name" className="input" />
      <input name="email" type="email" required placeholder="Email" className="input" />
      <input name="password" type="password" required minLength={8} placeholder="Password (8+ chars)" className="input" />
      <div className="flex flex-col gap-3 sm:col-span-3 sm:flex-row sm:items-center"><FormMessage state={state} /><SubmitButton className="sm:ml-auto">Add admin</SubmitButton></div>
    </form>
  );
}
