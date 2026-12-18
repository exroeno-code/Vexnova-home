import { describe, expect, it } from "vitest";
import {
  initialsFor,
  isValidEmail,
  normalizeDisplayName,
  normalizeEmail,
  suggestDisplayName,
} from "@/lib/profile";

describe("profile helpers", () => {
  it("normalizes email addresses", () =>
    expect(normalizeEmail(" USER@Example.com ")).toBe("user@example.com"));
  it("validates email addresses", () => {
    expect(isValidEmail("a@example.com")).toBe(true);
    expect(isValidEmail("not-an-email")).toBe(false);
  });
  it("normalizes display names", () =>
    expect(normalizeDisplayName(" Ada\n  Lovelace ")).toBe("Ada Lovelace"));
  it("limits display names", () =>
    expect(normalizeDisplayName("x".repeat(100))).toHaveLength(80));
  it("does not split an emoji at the display-name limit", () => {
    const normalized = normalizeDisplayName("x".repeat(79) + "😀" + "z");

    expect(normalized).toBe("x".repeat(79) + "😀");
    expect(Array.from(normalized)).toHaveLength(80);
  });
  it("uses provider metadata", () =>
    expect(suggestDisplayName({ full_name: "Ada Lovelace" })).toBe("Ada Lovelace"));
  it("creates initials", () => expect(initialsFor("Ada Lovelace", "ada@example.com")).toBe("AL"));
});
