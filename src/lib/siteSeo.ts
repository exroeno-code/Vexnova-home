export const SITE_ORIGIN = "https://vexnovalabs.vercel.app";
export const SITE_LOGO_URL = `${SITE_ORIGIN}/favicon.png`;

export const HOME_TITLE = "VEXNOVA LABS — Practical AI, Automation & Dependable Technology";
export const HOME_DESCRIPTION =
  "To help organizations in Kenya and beyond work smarter, operate stronger, and grow with confidence through practical AI, intelligent automation, reliable IT infrastructure, and dependable technology services.";

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export function createPageSeoHead({ title, description, path, noIndex = false }: PageSeoInput) {
  const url = path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;

  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "VEXNOVA LABS" },
      { property: "og:image", content: SITE_LOGO_URL },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "256" },
      { property: "og:image:height", content: "256" },
      { property: "og:image:alt", content: "VEXNOVA LABS brand mark" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SITE_LOGO_URL },
      { name: "twitter:image:alt", content: "VEXNOVA LABS brand mark" },
      ...(noIndex ? [{ name: "robots", content: "noindex, follow" }] : []),
    ],
  };
}
