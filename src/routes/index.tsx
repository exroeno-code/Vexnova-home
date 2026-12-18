import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/Home";
import {
  createPageSeoHead,
  HOME_DESCRIPTION,
  HOME_TITLE,
  SITE_ORIGIN,
  SITE_LOGO_URL,
} from "@/lib/siteSeo";

const organizationJsonLd = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}/#organization`,
  name: "VEXNOVA LABS",
  url: `${SITE_ORIGIN}/`,
  description: HOME_DESCRIPTION,
  logo: {
    "@type": "ImageObject",
    url: SITE_LOGO_URL,
    width: 256,
    height: 256,
  },
  founder: {
    "@type": "Person",
    name: "Enosh Yeswa",
    sameAs: ["https://github.com/enigmacxenosx"],
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kakamega",
    addressCountry: "KE",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Kakamega" },
    { "@type": "Country", name: "Kenya" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+254798303978",
    contactType: "business inquiries",
  },
  sameAs: [
    "https://www.instagram.com/vexnovalabs/",
    "https://x.com/vexnovalabs",
    "https://www.linkedin.com/in/vexnova-labs-b42b87455/",
    "https://www.youtube.com/channel/UC94-DmQUwbBWkqjsHJ2bjCw",
  ],
};

const websiteJsonLd = {
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#website`,
  url: `${SITE_ORIGIN}/`,
  name: "VEXNOVA LABS",
  description: HOME_DESCRIPTION,
  publisher: { "@id": `${SITE_ORIGIN}/#organization` },
  inLanguage: "en",
};

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [organizationJsonLd, websiteJsonLd],
};

export const Route = createFileRoute("/")({
  head: () => {
    const seo = createPageSeoHead({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      path: "/",
    });

    return {
      ...seo,
      links: [
        ...(seo.links ?? []),
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Lexend:wght@300;500;600&display=swap",
        },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(homepageJsonLd),
        },
      ],
    };
  },
  component: Home,
});
