// The website calls this after Paystack sends the person back, to find out whether the gift went through.
// The reference is long and random, so only the person who paid knows it.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders, json } from "../_shared/cors.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const ref = new URL(req.url).searchParams.get("ref") ?? "";
  if (!/^ayo_[a-f0-9]{32}$/.test(ref)) return json({ error: "Invalid reference." }, 400);
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data: g } = await admin.from("gifts").select("status,gift_type,qty,message,wishes(person_name)").eq("paystack_ref", ref).maybeSingle();
  if (!g) return json({ error: "Not found." }, 404);
  const name = (g as any).wishes?.person_name ?? "";
  return json({ status: g.status, gift_type: g.gift_type, qty: g.qty, message: g.message, to_first_name: name.split(" ")[0] });
});
