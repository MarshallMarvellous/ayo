// Bachs calls this after a payment. We check Bachs's signature, find OUR gift record by the checkout id we saved,
// check the amount matches what WE recorded, and only then mark the gift paid.
// In the Supabase dashboard "Verify JWT" must be OFF for this one function (config.toml already does that).
import { createClient } from "npm:@supabase/supabase-js@2";
import { amountToKobo, verifyBachsSignature } from "../_shared/gift.ts";

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const raw = await req.text();
  if (!(await verifyBachsSignature(Deno.env.get("BACHS_WEBHOOK_SECRET") ?? "", raw, req.headers))) {
    return new Response("Invalid signature", { status: 401 });
  }
  let evt: any;
  try { evt = JSON.parse(raw); } catch { return new Response("Bad body", { status: 400 }); }

  const type = String(evt?.type ?? "");
  const d = evt?.data ?? {};
  const checkoutId = String(d.checkout_id ?? "");
  if (!checkoutId) return new Response("Ignored", { status: 200 });

  const paid = (type === "collection.succeeded" && String(d.status).toUpperCase() === "SUCCEEDED") ||
               (type === "checkout.completed" && d.payment_status === "paid");
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

  if (type === "checkout.expired") {   // nobody paid in time
    await admin.from("gifts").update({ status: "failed" }).eq("provider_ref", checkoutId).eq("status", "pending");
    return new Response("OK", { status: 200 });
  }
  if (!paid) return new Response("Ignored", { status: 200 });   // includes underpaid and failed attempts: the gift stays pending

  const { data: gift } = await admin.from("gifts").select("id,status,amount_kobo").eq("provider_ref", checkoutId).maybeSingle();
  if (!gift) return new Response("Unknown checkout", { status: 200 });
  if (gift.status === "paid") return new Response("Already counted", { status: 200 });
  if (amountToKobo(d.amount) !== gift.amount_kobo || String(d.currency).toUpperCase() !== "NGN") {
    console.error("Amount mismatch", checkoutId, d.amount, d.currency, gift.amount_kobo);
    return new Response("Amount mismatch", { status: 200 });   // left pending so you can look at it; never counted
  }
  await admin.from("gifts").update({ status: "paid" }).eq("id", gift.id).eq("status", "pending");
  return new Response("OK", { status: 200 });
});
