import { NextResponse } from "next/server";
import { getProjects } from "@/lib/data";
export const revalidate = 300;
export async function GET() {
  const items = await getProjects();
  return NextResponse.json({ items: items.map(({ id, title, client, location, description, image, featured, service }) => ({ id, title, client, location, description, image, featured, service })) });
}
