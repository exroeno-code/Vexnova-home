import { createFileRoute } from "@tanstack/react-router";
import CommunityPage from "@/components/pages/CommunityPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/community")({
  head: () =>
    createPageSeoHead({
      title: "Community & Socials — VEXNOVA LABS",
      description:
        "Connect with VEXNOVA LABS, follow proposed social profiles, and explore the research, engineering and technology conversations we are building toward.",
      path: "/community",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Community & Socials", path: "/community" },
      ],
    }),
  component: CommunityPage,
});
