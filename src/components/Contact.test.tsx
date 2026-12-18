import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Contact } from "./Contact";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Contact", () => {
  it("prepares a service-specific WhatsApp message without submitting it to the website", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<Contact />);

    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ada" } });
    fireEvent.change(screen.getByLabelText("Service"), { target: { value: "Computer and network support" } });
    fireEvent.change(screen.getByLabelText("What would you like help with?"), { target: { value: "I need help installing a small office network." } });
    fireEvent.click(screen.getByRole("button", { name: /continue in whatsapp/i }));

    expect(open).toHaveBeenCalledTimes(1);
    const call = open.mock.calls[0];
    if (!call) throw new Error("window.open was not called");
    const [url, target, features] = call;
    expect(url).toContain("wa.me/254798303978?text=");
    expect(decodeURIComponent(String(url))).toContain("Service: Computer and network support");
    expect(decodeURIComponent(String(url))).toContain("I need help installing a small office network.");
    expect(target).toBe("_blank");
    expect(features).toContain("noopener");
  });
});
