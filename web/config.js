/* Ayo website settings.
   Only PUBLIC values go here. This file is visible to everyone who opens your site.
   NEVER put the Supabase service_role key or the Bachs API key or webhook secret in this file or anywhere in the website.
   Those two secrets live only inside Supabase (see SETUP.md). */
window.AYO_CONFIG = {
  SUPABASE_URL: "https://phngmyfcexaejkwdfgdm.supabase.co",   // Supabase > Project Settings > API > Project URL
  SUPABASE_ANON_KEY: "sb_publishable_OdZ8vq4aeht-TrreEf2_0Q_mu-bzvdo",     // Supabase > Project Settings > API > anon / publishable key (safe to publish)
  SITE_URL=https://ayo.sarl,                      // your live website address, no slash at the end
  WISH_SHARE_PERCENT: 50,                                  // display only. Must match the WISH_SHARE_PERCENT secret in Supabase
  TEST_MODE: true                               // shows a "test mode" bar. Set to false when you go live
};
