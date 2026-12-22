// Only your own website may call these functions from a browser.
const site = Deno.env.get("SITE_URL") ?? "";
let origin = "";
try { origin = new URL(site).origin; } catch { /* SITE_URL not set yet */ }

export const corsHeaders = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Vary": "Origin",
};
export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
