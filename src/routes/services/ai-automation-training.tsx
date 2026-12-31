import { createFileRoute } from "@tanstack/react-router";
import { ServiceCategoryDetailPage } from "@/components/pages/ServiceCategoryDetailPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/services/ai-automation-training")({
  head: () => {
    const seo = createPageSeoHead({
      title: "Intelligent Automation & AI | VEXNOVA LABS",
      description:
        "AI workflow automation, multi-step orchestration, private RAG knowledge bases, internal copilots, and communication support automation.",
      path: "/services/ai-automation-training",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Intelligent Automation & AI", path: "/services/ai-automation-training" },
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
  component: () => <ServiceCategoryDetailPage category="ai-automation-training" />,
});
