import { fireEvent, render, screen, within } from "@testing-library/react";
import CommunityPage from "./CommunityPage";

describe("Community page", () => {
  it("renders the community, social, strategy and guidelines sections", () => {
    render(<CommunityPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Community" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Connect with VEXNOVA LABS" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Official social profiles" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Five main content pillars" })).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Shared standards" })).not.toBeNull();
    expect(screen.getAllByText("To be confirmed", { exact: true }).length).toBeGreaterThan(0);
  });

  it("opens profile details and closes them with Escape", () => {
    render(<CommunityPage />);

    fireEvent.click(screen.getByRole("button", { name: /join our community/i }));
    expect(screen.getByRole("dialog")).not.toBeNull();
    expect(
      within(screen.getByRole("dialog")).getByRole("heading", {
        name: "VEXNOVA LABS Community",
      }),
    ).not.toBeNull();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
