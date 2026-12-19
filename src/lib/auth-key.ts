// Signing key for admin sessions. Uses AUTH_SECRET if set; otherwise derives a
// private key from the database URL (which contains the DB password), so the
// site works on Vercel without extra configuration. Works in Node and Edge.
let cached: Uint8Array | null = null;

export async function authKey(): Promise<Uint8Array> {
  if (cached) return cached;
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) return (cached = new TextEncoder().encode(secret));
  const db =
    process.env.DATABASE_URL || process.env.POSTGRES_PRISMA_URL || process.env.POSTGRES_URL || process.env.STORAGE_URL || process.env.NEON_DATABASE_URL;
  if (!db) throw new Error("Set AUTH_SECRET or connect a database");
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`scg-session:${db}`));
  return (cached = new Uint8Array(hash));
}
