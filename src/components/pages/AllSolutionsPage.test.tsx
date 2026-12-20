import { fireEvent, render, screen } from "@testing-library/react";
import AllSolutionsPage from "./AllSolutionsPage";

describe("All Solutions page", () => {
  it("renders all five portfolio divisions", () => {
    render(<AllSolutionsPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Solutions for building/i }),
    ).not.toBeNull();
    expect(
      screen.getByRole("heading", { name: "Software Engineering & Development" }),
    ).not.toBeNull();
    expect(screen.getByRole("heading", { name: "AI, Agentic Automation & ASaaS" })).not.toBeNull();
    expect(
      screen.getByRole("heading", { name: "Cybersecurity & Digital Infrastructure" }),
    ).not.toBeNull();
    expect(
      screen.getByRole("heading", { name: "Research & Emerging Technologies" }),
    ).not.toBeNull();
    expect(
      screen.getByRole("heading", { name: "Technology Consulting & Digital Transformation" }),
    ).not.toBeNull();
  });

  it("filters divisions and clears the search query", () => {
    render(<AllSolutionsPage />);

    const search = screen.getByRole("searchbox", { name: "Search all solutions and products" });
    fireEvent.change(search, { target: { value: "robot" } });

    expect(
      screen.getByRole("heading", { name: "Research & Emerging Technologies" }),
    ).not.toBeNull();
    expect(
      screen.queryByRole("heading", { name: "Software Engineering & Development" }),
    ).toBeNull();
    expect(screen.getByText(/matching items across 1 division/i)).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Clear solutions search" }));
    expect(
      screen.getByRole("heading", { name: "Software Engineering & Development" }),
    ).not.toBeNull();
  });

  it("matches partial terms in any order across descriptions and solutions", () => {
    render(<AllSolutionsPage />);

    fireEvent.change(screen.getByRole("searchbox", { name: "Search all solutions and products" }), {
      target: { value: "vuln" },
    });

    expect(
      screen.getByRole("heading", { name: "Cybersecurity & Digital Infrastructure" }),
    ).not.toBeNull();
    expect(screen.queryByRole("heading", { name: "Research & Emerging Technologies" })).toBeNull();
  });

  it("filters to the matching product instead of returning the entire division", () => {
    render(<AllSolutionsPage />);

    fireEvent.change(screen.getByRole("searchbox", { name: "Search all solutions and products" }), {
      target: { value: "VEX Director" },
    });

    expect(
      screen.getByText("VEX Director — AI-agent workforce orchestration and management"),
    ).not.toBeNull();
    expect(screen.queryByText("VEX Assistant — Intelligent business assistant")).toBeNull();
    expect(screen.queryByText("AI agent development and deployment")).toBeNull();
    expect(screen.getByText(/1 matching item across 1 division/i)).not.toBeNull();
  });
});
