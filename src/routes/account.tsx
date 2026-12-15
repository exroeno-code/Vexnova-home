import { createFileRoute } from "@tanstack/react-router";
import AccountPage from "@/components/pages/AccountPage";
import { createPageSeoHead } from "@/lib/siteSeo";

export const Route = createFileRoute("/account")({
  head: () =>
    createPageSeoHead({
      title: "Your Account — VEXNOVA LABS",
      description:
        "Preview the VEXNOVA LABS account and profile experience. Account sign-in is being prepared.",
      path: "/account",
      noIndex: true,
    }),
  component: AccountPage,
});
