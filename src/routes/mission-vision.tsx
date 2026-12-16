import { createFileRoute } from "@tanstack/react-router";

import { MissionVisionPage } from "@/components/pages/MissionVisionPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/mission-vision")({
  head: () =>
    createPageSeoHead({
      title: "Our Mission & Vision — VEXNOVA LABS",
      description:
        "Discover VEXNOVA LABS’ mission to help organizations work smarter and our vision for trusted, next-generation technology that creates lasting progress.",
      path: "/mission-vision",
    }),
  component: MissionVisionPage,
});
