import { cache } from "react";
import { prisma } from "./db";

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.error("DB query failed", e);
    return fallback;
  }
}

const order = [{ sortOrder: "asc" as const }, { createdAt: "asc" as const }];

export const getServices = cache(() =>
  safe(() => prisma.service.findMany({ where: { published: true }, orderBy: order }), []),
);
export const getService = cache((slug: string) =>
  safe(() => prisma.service.findFirst({ where: { slug, published: true } }), null),
);
export const getProjects = cache(() =>
  safe(
    () =>
      prisma.project.findMany({
        where: { published: true },
        orderBy: order,
        include: { service: { select: { slug: true, title: true } } },
      }),
    [],
  ),
);
export const getClients = cache(() =>
  safe(() => prisma.client.findMany({ where: { published: true }, orderBy: order }), []),
);
export const getMachines = cache(() =>
  safe(() => prisma.machine.findMany({ where: { published: true }, orderBy: order }), []),
);
export const getSlides = cache(() =>
  safe(() => prisma.slide.findMany({ where: { published: true }, orderBy: order }), []),
);
export const getTestimonials = cache(() =>
  safe(() => prisma.testimonial.findMany({ where: { published: true }, orderBy: order }), []),
);

export type ProjectWithService = Awaited<ReturnType<typeof getProjects>>[number];
