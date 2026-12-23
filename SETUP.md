# Ayo: complete setup guide (website + Supabase + Bachs payments)

This folder has everything:
- `web/` the website (upload this folder to Cloudflare Pages)
- `supabase/` the database rules and the payment functions
- `tests/` the database security checks

The order: Supabase (steps 1-5), Bachs sandbox (6), payment functions (7-8), put your public values in `web/config.js` (step 9), deploy the website (step 10), test (11). Go live only after step 13.

Do these in order. Use one project email for every account, and switch on two-step login on each one.

## The two kinds of key (read this first)
| Key | Where it lives | Safe in the website? |
|---|---|---|
| Supabase **Project URL** and **anon / publishable key** | in the website code | Yes. They are meant to be public. The database rules protect the data. |
| Supabase **service_role / secret key** | only inside Supabase (functions get it automatically) | **Never.** Not in website code, not in GitHub, not in a chat. |
| **Bachs API key** and **Bachs webhook signing secret** | only as Supabase secrets | **Never** in website code. |
| Database password | only in your password manager | Never share. |

If a secret ever leaks, rotate it straight away in its dashboard.

## 1. Create the Supabase project
1. Go to supabase.com and sign up with the project email. Create an organisation, then **New project**.
2. Name: `ayo`. Click **Generate a password**, save it in a password manager. Region: the closest to Nigeria that is offered (Cape Town if listed, otherwise Europe).
3. Wait about 2 minutes until the project is ready.

## 2. Create the database
1. Left menu: **SQL Editor** > **New query**.
2. Paste the whole of `supabase/migrations/0001_init.sql` and press **Run**. It should say "Success".
3. New query again. Paste the whole of `supabase/migrations/0002_additions.sql` and press **Run**.
   Then do the same, one at a time, with `supabase/migrations/0003_bachs.sql`, `0004_wallet.sql` and `0005_instant_wishes.sql`.
4. Open **Table Editor**. Every table should show **RLS enabled**. If one does not, stop and ask.

## 3. Sign-in settings
1. **Authentication > Providers > Email**: keep it on, keep **Confirm email** on, set minimum password length to 8.
2. **Authentication > URL configuration**: set **Site URL** to your website address (use the `.pages.dev` address for now, change it when your domain is ready).
3. **Authentication > Rate limits**: leave the defaults, or lower them. (This build has no CAPTCHA. Email confirmation plus these limits is the protection. You can add Supabase's CAPTCHA later.)
4. **Authentication > URL configuration > Redirect URLs**: add your website address too, so confirmation and password-reset emails return to it.

## 4. Make yourself the admin
1. Open the website and create your own account (with a strong password), then confirm the email.
2. In **SQL Editor** run, with your own email:
```sql
insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com';
```
This is the only way to become an admin. Nobody can do it from the website.

## 5. Get the two public values (for the website)
**Project Settings > API**: copy the **Project URL** and the **anon / publishable key**. These two go into `web/config.js` (step 9). Never use the service_role / secret key there, and never send it to anyone.

## 6. Bachs (sandbox first)
1. Sign up at bachs.io and open the dashboard. Individuals verify with a government ID and a selfie video. Check Bachs's current rules for what they accept in Nigeria.
2. Use the **sandbox** (test) side first. Create an **API key** with permission to create checkout sessions. Copy it (`sk_sandbox_...`) somewhere private. This is your `BACHS_API_KEY`.
3. The smallest payment Bachs takes in naira is N100, so the site makes the N50 peanut a minimum of 2.
4. Bachs's own docs: docs.bachs.io.

## 7. Deploy the payment functions
You need Node.js on your computer. In a terminal, in this folder:
```bash
npx supabase login
npx supabase link --project-ref phngmyfcexaejkwdfgdm  
npx supabase secrets set BACHS_API_KEY=sk_sandbox_820dd900_grS778wTECFeY88G5O-koE0Y-ZDFF1wRzFGBLVGloUI
SITE_URL=https://ayo.sarl WISH_SHARE_PERCENT=50
npx supabase functions deploy init-gift
npx supabase functions deploy gift-status
npx supabase functions deploy bachs-webhook
whsec_c22d95842f37665cf62b51c35a7a91ed556e8497dcf3a9cc7974a6291a6848a8
```
If the deploy asks for Docker, add `--use-api` to each deploy command. `config.toml` already turns off the login check for the webhook only.
The payment functions talk to Bachs's sandbox by default. When you go live you set `BACHS_API_BASE=https://api.bachs.io` (step 13).

## 8. Tell Bachs where to send payment news
1. In the Bachs dashboard (sandbox) open the webhooks section and add an endpoint:
`https://YOUR_PROJECT_REF.supabase.co/functions/v1/bachs-webhook`
2. Choose the events: `collection.succeeded` (and `checkout.expired` if offered).
3. Bachs shows a **signing secret** for the endpoint. Save it in Supabase:
```bash
npx supabase secrets set BACHS_WEBHOOK_SECRET=the_signing_secret
```

## 9. Connect the website
Open `web/config.js` in any text editor and fill in:
- `SUPABASE_URL` and `SUPABASE_ANON_KEY` from step 5
- `SITE_URL` your website address (for now the `.pages.dev` address Cloudflare gives you)
- keep `TEST_MODE: true` until you go live

## 10. Deploy the website (Cloudflare Pages)
1. dash.cloudflare.com > **Workers & Pages** > **Create** > **Pages** > **Upload assets**.
2. Upload the **contents of the `web` folder** (index.html must be at the top level). Name the project, **Deploy**.
3. If you used a temporary address for `SITE_URL`, then after you add your domain (**Custom domains**), update `SITE_URL` in `web/config.js` AND the Supabase secret from step 7 AND the Supabase Site URL from step 3, then upload again.
The file `web/_headers` adds the website's security rules. Do not delete it.

## 11. Try it (test money only)
1. Open your site, create an account, confirm the email, then make yourself admin (step 4).
2. Make a wish (text only is easiest). It goes live straight away. To give it a verified badge, open **Me > Admin panel**, tick the checks and press **Give verified badge**.
3. In a private window (or another phone) open the site, send a gift. On Bachs's page pay with a sandbox test method (see Bachs's "Testing" docs).
4. You should land back on the site with the animation. In **Table Editor > gifts** the row says `paid`, and the wish's `raised_kobo` rose by half the amount.
If the gift stays `pending`, the webhook URL or signing secret in step 8 is wrong. Check **Edge Functions > bachs-webhook > Logs**.
If paying fails at the start, check **Edge Functions > init-gift > Logs**.

## 12. Balances and withdrawals (how paying people works)
- Every person sees **Your balance** in the **Me** tab. It is the wish share (50%) of every gift their wishes received, minus what they already withdrew.
- They tap **Withdraw**, enter an amount (smallest is N1,000), their bank, account number and account name, and send the request. Only one request can wait at a time.
- You see it in **Admin panel > Withdrawals to pay**. Send the money from your own bank or Bachs balance, check the account name matches, then tap **I have sent the money**. If something is wrong, tap **Reject** with a reason, and the money goes back to their balance.
- **Why payouts are manual:** Bachs payouts can only send money to your own bank accounts, not to your users' accounts. Paying many people automatically needs Bachs's Connect product (each person becomes a connected account) or a different payout provider. Ask Bachs support whether Connect is open to you.
- Holding people's money and paying it out can bring legal and tax duties (and verification of who you pay). Get advice before using live money.

## 12b. Money flow and paying out (important)
- Bachs collects the full gift. In this build the 50% for the person is only **counted** in the database. Paying the supplier or person is a separate, manual step at first, done from your Bachs balance.
- Holding and passing on other people's money can bring legal and tax duties. Get proper advice before taking live money.
- Going live with Bachs needs their verification of you or your business. Until then, stay in the sandbox.
- Before a public launch, add a Privacy Policy and Terms page (not included here).

## 13. Safety checklist before going live
- Two-step login on Supabase, Bachs, Cloudflare, GitHub and the email account.
- No secret key in any website file or repository. Add `.env` to `.gitignore`.
- Turn on database backups (Supabase **Database > Backups**).
- Switch to live: create a **live** API key and live webhook endpoint in Bachs, then run `npx supabase secrets set BACHS_API_KEY=<live key> BACHS_WEBHOOK_SECRET=<live signing secret> BACHS_API_BASE=https://api.bachs.io`, and set `TEST_MODE: false` in `web/config.js`.
- Test live payments with a small amount of your own money first.

## Running the security checks
`tests/` holds 84 checks of the database rules (a stranger cannot read private data, a user cannot verify themselves, fake gifts, read others' gifts, or upload into another person's folder, and so on). They were run against a local Postgres copy of Supabase. Order: `supabase_stub.sql`, `0001_init.sql`, `0002_additions.sql`, `0003_bachs.sql`, `0004_wallet.sql`, `0005_instant_wishes.sql`, `security_tests.sql`, `security_tests_0002.sql`, `security_tests_0004.sql`. The webhook signature check was tested with 11 checks. The website and the Supabase/Bachs connection were tested with simulated responses only, and the Bachs request format follows docs.bachs.io as I read it. It was not run against a real Bachs account. The first real test is step 11.
