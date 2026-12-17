import { createFileRoute } from "@tanstack/react-router";
import TeamPage from "@/components/pages/TeamPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/team")({
  head: () =>
    createPageSeoHead({
      title: "Our Team — VEXNOVA LABS",
      description:
        "Meet the team behind VEXNOVA LABS and learn how we turn real needs into practical technology work.",
      path: "/team",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Our Team", path: "/team" },
      ],
    }),
  component: TeamPage,
});
