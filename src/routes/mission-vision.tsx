import { createFileRoute } from "@tanstack/react-router";

import { MissionVisionPage } from "@/components/pages/MissionVisionPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/mission-vision")({
  head: () =>
    createPageSeoHead({
      title: "Our Mission & Vision — VEXNOVA LABS",
      description:
        "VEXNOVA LABS explores artificial intelligence through scientific research and advanced engineering, developing intelligent systems that extend human capabilities and address complex real-world challenges.",
      path: "/mission-vision",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Our Mission & Vision", path: "/mission-vision" },
      ],
    }),
  component: MissionVisionPage,
});
