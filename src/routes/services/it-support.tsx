import { createFileRoute } from "@tanstack/react-router";
import ITSupportPage from "@/components/pages/ITSupportPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/services/it-support")({
  head: () => {
    const seo = createPageSeoHead({
      title: "IT Support & Infrastructure in Kakamega | VEXNOVA LABS",
      description:
        "Computer setup, hardware and software troubleshooting, network installation, maintenance, and on-site IT support in Kakamega and surrounding areas.",
      path: "/services/it-support",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "IT Support & Infrastructure", path: "/services/it-support" },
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
  component: ITSupportPage,
});
