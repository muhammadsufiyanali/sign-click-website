import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = await prisma.media.findUnique({ where: { id } }).catch(() => null);
  if (!m) return new Response("Not found", { status: 404 });
  if (m.isPrivate && !(await getSession())) return new Response("Unauthorized", { status: 401 });
  return new Response(new Uint8Array(m.data), {
    headers: {
      "Content-Type": m.mime,
      "Content-Length": String(m.size),
      "Cache-Control": m.isPrivate ? "private, no-store" : "public, max-age=31536000, immutable",
      "Content-Disposition": `${m.mime === "application/pdf" || m.isPrivate ? "inline" : "inline"}; filename="${encodeURIComponent(m.filename)}"`,
    },
  });
}
