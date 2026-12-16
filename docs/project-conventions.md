# Project conventions

- **Layout.** Site sections live in `src/components`. `src/components/Home.tsx` composes the single-page home, and `src/routes/*.tsx` only wrap page components. This keeps the imported Vexnova layout intact while using file routes.
- **Media.** Photos and videos are CDN assets in `src/assets/media`, looked up with `mediaUrl()` from `src/lib/media.ts` by their original filename. This keeps large media out of the repository.
- **Contact section.** `src/components/Contact.tsx` follows a meta.com-style layout using the `enquiry-*` gradient tokens. Keep reduced-motion support and the WhatsApp link.
- **WhatsApp enquiry.** Keep the Contact section's WhatsApp enquiry link direct and easy to access.
- **Generated files.** Do not edit a file whose header says it is automatically generated (for example `src/routeTree.gen.ts`).
- **Secrets.** Never commit secret values to the repository.
