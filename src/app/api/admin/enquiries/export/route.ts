import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  if (!(await getSession())) return new Response("Unauthorized", { status: 401 });
  const rows = await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } });
  const cols = ["createdAt", "status", "name", "company", "phone", "email", "service", "location", "size", "deadline", "message", "notes"] as const;
  const q = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => q(c === "createdAt" ? r.createdAt.toISOString() : r[c])).join(","))].join("\n");
  return new Response("\uFEFF" + csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="enquiries-${new Date().toISOString().slice(0, 10)}.csv"` },
  });
}
