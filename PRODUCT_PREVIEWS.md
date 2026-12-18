# Product demonstrations

The services page embeds two static demonstrations from this repository:

| Demonstration | Files | How it is presented |
| --- | --- | --- |
| Blendy | `public/previews/blendy/index.html` | Restaurant and café website concept |
| HAVEN | `public/previews/haven/index.html` | Smart-home automation dashboard concept |

Both are demonstrations only. They do not process live orders, connect to physical devices, or represent an operational customer service. Each card provides an option to open the demonstration in a separate tab.

Hotel management systems are a proposed VEXNOVA LABS offering. There is currently no hotel-management preview build in `public/previews/hotel/`; the folder is intentionally empty and the hotel card must not show a demo button until a real build is added and reviewed.

The older `public/previews/business/` static site is not mapped to the Blendy or HAVEN cards. Do not silently substitute it for either product demonstration.

For Vite-based demos, build with `base: "./"` so CSS, JavaScript, images, fonts and video load from the preview folder. Keep each demo self-contained. The parent page embeds demos in a sandboxed iframe without same-origin access and also provides a click-to-open link. The demos are static and do not depend on parent-site authentication or persistent browser storage. Review any future demo that requires authentication, same-origin APIs, persistent storage or additional browser privileges before changing the sandbox.
