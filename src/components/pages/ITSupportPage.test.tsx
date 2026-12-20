import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import ITSupportPage from "./ITSupportPage";

describe("Cybersecurity & Infrastructure page", () => {
  it("keeps the four requested IT services in their correct page cards", () => {
    render(<ITSupportPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Cybersecurity & Infrastructure" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Computer setup & configuration" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Troubleshooting & repairs" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Networks & ongoing support" })).not.toBeNull();
    expect(screen.getByText("Network installation for schools, offices, and small businesses.")).not.toBeNull();
    expect(screen.getByText("Ongoing maintenance & on-site support in Kakamega and surrounding areas.")).not.toBeNull();
  });

  it("offers the requested direct WhatsApp and email contact options", () => {
    render(<ITSupportPage />);

    const whatsappLink = screen.getByRole("link", { name: /book it support on whatsapp/i });
    const emailLink = screen.getByRole("link", { name: /vexnovaservice@gmail.com/i });

    expect(whatsappLink.getAttribute("href")).toContain("https://wa.me/254798303978");
    expect(decodeURIComponent(whatsappLink.getAttribute("href") ?? "")).toContain("book IT support");
    expect(emailLink.getAttribute("href")).toContain("mailto:vexnovaservice@gmail.com");
  });

  it("expands service-specific details from a card", () => {
    render(<ITSupportPage />);

    fireEvent.click(screen.getByRole("button", { name: "More about Computer setup & configuration" }));
    expect(screen.getByText("The listed service is computer setup & configuration.")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Less about Computer setup & configuration" })).not.toBeNull();
  });

  it("declares the IT support page at the requested route", () => {
    const routeFile = readFileSync(resolve(process.cwd(), "src/routes/services/it-support.tsx"), "utf8");
    expect(routeFile).toContain('createFileRoute("/services/it-support")');
  });
});
