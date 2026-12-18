# Account sign-in setup

The `/account` page supports Google OAuth and passwordless email sign-in links through Supabase Auth. Signed-in visitors can view and edit their display name in the existing private `public.profiles` table.

## Environment variables

Set these in Vercel and local `.env.local`:

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable key (or legacy anon key) |

Only the public key belongs in browser variables. Never expose a service-role key in a `VITE_*` variable. Redeploy after changing environment variables.

## Redirect URLs

In Supabase → Authentication → URL Configuration, set the site URL to `https://vexnovalabs.vercel.app` and allow `https://vexnovalabs.vercel.app/account` plus `http://localhost:8080/account`.

## Google sign-in

Create a Web OAuth client in Google Cloud Console. Add the Supabase callback URL shown under Authentication → Providers → Google as an authorised redirect URI. Configure the client ID and secret in Supabase; the secret stays in Supabase.

## Email sign-in

Enable the Email provider. Configure custom SMTP before public launch because the default sender is rate-limited.

## Database and access

Apply `drizzle/migrations/0000_create_private_profiles.sql` to Supabase. It enables row-level security and limits profile access to the authenticated owner.

This implementation is passwordless; it does not use password credentials or a separate password-reset flow.
