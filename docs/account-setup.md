# Account sign-in setup

The `/account` page supports Google OAuth and passwordless email sign-in links through Supabase Auth. Signed-in visitors can view and edit their display name in the existing private `public.profiles` table.

## Environment variables

Set these in Vercel and local `.env.local`:

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable key (or legacy anon key) |
| `VITE_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile site key |

Only public keys belong in browser variables. Never expose a Supabase service-role key or the Turnstile secret key in a `VITE_*` variable. Redeploy after changing environment variables.

## Redirect URLs

In Supabase → Authentication → URL Configuration, set the site URL to `https://vexnovalabs.vercel.app` and allow `https://vexnovalabs.vercel.app/account` plus `http://localhost:8080/account`.

## Google sign-in

Create a Web OAuth client in Google Cloud Console. Add the Supabase callback URL shown under Authentication → Providers → Google as an authorised redirect URI. Configure the client ID and secret in Supabase; the secret stays in Supabase.

## Email sign-in abuse protection

Email-link sign-in is fail-closed in the website until `VITE_TURNSTILE_SITE_KEY` is configured. The page renders Cloudflare Turnstile and passes its one-use token to Supabase Auth with `signInWithOtp`. The 60-second browser cooldown is only a user-experience measure; it is not a security control.

Complete these steps in the live dashboards before enabling email sign-in:

1. **Cloudflare Turnstile:** Create a widget for `vexnovalabs.vercel.app` and any production custom domain. Add `localhost` only if you need local testing. Copy its Sitekey into Vercel as `VITE_TURNSTILE_SITE_KEY`.
2. **Supabase CAPTCHA:** In Supabase → Authentication → Bot and Abuse Protection, enable CAPTCHA, select Cloudflare Turnstile, and enter the Turnstile **Secret key**. Keep this secret in Supabase only.
3. **Supabase rate limits:** In Supabase → Authentication → Rate Limits, review the email OTP endpoint limit and the per-recipient resend interval. Start with a conservative email OTP cap (for example, 10 sends per hour) and at least a 60-second resend interval, then adjust to real traffic. Supabase documents a default OTP limit of 360 per hour and a 60-second resend window; the browser cooldown does not replace these server-side limits.
4. **Custom SMTP:** Configure a verified sender and custom SMTP provider in Supabase before public launch. Verify the sending domain's SPF and DKIM records, add DMARC where available, and disable click tracking for authentication links so the redirect URL is not rewritten. Store SMTP credentials only in the Supabase dashboard.

Do not consider email sign-in production-ready until the Supabase CAPTCHA toggle, server-side rate limits, and custom SMTP have all been configured and a real sign-in email has been tested.

References: [Supabase CAPTCHA protection](https://supabase.com/docs/guides/auth/auth-captcha), [Supabase production checklist and auth rate limits](https://supabase.com/docs/guides/deployment/going-into-prod), [Supabase custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp).
 
## Database and access

Apply the SQL migrations in `drizzle/migrations/` to the same Supabase project that serves the website, in journal order. Migration `0000_create_private_profiles.sql` creates the private profile table and its owner-only RLS policies; migration `0001_profiles_display_name_update_only.sql` removes table-wide UPDATE and grants UPDATE only on `display_name`. The Drizzle model in `drizzle/schema.ts` tracks the application-owned columns and display-name constraint; the Supabase `auth.users` foreign key, RLS, and grants remain SQL-managed. Authenticated users can select/insert only `user_id` and `display_name`, and update only `display_name`; `created_at` remains database-controlled.

This implementation is passwordless; it does not use password credentials or a separate password-reset flow.
