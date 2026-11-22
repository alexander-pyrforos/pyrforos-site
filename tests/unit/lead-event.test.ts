import { describe, expect, it } from "vitest";
import { buildLeadEvent } from "../../public/js/lead-event.js";

describe("buildLeadEvent", () => {
  it("carry the GA4 event name and params (lead-feed)", () => {
    expect(buildLeadEvent("lead-feed", "professional")).toEqual({
      event: "generate_lead",
      service: "lead-feed",
      lead_package: "professional",
    });
  });

  it("leaves lead_package null for non-lead-feed services", () => {
    expect(buildLeadEvent("ai-structuring", null)).toEqual({
      event: "generate_lead",
      service: "ai-structuring",
      lead_package: null,
    });
  });
});
