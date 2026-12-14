<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

# Project rules
- Site sections live in src/components; src/components/Home.tsx composes the single-page home and src/routes/*.tsx only wrap page components. Why: keeps the imported Vexnova layout intact while using file routes.
- Photos and videos are CDN assets in src/assets/media, looked up with mediaUrl() from src/lib/media.ts by their original filename. Why: keeps big media out of the repo.
- Contact section (src/components/Contact.tsx) follows a meta.com-style layout using the enquiry-* gradient tokens; keep reduced-motion support and the WhatsApp link. Why: user-chosen design.
- Account popover uses Lovable Cloud auth (email, Google, Lovable); profiles are owner-only rows in public.profiles. Why: carried over from the source app.
