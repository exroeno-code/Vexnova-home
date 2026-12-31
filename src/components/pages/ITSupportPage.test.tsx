import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import ITSupportPage from "./ITSupportPage";

describe("Cybersecurity & Digital Protection page", () => {
  it("presents the three current security and resilience areas", () => {
    render(<ITSupportPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Cybersecurity & Digital Protection" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Web application & infrastructure assessments" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Hardening, firewalls & endpoint security" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Backup, recovery & identity controls" })).not.toBeNull();
  });

  it("offers direct contact for a security project", () => {
    render(<ITSupportPage />);

    const whatsappLink = screen.getByRole("link", { name: /discuss a security project on whatsapp/i });
    const emailLink = screen.getByRole("link", { name: /vexnovaservice@gmail.com/i });

    expect(whatsappLink.getAttribute("href")).toContain("https://wa.me/254798303978");
    expect(decodeURIComponent(whatsappLink.getAttribute("href") ?? "")).toContain("cybersecurity");
    expect(emailLink.getAttribute("href")).toContain("mailto:vexnovaservice@gmail.com");
  });

  it("expands security-area details", () => {
    render(<ITSupportPage />);

    fireEvent.click(screen.getByRole("button", { name: "More about Application security" }));
    expect(screen.getByText("Assess web applications and supporting infrastructure for common security weaknesses.")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Less about Application security" })).not.toBeNull();
  });

  it("preserves the former IT support URL as a compatible route", () => {
    const routeFile = readFileSync(resolve(process.cwd(), "src/routes/services/it-support.tsx"), "utf8");
    expect(routeFile).toContain('createFileRoute("/services/it-support")');
    expect(routeFile).toContain("Cybersecurity & Digital Protection");
    expect(routeFile).not.toContain("Computer setup");
  });
});
