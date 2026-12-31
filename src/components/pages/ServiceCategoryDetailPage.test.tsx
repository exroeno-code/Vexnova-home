import { render, screen } from "@testing-library/react";
import { ServiceCategoryDetailPage } from "./ServiceCategoryDetailPage";

describe("Portfolio division detail pages", () => {
  it("shows the current Software Engineering & Development division", () => {
    render(<ServiceCategoryDetailPage category="websites-business-systems" />);

    expect(screen.getByRole("heading", { level: 1, name: "Software Engineering & Development" })).not.toBeNull();
    expect(screen.getByText("Custom website design and development")).not.toBeNull();
    expect(screen.getByText("REST & GraphQL API architecture and integrations")).not.toBeNull();
  });

  it("shows the current Intelligent Automation & AI division", () => {
    render(<ServiceCategoryDetailPage category="ai-automation-training" />);

    expect(screen.getByRole("heading", { level: 1, name: "Intelligent Automation & AI" })).not.toBeNull();
    expect(screen.getByText("Private RAG knowledge bases and internal copilots")).not.toBeNull();
    expect(screen.getByText("WhatsApp, email, and support desk automation")).not.toBeNull();
    expect(screen.queryByText(/digital-skills coaching/i)).toBeNull();
  });
});
