# Product card website previews

The Hotel management systems and Business websites cards can embed two separate static site builds from this repository:

- Hotel preview: `public/previews/hotel/`
- Business website preview: `public/previews/business/`

Place the contents of each production build directly in its folder, with `index.html` at the folder root. For Vite-based demos, build with `base: "./"` so CSS, JavaScript, images, fonts, and video load from that preview folder rather than Vexnova's root. Keep each site self-contained; do not copy only its source files and expect the parent site to build it automatically.

Once the builds are present, set the corresponding values in `productPreviewSources` in `src/components/Services.tsx` to `/previews/hotel/index.html` and `/previews/business/index.html`. Using the explicit `index.html` path keeps the previews accessible through Vite’s development server as well as production static hosting. The existing hotel photo and VEXNOVA WEB graphic remain as fallbacks until their URLs are configured. The preview source is applied only to the two product cards; the featured hotel-service card is unaffected.

The embedded frame is 4:3 and sandboxed: scripts, forms, and popups are enabled, but the embedded site is not granted same-origin access to the Vexnova page. Static demos should work in this setup. If either site depends on authentication, local storage, same-origin APIs, or other browser privileges, send its source or hosted URL so the embedding approach can be reviewed. Hosted sites must permit framing through their security headers; if they do not, use a click-to-open preview instead.

No website content is embedded until the actual builds or URLs are provided and reviewed.
