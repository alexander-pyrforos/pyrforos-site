// GA4 event payload for a submitted lead. Pure module: unit-tested under
// tests/unit/lead-event.test.ts; contact.js pushes it to window.dataLayer
// after a successful POST /api/lead. The GTM-side GA4 Event tag named
// "generate_lead" picks it up from there.
export function buildLeadEvent(service, leadPackage) {
  return {
    event: "generate_lead",
    service,
    lead_package: leadPackage ?? null,
  };
}
