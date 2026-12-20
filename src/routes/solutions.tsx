import { createFileRoute } from "@tanstack/react-router";
import AllSolutionsPage from "@/components/pages/AllSolutionsPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/solutions")({
  head: () => {
    const seo = createPageSeoHead({
      title: "Solutions & Products | VEXNOVA LABS",
      description:
        "Explore VEXNOVA LABS solutions across software engineering, AI and agentic automation, cybersecurity, research, and digital transformation.",
      path: "/solutions",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Solutions & Products", path: "/solutions" },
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
  component: AllSolutionsPage,
});
