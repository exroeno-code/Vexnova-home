import { createFileRoute } from "@tanstack/react-router";
import { ResetPassword } from "@/components/ResetPassword";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/reset-password")({
  head: () =>
    createPageSeoHead({
      title: "Reset your password — VEXNOVA LABS",
      description: "Set a new password for your VEXNOVA LABS account.",
      path: "/reset-password",
      noIndex: true,
    }),
  component: ResetPassword,
});
