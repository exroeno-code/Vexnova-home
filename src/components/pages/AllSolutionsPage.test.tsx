import { fireEvent, render, screen } from "@testing-library/react";
import AllSolutionsPage from "./AllSolutionsPage";

describe("All Solutions page", () => {
  it("renders all five portfolio divisions", () => {
    render(<AllSolutionsPage />);

    expect(screen.getByRole("heading", { level: 1, name: /Solutions for building/i })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Software Engineering & Development" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Intelligent Automation & AI" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Cybersecurity & Digital Protection" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Research & Innovation" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Digital Transformation & Advisory" })).not.toBeNull();
  });

  it("filters divisions and clears the search query", () => {
    render(<AllSolutionsPage />);

    const search = screen.getByRole("searchbox", { name: "Search all solutions and products" });
    fireEvent.change(search, { target: { value: "VXLM" } });

    expect(screen.getByRole("heading", { name: "Research & Innovation" })).not.toBeNull();
    expect(screen.queryByRole("heading", { name: "Software Engineering & Development" })).toBeNull();
    expect(screen.getByText(/1 matching item across 1 division/i)).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Clear solutions search" }));
    expect(screen.getByRole("heading", { name: "Software Engineering & Development" })).not.toBeNull();
  });

  it("matches partial terms across division keywords and solutions", () => {
    render(<AllSolutionsPage />);

    fireEvent.change(screen.getByRole("searchbox", { name: "Search all solutions and products" }), {
      target: { value: "security" },
    });

    expect(screen.getByRole("heading", { name: "Cybersecurity & Digital Protection" })).not.toBeNull();
    expect(screen.getByText("Web application and infrastructure security assessments")).not.toBeNull();
    expect(screen.queryByText("Small language model (SLM) experimentation and quantization")).toBeNull();
    expect(screen.queryByText("VEX Shield — Continuous website and SSL health monitor")).toBeNull();
    expect(screen.queryByRole("heading", { name: "Research & Innovation" })).toBeNull();
  });

  it("filters to the matching product instead of returning the entire division", () => {
    render(<AllSolutionsPage />);

    fireEvent.change(screen.getByRole("searchbox", { name: "Search all solutions and products" }), {
      target: { value: "VEX Studio" },
    });

    expect(screen.getByText("VEX Studio — Modular business site starter kits")).not.toBeNull();
    expect(screen.queryByText("VEX Commerce — E-commerce management platform")).toBeNull();
    expect(screen.queryByText("Custom website design and development")).toBeNull();
    expect(screen.getByText(/1 matching item across 1 division/i)).not.toBeNull();
  });
});
