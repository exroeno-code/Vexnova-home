import { fireEvent, render, screen, within } from "@testing-library/react";
import { LegalDocumentsPage } from "./LegalDocumentsPage";

describe("Combined legal documents page", () => {
  it("shows the supplied privacy copy and switches to the supplied terms copy", () => {
    render(<LegalDocumentsPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Privacy Policy" })).not.toBeNull();
    expect(screen.getByText("Last updated:").parentElement?.textContent).toContain("21 December 2026");
    expect(screen.getByRole("heading", { name: "1. Who is responsible for your information?" })).not.toBeNull();
    expect(screen.getByText(/not a legal opinion or a certification of compliance/i)).not.toBeNull();
    expect(screen.queryByRole("heading", { name: "1. Acceptance and permitted use" })).toBeNull();

    fireEvent.click(screen.getByRole("tab", { name: "Terms of Service" }));

    expect(screen.getByRole("heading", { level: 1, name: "Terms of Service" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "1. Acceptance and permitted use" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "11. Contact" })).not.toBeNull();
    expect(screen.queryByRole("heading", { name: "1. Who is responsible for your information?" })).toBeNull();
  });

  it("supports arrow-key tab navigation and keeps the matching table of contents in sync", () => {
    render(<LegalDocumentsPage />);
    const privacyTab = screen.getByRole("tab", { name: "Privacy Policy" });
    const termsTab = screen.getByRole("tab", { name: "Terms of Service" });

    fireEvent.keyDown(privacyTab, { key: "ArrowRight" });

    expect(termsTab.getAttribute("aria-selected")).toBe("true");
    expect(termsTab).toHaveFocus();
    expect(screen.getByRole("navigation", { name: "On this page" }).textContent).toContain(
      "Governing law",
    );
    expect(within(screen.getByRole("tablist", { name: "Legal documents" })).getAllByRole("tab")).toHaveLength(2);
  });

  it("retains contact links and the legal-draft notice", () => {
    render(<LegalDocumentsPage />);

    expect(screen.getByRole("link", { name: "vexnovaservice@gmail.com" }).getAttribute("href")).toBe(
      "mailto:vexnovaservice@gmail.com",
    );
    expect(screen.getByText(/Obtain qualified Kenyan legal review before treating it as final/i)).not.toBeNull();
    expect(screen.getByRole("link", { name: "Privacy Policy" }).getAttribute("href")).toBe("/privacy");
    expect(screen.getByRole("link", { name: "Terms of Use" }).getAttribute("href")).toBe("/terms");
    expect(screen.getByRole("link", { name: "Account" }).getAttribute("href")).toBe("/account");
  });

  it("reveals both documents for printing and restores the selected tab afterward", () => {
    render(<LegalDocumentsPage />);

    fireEvent(window, new Event("beforeprint"));
    expect(document.querySelector("#panelTerms")?.hasAttribute("hidden")).toBe(false);
    expect(screen.getByRole("heading", { name: "1. Acceptance and permitted use" })).not.toBeNull();

    fireEvent(window, new Event("afterprint"));
    expect(screen.queryByRole("heading", { name: "1. Acceptance and permitted use" })).toBeNull();
  });

});
