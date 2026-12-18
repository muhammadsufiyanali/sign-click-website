"use client";
import { useActionState } from "react";
import { updateEnquiryAction, type ActionState } from "@/app/admin/actions";
import { FormMessage, SubmitButton } from "./ui";

const STATUSES = [["new", "New"], ["contacted", "Contacted"], ["quoted", "Quoted"], ["won", "Won"], ["lost", "Closed"]];

export default function EnquiryForm({ id, status, notes }: { id: string; status: string; notes: string }) {
  const [state, action] = useActionState(updateEnquiryAction.bind(null, id) as (s: ActionState, f: FormData) => Promise<ActionState>, undefined);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="label" htmlFor="status">Status</label>
        <select id="status" name="status" defaultValue={status} className="input">{STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
      </div>
      <div>
        <label className="label" htmlFor="notes">Internal notes</label>
        <textarea id="notes" name="notes" defaultValue={notes} rows={5} className="input" placeholder="Quoted amount, follow-up date…" />
      </div>
      <FormMessage state={state} />
      <SubmitButton className="w-full">Update</SubmitButton>
    </form>
  );
}
