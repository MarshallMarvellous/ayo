Ayo website

Edit config.js (public values only), then upload this whole folder to Cloudflare Pages.
Full instructions: ../SETUP.md

  index.html, styles.css, app.js   the site
  config.js                        your Supabase address and public key
  vendor/supabase.js               Supabase library (v2.121.0), included so the site needs no outside scripts
  _headers                         security rules, keep this file
