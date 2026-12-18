import { NextResponse } from "next/server";
import { getSettings } from "@/lib/settings";
export const revalidate = 300;
const PUBLIC = ["siteName", "tagline", "logo", "logoDark", "favicon", "phone", "phone2", "whatsapp", "email", "email2", "businessHours", "officeTitle", "officeAddress", "outletTitle", "outletAddress", "facebook", "instagram", "linkedin", "tiktok", "youtube"];
export async function GET() {
  const s = await getSettings();
  return NextResponse.json(Object.fromEntries(PUBLIC.map((k) => [k, s[k]])));
}
