import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";
import { Services } from "./Services";

describe("Services search", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("matches partial multi-term queries across the homepage catalogue", () => {
    render(<Services />);

    fireEvent.change(screen.getByRole("searchbox", { name: "Search Vexnova offerings" }), {
      target: { value: "cyber sec" },
    });

    expect(screen.getByRole("heading", { name: "Search results" })).not.toBeNull();
    expect(
      screen.getByRole("heading", { name: "IT, cloud, and basic cybersecurity support" }),
    ).not.toBeNull();
  });
});
