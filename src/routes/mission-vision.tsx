import { createFileRoute } from "@tanstack/react-router";

import { MissionVisionPage } from "@/components/pages/MissionVisionPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/mission-vision")({
  head: () =>
    createPageSeoHead({
      title: "Our Mission & Vision — VEXNOVA LABS",
      description:
        "VEXNOVA LABS aims to become an internationally respected Artificial Intelligence Research and Engineering Laboratory, advancing the frontiers of intelligent systems through scientific discovery, technological innovation, and engineering excellence — shaping a future where intelligence expands human capabilities and helps solve humanity's most complex challenges.",
      path: "/mission-vision",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Our Mission & Vision", path: "/mission-vision" },
      ],
    }),
  component: MissionVisionPage,
});
