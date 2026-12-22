// Paystack calls this after a payment. We check the signature, ask Paystack again to confirm the
// payment, check the amount matches what WE recorded, and only then mark the gift paid.
// In the Supabase dashboard, turn OFF "Verify JWT" for this one function (Paystack has no Supabase login).
import { createClient } from "npm:@supabase/supabase-js@2";
import { verifySignature } from "../_shared/gift.ts";

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const secret = Deno.env.get("PAYSTACK_SECRET_KEY")!;
  const raw = await req.text();
  if (!(await verifySignature(secret, raw, req.headers.get("x-paystack-signature") ?? ""))) {
    return new Response("Invalid signature", { status: 401 });
  }
  let evt: any;
  try { evt = JSON.parse(raw); } catch { return new Response("Bad body", { status: 400 }); }
  if (evt?.event !== "charge.success") return new Response("Ignored", { status: 200 });

  const reference = String(evt?.data?.reference ?? "");
  if (!/^ayo_[a-f0-9]{32}$/.test(reference)) return new Response("Ignored", { status: 200 });

  // never trust the event body for money: confirm with Paystack directly
  const v = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` },
  });
  const vj = await v.json().catch(() => null);
  if (!v.ok || !vj?.status || vj.data?.status !== "success") return new Response("Not confirmed", { status: 200 });

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data: gift } = await admin.from("gifts").select("id,status,amount_kobo").eq("paystack_ref", reference).maybeSingle();
  if (!gift) return new Response("Unknown reference", { status: 200 });
  if (gift.status === "paid") return new Response("Already counted", { status: 200 });
  if (vj.data.amount !== gift.amount_kobo || vj.data.currency !== "NGN") {
    await admin.from("gifts").update({ status: "failed" }).eq("id", gift.id).eq("status", "pending");
    console.error("Amount mismatch", reference, vj.data.amount, gift.amount_kobo);
    return new Response("Amount mismatch", { status: 200 });
  }
  await admin.from("gifts").update({ status: "paid" }).eq("id", gift.id).eq("status", "pending");
  return new Response("OK", { status: 200 });
});
