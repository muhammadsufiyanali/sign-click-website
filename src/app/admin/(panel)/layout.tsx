import type { Metadata } from "next";
import Sidebar from "@/components/admin/Sidebar";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · Admin" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  const [s, newCount] = await Promise.all([getSettings(), prisma.enquiry.count({ where: { status: "new" } }).catch(() => 0)]);
  return (
    <div className="min-h-screen bg-mist">
      <Sidebar logo={s.logoDark} newCount={newCount} email={session.email} />
      <div className="lg:pl-72">
        <div className="mx-auto max-w-6xl p-5 sm:p-8 lg:p-10">{children}</div>
      </div>
    </div>
  );
}
