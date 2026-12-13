import { createFileRoute } from "@tanstack/react-router";
import { TermsOfService } from "@/components/pages/LegalPages";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/terms")({
  head: () =>
    createPageSeoHead({
      title: "Terms of Service — VEXNOVA LABS",
      description: "Terms for using the VEXNOVA LABS website and enquiring about its services.",
      path: "/terms",
      noIndex: true,
    }),
  component: TermsOfService,
});
