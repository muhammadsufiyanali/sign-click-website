import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { sendMail } from "@/lib/mailer";
import { SITE_URL } from "@/lib/utils";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(30).regex(/^[0-9+\-\s()]+$/, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email").max(120)]).default(""),
  company: z.string().trim().max(120).default(""),
  service: z.string().trim().max(120).default(""),
  location: z.string().trim().max(120).default(""),
  size: z.string().trim().max(120).default(""),
  deadline: z.string().trim().max(30).default(""),
  message: z.string().trim().min(5, "Please describe your project").max(3000),
  source: z.enum(["quote", "contact"]).default("quote"),
});

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 8;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"];

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (limited(ip)) return NextResponse.json({ error: "Too many requests. Please try again later or contact us on WhatsApp." }, { status: 429 });

    const fd = await req.formData();
    // spam traps: hidden honeypot field + submitted too fast
    if (fd.get("website") || Number(fd.get("elapsed") || 0) < 2500) return NextResponse.json({ ok: true });

    const raw: Record<string, string> = {};
    for (const k of ["name", "phone", "email", "company", "service", "location", "size", "deadline", "message", "source"]) {
      const v = fd.get(k);
      if (typeof v === "string") raw[k] = v;
    }
    const parsed = schema.safeParse(raw);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid form" }, { status: 400 });
    const d = parsed.data;

    let attachmentId: string | null = null;
    const file = fd.get("attachment");
    if (file && typeof file !== "string" && file.size > 0) {
      if (file.size > 4 * 1024 * 1024) return NextResponse.json({ error: "Attachment must be smaller than 4 MB" }, { status: 400 });
      if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: "Attachment must be an image or PDF" }, { status: 400 });
      const m = await prisma.media.create({
        data: { filename: file.name.slice(0, 200), mime: file.type, size: file.size, data: Buffer.from(await file.arrayBuffer()), isPrivate: true },
      });
      attachmentId = m.id;
    }

    const enq = await prisma.enquiry.create({ data: { ...d, attachmentId } });

    try {
      const s = await getSettings();
      const rows = [["Name", d.name], ["Company", d.company], ["Phone", d.phone], ["Email", d.email], ["Service", d.service], ["Location", d.location], ["Size / Qty", d.size], ["Required by", d.deadline], ["Message", d.message]]
        .filter(([, v]) => v)
        .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666">${k}</td><td style="padding:6px 12px"><b>${esc(v).replace(/\n/g, "<br>")}</b></td></tr>`)
        .join("");
      await sendMail(
        s.notifyEmail,
        `New ${d.source === "quote" ? "quotation" : "contact"} enquiry – ${d.name}`,
        `<h2 style="color:#ff6e01">New enquiry from the website</h2><table>${rows}</table><p><a href="${SITE_URL}/admin/enquiries/${enq.id}">Open in admin panel</a></p>`,
        d.email || undefined,
      );
    } catch (e) {
      console.error("Enquiry email failed (enquiry still saved)", e);
    }

    return NextResponse.json({ ok: true, id: enq.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error. Please try again or contact us on WhatsApp." }, { status: 500 });
  }
}
