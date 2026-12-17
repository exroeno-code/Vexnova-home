import { createFileRoute } from "@tanstack/react-router";

import WorkWithUsPage from "@/components/pages/WorkWithUsPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/work-with-us")({
  head: () =>
    createPageSeoHead({
      title: "Work With Us — VEXNOVA LABS",
      description:
        "Bring VEXNOVA LABS your next challenge, opportunity, or idea. We turn useful ideas into practical technology and real-world progress.",
      path: "/work-with-us",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Work With Us", path: "/work-with-us" },
      ],
    }),
  component: WorkWithUsPage,
});
