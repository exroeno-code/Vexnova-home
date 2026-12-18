import { createFileRoute } from "@tanstack/react-router";
import { ServiceCategoryDetailPage } from "@/components/pages/ServiceCategoryDetailPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/services/websites-business-systems")({
  head: () => {
    const seo = createPageSeoHead({
      title: "Websites & Business Systems | VEXNOVA LABS",
      description:
        "Custom websites, booking tools, and dependable software built around how your operations run.",
      path: "/services/websites-business-systems",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Websites & Business Systems", path: "/services/websites-business-systems" },
      ],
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
    };
  },
  component: () => <ServiceCategoryDetailPage category="websites-business-systems" />,
});
