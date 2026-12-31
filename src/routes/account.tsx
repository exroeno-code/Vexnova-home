import { createFileRoute } from "@tanstack/react-router";
import AccountPage from "@/components/pages/AccountPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/account")({
  head: () =>
    createPageSeoHead({
      title: "Log in — VEXNOVA LABS",
      description: "Log in to your VEXNOVA LABS account with Google or a secure email link, and manage your profile.",
      path: "/account",
      noIndex: true,
    }),
  component: AccountPage,
});
