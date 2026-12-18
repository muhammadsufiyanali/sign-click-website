import { NextResponse } from "next/server";
import { getServices } from "@/lib/data";
export const revalidate = 300;
export async function GET() {
  const items = await getServices();
  return NextResponse.json({ items: items.map(({ id, slug, title, summary, description, features, icon, image }) => ({ id, slug, title, summary, description, features: features.split("\n").filter(Boolean), icon, image, url: `/services/${slug}` })) });
}
