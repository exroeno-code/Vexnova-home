import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

const publicRoutes = [
  "/",
  "/solutions",
  "/mission-vision",
  "/team",
  "/work-with-us",
  "/privacy",
  "/terms",
] as const;
function match(path: string) {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return router.matchRoutes(path).at(-1)?.routeId;
}

describe("App routing", () => {
  it("matches the homepage", () => expect(match("/")).not.toBe(rootRouteId));
  it("matches the Hire Us page", () => expect(match("/work-with-us")).toBe("/work-with-us"));
  it("matches the shared Solutions page", () => expect(match("/solutions")).toBe("/solutions"));
  it.each(publicRoutes)("matches the public route %s", (path) =>
    expect(match(path)).not.toBe(rootRouteId),
  );
  it("redirects the legacy Terms URL to the combined legal page", () => {
    const termsRoute = readFileSync(resolve(process.cwd(), "src/routes/terms.tsx"), "utf8");
    expect(termsRoute).toContain('redirect({ to: "/privacy" })');
    expect(termsRoute).not.toContain("TermsOfService");
  });
  it("matches the account route", () => expect(match("/account")).toBe("/account"));

  it("keeps every homepage navigation anchor connected to a rendered section", () => {
    const home = readFileSync(resolve(process.cwd(), "src/components/Home.tsx"), "utf8");
    const navbar = readFileSync(resolve(process.cwd(), "src/components/SiteNavbar.tsx"), "utf8");
    const footer = readFileSync(resolve(process.cwd(), "src/components/Footer.tsx"), "utf8");
    const services = readFileSync(resolve(process.cwd(), "src/components/Services.tsx"), "utf8");
    const about = readFileSync(resolve(process.cwd(), "src/components/About.tsx"), "utf8");
    const team = readFileSync(resolve(process.cwd(), "src/components/Team.tsx"), "utf8");

    for (const section of ["hero", "solutions", "about", "team"]) {
      expect(navbar).toContain(`section: "${section}"`);
    }
    expect(navbar).toContain('label: "Hire Us", section: "work-with-us"');
    expect(navbar).not.toContain('section: "contact"');
    expect(home).toContain('<section id="hero"');
    expect(services).toContain('id="solutions"');
    expect(about).toContain('id="about"');
    expect(about).toContain('id="exploration-heading"');
    expect(team).toContain('id="team"');
    expect(home).not.toContain("Contact");
    expect(footer).not.toContain('href="/#contact"');
    expect(footer).toContain('href="/#exploration-heading"');
  });

  it("uses one shared portfolio source for homepage and full solutions", () => {
    const homeSolutions = readFileSync(resolve(process.cwd(), "src/components/Services.tsx"), "utf8");
    const fullSolutions = readFileSync(resolve(process.cwd(), "src/components/pages/AllSolutionsPage.tsx"), "utf8");
    const portfolio = readFileSync(resolve(process.cwd(), "src/data/solutionPortfolio.ts"), "utf8");
    const enquiry = readFileSync(resolve(process.cwd(), "src/components/pages/WorkWithUsPage.tsx"), "utf8");

    expect(homeSolutions).toContain("solutionDivisions");
    expect(fullSolutions).toContain("solutionDivisions as divisions");
    for (const division of [
      "Software Engineering & Development",
      "Intelligent Automation & AI",
      "Cybersecurity & Digital Protection",
      "Research & Innovation",
      "Digital Transformation & Advisory",
    ]) {
      expect(portfolio).toContain(division);
      expect(enquiry).toContain(division);
    }
    expect(homeSolutions).not.toContain("Hotel management systems");
    expect(homeSolutions).not.toContain("School management systems");
    expect(homeSolutions).not.toContain("Computer setup, network installation, and repairs");
    expect(enquiry).not.toContain("Online computer classes and digital-skills training");
  });

  it("keeps the account route out of the indexable sitemap", () => {
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    expect(sitemap).not.toContain("https://vexnovalabs.vercel.app/account");
  });
  it("lists the marketing pages in the sitemap", () => {
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");
    expect(sitemap).toContain("https://vexnovalabs.vercel.app/mission-vision");
    expect(sitemap).toContain("https://vexnovalabs.vercel.app/work-with-us");
  });
});
