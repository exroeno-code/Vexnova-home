import { createFileRoute } from "@tanstack/react-router";
import AccountPage from "@/components/pages/AccountPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/account")({
  head: () =>
    createPageSeoHead({
      title: "Your Account — VEXNOVA LABS",
      description: "Sign in to your VEXNOVA LABS account with Google or an email link, and manage your profile.",
      path: "/account",
      noIndex: true,
    }),
  component: AccountPage,
});
