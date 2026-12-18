import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Admin Login", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Login() {
  if (await getSession()) redirect("/admin");
  const s = await getSettings();
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <div className="pixels absolute inset-0 opacity-10" />
        <div className="relative flex h-full flex-col justify-between p-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.logoDark} alt={s.siteName} className="h-14 w-auto self-start" />
          <div>
            <p className="h-display text-6xl text-white">Website <span className="text-brand">control panel</span></p>
            <p className="mt-4 max-w-md text-white/60">Manage services, portfolio, clients, enquiries, contact details and branding — all in one place.</p>
          </div>
        </div>
      </div>
      <div className="grid place-items-center bg-mist p-6">
        <div className="w-full max-w-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.logo} alt={s.siteName} className="mx-auto mb-8 h-14 w-auto lg:hidden" />
          <div className="rounded-3xl bg-white p-8 shadow-xl shadow-ink/5 ring-1 ring-ink/5 sm:p-10">
            <h1 className="h-display text-4xl">Admin login</h1>
            <p className="mt-2 text-sm text-ink/55">Sign in to manage the website.</p>
            <LoginForm />
          </div>
          <p className="mt-6 text-center text-xs text-ink/40"><a href="/" className="hover:text-brand">← Back to website</a></p>
        </div>
      </div>
    </main>
  );
}
