// Pure helpers (no network), so they can be tested on their own.

/** Split a gift. The platform keeps the remainder, so the two parts always add up to the total. */
export function computeAmounts(priceKobo: number, qty: number, wishSharePercent: number) {
  if (!Number.isInteger(priceKobo) || priceKobo <= 0) throw new Error("bad price");
  if (!Number.isInteger(qty) || qty < 1 || qty > 10) throw new Error("bad quantity");
  if (!(wishSharePercent >= 0 && wishSharePercent <= 100)) throw new Error("bad split");
  const amount = priceKobo * qty;
  const toWish = Math.floor((amount * wishSharePercent) / 100);
  return { amount, toWish, toPlatform: amount - toWish };
}

const enc = new TextEncoder();
const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

/** Paystack signs the raw request body with HMAC-SHA512 using your secret key. */
export async function verifySignature(secret: string, rawBody: string, header: string): Promise<boolean> {
  if (!secret || !header) return false;
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-512" }, false, ["sign"]);
  const expected = hex(await crypto.subtle.sign("HMAC", key, enc.encode(rawBody)));
  if (expected.length !== header.length) return false;
  let diff = 0;                                   // constant-time comparison
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ header.charCodeAt(i);
  return diff === 0;
}

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const EMAIL = /^[^\s<>"'&@]+@[^\s<>"'&@]+\.[^\s<>"'&@]+$/;

export function cleanName(t: unknown): string {
  return String(t ?? "").replace(/<[^>]*>/g, "").replace(/[^\p{L}\p{M}\s.'-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 40);
}
export function shortName(n: string): string {
  const p = n.trim().split(/\s+/);
  return p.length > 1 ? `${p[0]} ${p[1][0].toUpperCase()}.` : p[0];
}
export function cleanMessage(t: unknown): string {
  return String(t ?? "").replace(/<[^>]*>/g, "").replace(/[<>]/g, "").trim().slice(0, 60);
}
