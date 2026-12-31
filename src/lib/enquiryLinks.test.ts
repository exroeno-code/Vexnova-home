import { describe, expect, it } from "vitest";

import { buildProjectEnquiryHref } from "./enquiryLinks";

describe("buildProjectEnquiryHref", () => {
  it("creates an editable draft addressed to VEXNOVA with the submitted details", () => {
    const href = buildProjectEnquiryHref({
      name: "Ari & Co.",
      email: "ari@example.com",
      message: "We need help with a booking workflow.\nCould we discuss it?",
      topics: ["AI Workflow Audit", "Network installation"],
    });
    const parsed = new URL(href);

    expect(parsed.protocol).toBe("mailto:");
    expect(parsed.pathname).toBe("vexnovaservice@gmail.com");
    expect(parsed.searchParams.get("subject")).toBe("VEXNOVA LABS project enquiry");
    expect(parsed.searchParams.get("body")).toContain("Name: Ari & Co.");
    expect(parsed.searchParams.get("body")).toContain("Email: ari@example.com");
    expect(parsed.searchParams.get("body")).toContain(
      "Topic(s): AI Workflow Audit, Network installation",
    );
    expect(parsed.searchParams.get("body")).toContain(
      "We need help with a booking workflow.\nCould we discuss it?",
    );
    expect(href).toContain("%0A");
  });

  it("handles empty topics and whitespace without inventing a submission state", () => {
    const parsed = new URL(
      buildProjectEnquiryHref({ name: "  ", email: "  ", message: "  ", topics: [] }),
    );
    const body = parsed.searchParams.get("body");

    expect(body).toContain("Name: Not provided");
    expect(body).toContain("Email: Not provided");
    expect(body).toContain("Topic(s): Not selected");
    expect(body).toContain("Project details:\nNot provided");
  });
});
