import { NextResponse } from "next/server";
import { getClients } from "@/lib/data";
export const revalidate = 300;
export async function GET() {
  const items = await getClients();
  return NextResponse.json({ items: items.map(({ id, name, logo, category, website }) => ({ id, name, logo, category, website })) });
}
