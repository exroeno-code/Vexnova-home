import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPolicy } from "@/components/pages/LegalPages";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    createPageSeoHead({
      title: "Privacy Policy — VEXNOVA LABS",
      description: "How VEXNOVA LABS handles information when you use this website.",
      path: "/privacy",
      noIndex: true,
    }),
  component: PrivacyPolicy,
});
