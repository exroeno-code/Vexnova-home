import { createFileRoute } from "@tanstack/react-router";

import { MissionVisionPage } from "@/components/pages/MissionVisionPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/mission-vision")({
  head: () =>
    createPageSeoHead({
      title: "Our Mission & Vision — VEXNOVA LABS",
      description:
        "To help organizations in Kenya and beyond work smarter, operate stronger, and grow with confidence through practical AI, intelligent automation, reliable IT infrastructure, and dependable technology services.",
      path: "/mission-vision",
    }),
  component: MissionVisionPage,
});
