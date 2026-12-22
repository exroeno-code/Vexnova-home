import { createFileRoute } from "@tanstack/react-router";

import { MissionVisionPage } from "@/components/pages/MissionVisionPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/mission-vision")({
  head: () =>
    createPageSeoHead({
      title: "Our Mission & Vision — VEXNOVA LABS",
      description:
        "To explore the frontiers of artificial intelligence through scientific research, advanced engineering and technological innovation, developing intelligent systems and solutions that expand human capabilities and address complex real-world challenges.",
      path: "/mission-vision",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Our Mission & Vision", path: "/mission-vision" },
      ],
    }),
  component: MissionVisionPage,
});
