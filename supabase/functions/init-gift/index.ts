// Called by the website when someone taps "Pay". It decides the price, records a pending gift,
// asks Paystack for a payment page and returns its address. The browser never sets an amount.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders, json } from "../_shared/cors.ts";
import { cleanMessage, cleanName, computeAmounts, EMAIL, shortName, UUID } from "../_shared/gift.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;   // set automatically, never sent to the browser
  const paystackKey = Deno.env.get("PAYSTACK_SECRET_KEY")!;        // you add this as a secret
  const siteUrl = Deno.env.get("SITE_URL")!;
  const wishPercent = Number(Deno.env.get("WISH_SHARE_PERCENT") ?? "50");
  if (!paystackKey || !siteUrl) return json({ error: "Payments are not set up yet." }, 503);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Invalid request." }, 400); }

  const wishId = String(body.wish_id ?? "");
  const giftType = String(body.gift_type ?? "");
  const qty = Number(body.qty);
  const anonymous = body.anonymous === true;
  const message = cleanMessage(body.message);
  if (!UUID.test(wishId) || !/^[a-z]{2,12}$/.test(giftType) || !Number.isInteger(qty) || qty < 1 || qty > 10) {
    return json({ error: "Invalid request." }, 400);
  }

  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  // who is paying? (signed-in user, or a guest)
  let userId: string | null = null, userEmail: string | null = null, displayName = "";
  const token = req.headers.get("Authorization")?.replace(/^Bearer /, "");
  if (token) {
    const { data } = await admin.auth.getUser(token);        // fails for the public key, which is fine
    if (data?.user) {
      userId = data.user.id; userEmail = data.user.email ?? null;
      const { data: prof } = await admin.from("profiles").select("display_name").eq("id", userId).maybeSingle();
      displayName = prof?.display_name ?? "";
    }
  }
  if (!userId) displayName = cleanName(body.guest_name);
  if (!anonymous && displayName.length < 1) return json({ error: "Enter your name or give anonymously." }, 400);
  const shown = anonymous ? "Anonymous" : shortName(displayName);

  const guestEmail = String(body.guest_email ?? "").trim().toLowerCase();
  const email = userEmail ?? (EMAIL.test(guestEmail) && guestEmail.length <= 80 ? guestEmail : null)
    ?? `guest-${crypto.randomUUID().slice(0, 8)}@${new URL(siteUrl).hostname}`;   // Paystack needs an email

  // the wish must be live and open
  const { data: wish } = await admin.from("wishes").select("id,status,ends_at").eq("id", wishId).maybeSingle();
  if (!wish || wish.status !== "live" || new Date(wish.ends_at) < new Date()) {
    return json({ error: "This wish is not open for gifts." }, 400);
  }
  // the server decides the price
  const { data: gt } = await admin.from("gift_types").select("price_kobo,active").eq("id", giftType).maybeSingle();
  if (!gt || !gt.active) return json({ error: "Unknown gift." }, 400);
  const { amount, toWish, toPlatform } = computeAmounts(gt.price_kobo, qty, wishPercent);

  const reference = `ayo_${crypto.randomUUID().replaceAll("-", "")}`;
  const { error: insErr } = await admin.from("gifts").insert({
    wish_id: wishId, gifter: userId, gifter_name: displayName || "Anonymous", anonymous, gift_type: giftType, qty,
    amount_kobo: amount, to_wish_kobo: toWish, to_platform_kobo: toPlatform, message: message || null,
    paystack_ref: reference, status: "pending",
  });
  if (insErr) return json({ error: "Could not start the payment." }, 500);

  const ps = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: { Authorization: `Bearer ${paystackKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, amount, currency: "NGN", reference, callback_url: `${siteUrl.replace(/\/$/, "")}/?gift=${reference}`,
      metadata: { gift_reference: reference, shown_as: shown } }),
  });
  const pj = await ps.json().catch(() => null);
  if (!ps.ok || !pj?.status) {
    await admin.from("gifts").update({ status: "failed" }).eq("paystack_ref", reference);
    return json({ error: "The payment provider could not start the payment." }, 502);
  }
  return json({ authorization_url: pj.data.authorization_url, reference });
});
