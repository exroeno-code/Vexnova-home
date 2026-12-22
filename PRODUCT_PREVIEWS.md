# Archived product demonstrations

The following static demonstrations are retained in the repository as historical examples. They are not part of the current VEXNOVA LABS five-division portfolio and are not promoted from the homepage or current solutions catalogue.

| Demonstration | Files | Historical purpose |
| --- | --- | --- |
| Blendy | `public/previews/blendy/index.html` | Restaurant and café website concept |
| HAVEN | `public/previews/haven/index.html` | Smart-home automation dashboard concept |

Both are demonstrations only. They do not process live orders, connect to physical devices, or represent an operational customer service. Their presence in the repository should not be interpreted as a current product commitment.

The preview routes receive a dedicated, enforced Content Security Policy with the `sandbox allow-scripts` directive. This gives each demo an opaque origin even when opened directly, so its scripts cannot access the parent site's origin-bound browser storage or Supabase session. The policy also blocks outbound connections and form submissions while allowing the static assets, Google Fonts used by HAVEN, and its CloudFront-hosted demonstration video.

The parent page embeds each demo in a sandboxed iframe without `allow-same-origin`. Do not add `allow-same-origin` to these iframe attributes or to the preview CSP. The demos must remain static and must not depend on parent-site authentication, persistent browser storage, or network APIs.

For Vite-based demos, build with `base: "./"` so CSS, JavaScript, images, fonts and video load from the preview folder. Review any future demo that requires authentication, same-origin APIs, persistent storage or additional browser privileges before changing the sandbox.
