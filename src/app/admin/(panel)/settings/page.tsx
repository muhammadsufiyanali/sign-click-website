import PageHeader from "@/components/admin/PageHeader";
import SettingsForm from "@/components/admin/SettingsForm";
import { SETTINGS_SCHEMA } from "@/lib/settings-schema";
import { getSettings } from "@/lib/settings";

export const metadata = { title: "Site Settings" };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const [values, { tab }] = await Promise.all([getSettings(), searchParams]);
  return (
    <>
      <PageHeader title="Site Settings" text="Change your logo, phone numbers, WhatsApp, email, addresses, map, social links, homepage text and SEO. Changes go live as soon as you save." />
      <SettingsForm groups={SETTINGS_SCHEMA} values={values} initialTab={tab || "brand"} />
    </>
  );
}
