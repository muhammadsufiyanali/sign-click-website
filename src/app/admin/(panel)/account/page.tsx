import PageHeader from "@/components/admin/PageHeader";
import { AccountForm, AddAdminForm } from "@/components/admin/AccountForms";
import { ConfirmButton } from "@/components/admin/ui";
import { deleteAdminAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata = { title: "Account" };

export default async function Account() {
  const s = await requireAdmin();
  const [me, admins] = await Promise.all([prisma.admin.findUnique({ where: { id: s.id } }), prisma.admin.findMany({ orderBy: { createdAt: "asc" } })]);
  return (
    <>
      <PageHeader title="Account & Password" text="Change your login email and password, or give access to another team member." />
      <section className="rounded-2xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
        <h2 className="mb-6 font-display text-2xl font-bold uppercase">My account</h2>
        <AccountForm email={me?.email || ""} name={me?.name || ""} />
      </section>
      <section className="mt-6 rounded-2xl bg-white p-6 ring-1 ring-ink/5 sm:p-8">
        <h2 className="font-display text-2xl font-bold uppercase">Admin users</h2>
        <ul className="my-5 divide-y divide-ink/5">
          {admins.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span><b>{a.name}</b> <span className="text-ink/50">{a.email}</span>{a.id === s.id && <span className="ml-2 rounded-full bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">you</span>}</span>
              {a.id !== s.id && <ConfirmButton action={deleteAdminAction.bind(null, a.id)} label="Remove" />}
            </li>
          ))}
        </ul>
        <AddAdminForm />
      </section>
    </>
  );
}
