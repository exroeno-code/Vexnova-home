# Homepage Category Cards Implementation Plan

> **For agentic workers:** Treat the approved scope below as authoritative. Keep the screenshot itself out of the site; use only its category content.

**Goal:** Restore the original three homepage cards while using the three category titles, statuses, and summaries shown in the user's screenshot.

**Architecture:** Keep the existing `FeaturedCard` presentation, responsive grid, visual assets, and enquiry interactions. Build its three category offers from the screenshot copy and existing offer details; leave product cards and the IT Support page asset repair separate. No production deployment.

**Tech Stack:** React, TypeScript, Vite, Tailwind CSS, Vitest.

**Spec:** User instruction to preserve original cards and use the screenshot's details; screenshot is a demonstration/reference, not a site asset.

## Global Constraints
- Do not insert the screenshot image or recreate its table-like demonstration block on the homepage.
- Preserve original card design and behavior; update only the three category card data.
- Keep changes local; do not push or deploy without explicit authorization.

## Review Focus
- Category headings, statuses, or summaries differ from the reference.
- Restored card visuals no longer map to the intended category.
- Card enquiry details or accessible heading text are lost.
- Old screenshot-style table remains in the normal homepage render path.
- The independent IT Support image fix regresses or its local assets fail to build/serve.

---

## Approaches
1. Embed the screenshot as an image — rejected; it was only a demonstration.
2. Keep the black category summary table — rejected; it is the unwanted homepage content.
3. Restore the original three-card grid and feed it the screenshot's text/statuses — selected by the user; preserves the design and uses the reference as content only.

## Task List

### Task 1: Restore the homepage category cards
**Files:** `src/components/Services.tsx`
**Acceptance criteria:** The no-search homepage renders the original three-card grid; cards show IT Support & Infrastructure / Available, Websites & Business Systems / On request, and AI, Automation & Training / Flagship & Labs with the exact screenshot summaries; no screenshot/table block remains; card visuals and enquiry controls remain usable.
**Verification:** `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`; inspect homepage preview and check mobile/desktop layout.

### Task 2: Keep IT Support images self-hosted and working
**Files:** `src/components/pages/ITSupportServiceCards.tsx`, `public/images/it-support/*.svg`
**Acceptance criteria:** Each of the three IT Support service cards references a distinct bundled local illustration directly, without the broken CDN mapper.
**Verification:** Confirm source and built URLs return HTTP 200 and parse as SVG; confirm `/services/it-support` preview HTML references those paths.

### Final checkpoint
- No production push or deployment performed.
- Final diff contains only the two requested UI fixes and their local image assets (plus this plan).
