import { NextResponse } from "next/server";
import { getMachines } from "@/lib/data";
export const revalidate = 300;
export async function GET() {
  const items = await getMachines();
  return NextResponse.json({ items: items.map(({ id, name, model, description, image }) => ({ id, name, model, description, image })) });
}
