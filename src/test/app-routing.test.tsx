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
