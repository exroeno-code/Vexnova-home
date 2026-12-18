# Product demonstrations

The services page embeds two static demonstrations from this repository:

| Demonstration | Files | How it is presented |
| --- | --- | --- |
| Blendy | `public/previews/blendy/index.html` | Restaurant and café website concept |
| HAVEN | `public/previews/haven/index.html` | Smart-home automation dashboard concept |

Both are demonstrations only. They do not process live orders, connect to physical devices, or represent an operational customer service. Each card provides an option to open the demonstration in a separate tab.

The preview routes receive a dedicated, enforced Content Security Policy with the `sandbox allow-scripts` directive. This gives each demo an opaque origin even when opened directly, so its scripts cannot access the parent site's origin-bound browser storage or Supabase session. The policy also blocks outbound connections and form submissions while allowing the static assets, Google Fonts used by HAVEN, and its CloudFront-hosted demonstration video.

The parent page also embeds each demo in a sandboxed iframe without `allow-same-origin`. Do not add `allow-same-origin` to these iframe attributes or to the preview CSP. The demos must remain static and must not depend on parent-site authentication, persistent browser storage, or network APIs.

Hotel management systems are a proposed VEXNOVA LABS offering. There is currently no hotel-management preview build in `public/previews/hotel/`; the folder is intentionally empty and the hotel card must not show a demo button until a real build is added and reviewed.

The older, unused `public/previews/business/` stock template has been removed. It was not mapped to the Blendy or HAVEN cards and must not be reintroduced as a substitute.

For Vite-based demos, build with `base: "./"` so CSS, JavaScript, images, fonts and video load from the preview folder. Review any future demo that requires authentication, same-origin APIs, persistent storage or additional browser privileges before changing the sandbox.
