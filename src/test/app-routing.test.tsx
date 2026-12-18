import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

const publicRoutes = ["/", "/mission-vision", "/team", "/work-with-us", "/privacy", "/terms"] as const;
function match(path: string) {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return router.matchRoutes(path).at(-1)?.routeId;
}

describe("App routing", () => {
  it("matches the homepage", () => expect(match("/")).not.toBe(rootRouteId));
  it("matches the Work With Us page", () => expect(match("/work-with-us")).toBe("/work-with-us"));
  it.each(publicRoutes)("matches the public route %s", path => expect(match(path)).not.toBe(rootRouteId));
  it("matches the account route", () => expect(match("/account")).toBe("/account"));

  it("mounts the contact section targeted by homepage and footer links", () => {
    const home = readFileSync(resolve(process.cwd(), "src/components/Home.tsx"), "utf8");
    const contact = readFileSync(resolve(process.cwd(), "src/components/Contact.tsx"), "utf8");
    const footer = readFileSync(resolve(process.cwd(), "src/components/Footer.tsx"), "utf8");
    expect(home).toContain("<Contact />");
    expect(contact).toContain('id="contact"');
    expect(footer).toContain('href="/#contact"');
  });

  it("keeps every homepage navigation anchor connected to a rendered section", () => {
    const home = readFileSync(resolve(process.cwd(), "src/components/Home.tsx"), "utf8");
    const navbar = readFileSync(resolve(process.cwd(), "src/components/SiteNavbar.tsx"), "utf8");
    const footer = readFileSync(resolve(process.cwd(), "src/components/Footer.tsx"), "utf8");
    const services = readFileSync(resolve(process.cwd(), "src/components/Services.tsx"), "utf8");
    const about = readFileSync(resolve(process.cwd(), "src/components/About.tsx"), "utf8");
    const team = readFileSync(resolve(process.cwd(), "src/components/Team.tsx"), "utf8");
    const contact = readFileSync(resolve(process.cwd(), "src/components/Contact.tsx"), "utf8");

    for (const section of ["hero", "solutions", "about", "team", "contact"]) {
      expect(navbar).toContain(`section: "${section}"`);
    }
    expect(home).toContain('<section id="hero"');
    expect(services).toContain('id="solutions"');
    expect(about).toContain('id="about"');
    expect(about).toContain('id="exploration-heading"');
    expect(team).toContain('id="team"');
    expect(contact).toContain('id="contact"');
    expect(home).toContain("<Contact />");
    expect(footer).toContain('href="/#contact"');
    expect(footer).toContain('href="/#exploration-heading"');
  });

  it("keeps each advertised product demo mapped to an existing static file", () => {
    const services = readFileSync(resolve(process.cwd(), "src/components/Services.tsx"), "utf8");
    expect(services).toContain('"/previews/blendy/index.html"');
    expect(services).toContain('"/previews/haven/index.html"');
    expect(readFileSync(resolve(process.cwd(), "public/previews/blendy/index.html"), "utf8")).toContain("<title>");
    expect(readFileSync(resolve(process.cwd(), "public/previews/haven/index.html"), "utf8")).toContain("<title>");
    expect(services).toContain('"hotel-management-systems": null');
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
