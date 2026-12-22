import { render, screen } from "@testing-library/react";
import { Services } from "./Services";

describe("Homepage solutions portfolio", () => {
  it("renders all five current divisions from the shared portfolio", () => {
    render(<Services />);

    expect(screen.getByRole("heading", { name: "Five disciplines. One engineering mindset." })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Software Engineering & Development" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Intelligent Automation & AI" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Cybersecurity & Digital Protection" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Research & Innovation" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Digital Transformation & Advisory" })).not.toBeNull();
  });

  it("does not surface retired offers on the homepage", () => {
    render(<Services />);

    expect(screen.queryByText(/school management systems/i)).toBeNull();
    expect(screen.queryByText(/hotel management systems/i)).toBeNull();
    expect(screen.queryByText(/computer setup.*repairs/i)).toBeNull();
    expect(screen.queryByText(/online computer classes/i)).toBeNull();
  });

  it("links each division to the complete solutions portfolio", () => {
    render(<Services />);
    const links = screen.getAllByRole("link", { name: /explore .* solutions/i });
    expect(links).toHaveLength(5);
    for (const link of links) expect(link.getAttribute("href")).toBe("/solutions");
  });
});
