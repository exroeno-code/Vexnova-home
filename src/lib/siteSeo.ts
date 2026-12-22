export const SITE_ORIGIN = "https://vexnovalabs.vercel.app";
export const SITE_LOGO_URL = `${SITE_ORIGIN}/favicon.png`;
export const SITE_SOCIAL_IMAGE_URL = `${SITE_ORIGIN}/hero-poster.webp`;

export const HOME_TITLE = "VEXNOVA LABS — Practical AI, Automation & Dependable Technology";
export const HOME_DESCRIPTION =
  "To become an internationally respected Artificial Intelligence Research and Engineering Laboratory, advancing the frontiers of intelligent systems through scientific discovery, technological innovation, and engineering excellence — shaping a future where intelligence expands human capabilities and helps solve humanity's most complex challenges.";

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  breadcrumbs?: readonly BreadcrumbItem[];
};

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function createBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_ORIGIN}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

export function createPageSeoHead({
  title,
  description,
  path,
  noIndex = false,
  breadcrumbs,
}: PageSeoInput) {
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
      { property: "og:image", content: SITE_SOCIAL_IMAGE_URL },
      { property: "og:image:type", content: "image/webp" },
      { property: "og:image:alt", content: "VEXNOVA LABS cinematic hero artwork" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SITE_SOCIAL_IMAGE_URL },
      { name: "twitter:image:alt", content: "VEXNOVA LABS cinematic hero artwork" },
      ...(noIndex ? [{ name: "robots", content: "noindex, follow" }] : []),
    ],
    ...(breadcrumbs
      ? {
          scripts: [
            {
              type: "application/ld+json",
              children: JSON.stringify(createBreadcrumbJsonLd(breadcrumbs)),
            },
          ],
        }
      : {}),
  };
}
