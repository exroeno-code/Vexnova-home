import { createFileRoute } from "@tanstack/react-router";
import TeamPage from "@/components/pages/TeamPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/team")({
  head: () =>
    createPageSeoHead({
      title: "Leadership & Team — VEXNOVA LABS",
      description:
        "Meet the founder and core leadership roles shaping VEXNOVA LABS in Kakamega, Kenya.",
      path: "/team",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Our Team", path: "/team" },
      ],
    }),
  component: TeamPage,
});
