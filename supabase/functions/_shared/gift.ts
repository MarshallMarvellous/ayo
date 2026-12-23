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

function safeEqual(a: string, b: string): boolean {   // constant-time comparison
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(message)));
}

/**
 * Bachs signs every webhook: hex HMAC-SHA256 of  "<timestamp>.<raw body>"  with your signing secret.
 * Newer header  X-Bachs-Signature-V2: t=<timestamp>,v1=<sig>[,v1=<sig>]   (several v1 while a secret is rotated)
 * Older headers X-Bachs-Timestamp + X-Bachs-Signature. Deliveries older than 5 minutes are refused.
 */
export async function verifyBachsSignature(secret: string, rawBody: string, headers: Headers, nowSec = Math.floor(Date.now() / 1000)): Promise<boolean> {
  if (!secret) return false;
  let ts = "";
  let sigs: string[] = [];
  const v2 = headers.get("x-bachs-signature-v2");
  if (v2) {
    for (const part of v2.split(",")) {
      const [k, ...rest] = part.trim().split("=");
      const v = rest.join("=");
      if (k === "t") ts = v;
      if (k === "v1") sigs.push(v);
    }
  } else {
    ts = headers.get("x-bachs-timestamp") ?? "";
    const one = headers.get("x-bachs-signature");
    if (one) sigs = [one];
  }
  if (!/^\d{9,12}$/.test(ts) || sigs.length === 0) return false;
  if (Math.abs(nowSec - Number(ts)) > 300) return false;
  const expected = await hmacSha256Hex(secret, `${ts}.${rawBody}`);
  return sigs.some((s) => safeEqual(expected, s.toLowerCase()));
}

/** Bachs amounts are text in the main unit: "5000.00" naira. We store kobo. */
export const koboToAmount = (kobo: number) => (kobo / 100).toFixed(2);
export const amountToKobo = (a: unknown) => Math.round(Number(a) * 100);
/** Bachs will not take an NGN payment below this many kobo (N100). */
export const MIN_KOBO = 10000;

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
