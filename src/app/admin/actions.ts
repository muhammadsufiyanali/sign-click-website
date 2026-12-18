"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { createSession, destroySession, requireAdmin } from "@/lib/auth";
import { ALL_SETTING_FIELDS, SETTING_DEFAULTS } from "@/lib/settings-schema";
import { getResource } from "@/lib/resources";
import { slugify } from "@/lib/utils";

export type ActionState = { ok?: boolean; error?: string; message?: string } | undefined;

function refreshSite() {
  revalidatePath("/", "layout");
}

/* ---------- auth ---------- */
const attempts = new Map<string, { n: number; t: number }>();

export async function loginAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const password = String(fd.get("password") || "");
  const a = attempts.get(email);
  if (a && a.n >= 5 && Date.now() - a.t < 10 * 60_000) return { error: "Too many attempts. Try again in 10 minutes." };
  const admin = await prisma.admin.findUnique({ where: { email } });
  const valid = admin && (await bcrypt.compare(password, admin.passwordHash));
  if (!admin || !valid) {
    attempts.set(email, { n: (a?.n || 0) + 1, t: Date.now() });
    await new Promise((r) => setTimeout(r, 600));
    return { error: "Invalid email or password" };
  }
  attempts.delete(email);
  await createSession(admin);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

export async function updateAccountAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const s = await requireAdmin();
  const admin = await prisma.admin.findUnique({ where: { id: s.id } });
  if (!admin) return { error: "Account not found" };
  const current = String(fd.get("current") || "");
  if (!(await bcrypt.compare(current, admin.passwordHash))) return { error: "Current password is incorrect" };
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const name = String(fd.get("name") || "").trim() || "Admin";
  const next = String(fd.get("password") || "");
  const confirm = String(fd.get("confirm") || "");
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter a valid email" };
  const data: { email: string; name: string; passwordHash?: string } = { email, name };
  if (next) {
    if (next.length < 8) return { error: "New password must be at least 8 characters" };
    if (next !== confirm) return { error: "New passwords do not match" };
    data.passwordHash = await bcrypt.hash(next, 10);
  }
  try {
    const updated = await prisma.admin.update({ where: { id: admin.id }, data });
    await createSession(updated);
  } catch {
    return { error: "That email is already used by another admin" };
  }
  return { ok: true, message: next ? "Account and password updated" : "Account updated" };
}

export async function addAdminAction(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const name = String(fd.get("name") || "").trim() || "Admin";
  const password = String(fd.get("password") || "");
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter a valid email" };
  if (password.length < 8) return { error: "Password must be at least 8 characters" };
  if (await prisma.admin.findUnique({ where: { email } })) return { error: "An admin with this email already exists" };
  await prisma.admin.create({ data: { email, name, passwordHash: await bcrypt.hash(password, 10) } });
  revalidatePath("/admin/account");
  return { ok: true, message: `Admin ${email} added` };
}

export async function deleteAdminAction(id: string) {
  const s = await requireAdmin();
  if (id === s.id) return;
  if ((await prisma.admin.count()) <= 1) return;
  await prisma.admin.delete({ where: { id } });
  revalidatePath("/admin/account");
}

/* ---------- settings ---------- */
export async function saveSettingsAction(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const keys = String(fd.get("__keys") || "").split(",").filter(Boolean);
  const valid = new Set(ALL_SETTING_FIELDS.map((f) => f.key));
  const ops = [];
  for (const key of keys) {
    if (!valid.has(key)) continue;
    const field = ALL_SETTING_FIELDS.find((f) => f.key === key)!;
    let value = field.type === "boolean" ? (fd.get(key) ? "true" : "false") : String(fd.get(key) ?? "").trim();
    if (field.type === "image" && !value) value = SETTING_DEFAULTS[key];
    if (field.key === "whatsapp") value = value.replace(/\D/g, "");
    if (field.type === "email" && value && !/^\S+@\S+\.\S+$/.test(value)) return { error: `"${field.label}" is not a valid email` };
    if (field.type === "url" && value && !/^https?:\/\//.test(value)) return { error: `"${field.label}" must start with https://` };
    ops.push(prisma.setting.upsert({ where: { key }, create: { key, value }, update: { value } }));
  }
  await prisma.$transaction(ops);
  refreshSite();
  return { ok: true, message: "Settings saved — the website is updated." };
}

export async function resetSettingAction(key: string) {
  await requireAdmin();
  await prisma.setting.deleteMany({ where: { key } });
  refreshSite();
}

/* ---------- generic content ---------- */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const delegate = (model: string) => (prisma as any)[model];

export async function saveResourceAction(resourceKey: string, id: string | null, _: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const r = getResource(resourceKey);
  if (!r) return { error: "Unknown content type" };
  const data: Record<string, unknown> = {};
  for (const f of r.fields) {
    const raw = fd.get(f.name);
    if (f.type === "boolean") { data[f.name] = raw === "on" || raw === "true"; continue; }
    if (f.type === "number") { data[f.name] = Number(raw) || 0; continue; }
    const v = String(raw ?? "").trim();
    if (f.required && !v) return { error: `"${f.label}" is required` };
    if (f.type === "service") { data[f.name] = v || null; continue; }
    data[f.name] = v;
  }
  if (r.fields.some((f) => f.type === "slug")) {
    data.slug = slugify(String(data.slug || data[r.titleField] || ""));
    if (!data.slug) return { error: "Slug could not be generated — please enter a title" };
    const clash = await delegate(r.model).findFirst({ where: { slug: data.slug, NOT: id ? { id } : undefined } });
    if (clash) return { error: `Another ${r.singular.toLowerCase()} already uses the URL "${data.slug}"` };
  }
  try {
    if (id) await delegate(r.model).update({ where: { id }, data });
    else await delegate(r.model).create({ data });
  } catch (e) {
    console.error(e);
    return { error: "Could not save. Please check the fields and try again." };
  }
  refreshSite();
  redirect(`/admin/${r.key}?saved=1`);
}

export async function deleteResourceAction(resourceKey: string, id: string) {
  await requireAdmin();
  const r = getResource(resourceKey);
  if (!r) return;
  await delegate(r.model).delete({ where: { id } });
  refreshSite();
  revalidatePath(`/admin/${r.key}`);
}

export async function togglePublishedAction(resourceKey: string, id: string, published: boolean) {
  await requireAdmin();
  const r = getResource(resourceKey);
  if (!r) return;
  await delegate(r.model).update({ where: { id }, data: { published } });
  refreshSite();
  revalidatePath(`/admin/${r.key}`);
}

/* ---------- enquiries ---------- */
export async function updateEnquiryAction(id: string, _: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const status = String(fd.get("status") || "new");
  const notes = String(fd.get("notes") || "");
  await prisma.enquiry.update({ where: { id }, data: { status, notes } });
  revalidatePath("/admin/enquiries");
  return { ok: true, message: "Enquiry updated" };
}

export async function deleteEnquiryAction(id: string) {
  await requireAdmin();
  const e = await prisma.enquiry.delete({ where: { id } });
  if (e.attachmentId) await prisma.media.deleteMany({ where: { id: e.attachmentId } });
  revalidatePath("/admin/enquiries");
  redirect("/admin/enquiries");
}
