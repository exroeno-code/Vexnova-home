import { createFileRoute } from "@tanstack/react-router";
import ITSupportPage from "@/components/pages/ITSupportPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/services/it-support")({
  head: () => {
    const seo = createPageSeoHead({
      title: "Cybersecurity & Digital Protection | VEXNOVA LABS",
      description:
        "Web application and infrastructure security assessments, network hardening, firewalling, endpoint protection, backup and recovery planning, uptime monitoring, and identity and access reviews.",
      path: "/services/it-support",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Cybersecurity & Digital Protection", path: "/services/it-support" },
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
