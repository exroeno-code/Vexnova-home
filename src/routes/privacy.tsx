import { createFileRoute } from "@tanstack/react-router";
import { LegalDocumentsPage } from "@/components/pages/LegalDocumentsPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    createPageSeoHead({
      title: "Privacy Policy & Terms of Service — VEXNOVA LABS",
      description:
        "Privacy Policy and Terms of Service for VEXNOVA LABS, operated by Enosh Yeswa in Kenya.",
      path: "/privacy",
      noIndex: true,
    }),
  component: LegalDocumentsPage,
});
