import { createFileRoute } from "@tanstack/react-router";

import { MissionVisionPage } from "@/components/pages/MissionVisionPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/mission-vision")({
  head: () =>
    createPageSeoHead({
      title: "Our Mission & Vision — VEXNOVA LABS",
      description:
        "Practical technology, intelligent automation, and responsible AI that help organizations work smarter and grow with confidence.",
      path: "/mission-vision",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Our Mission & Vision", path: "/mission-vision" },
      ],
    }),
  component: MissionVisionPage,
});
