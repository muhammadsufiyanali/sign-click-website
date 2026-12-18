import type { MetadataRoute } from "next";
import { getServices } from "@/lib/data";
import { SITE_URL } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages = ["", "/about", "/services", "/portfolio", "/facility", "/clients", "/contact", "/quote"].map((p) => ({
    url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8,
  }));
  const services = (await getServices()).map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.updatedAt, changeFrequency: "monthly" as const, priority: 0.9 }));
  return [...pages, ...services];
}
