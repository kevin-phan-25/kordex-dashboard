export type DocumentationState = {
  label: string;
  detail: string;
  state: "implemented" | "documented" | "pending" | "site-validation";
};

export const docsReviewedOn = "2026-12-24";

export const documentationState: Record<string, DocumentationState> = {
  "what-is-kordex": {
    label: "Implemented mechanisms · qualification is scoped",
    detail:
      "Core inventory, approval-driven campaigns, and constrained worker maintenance are implemented. Upgrade qualification and public release status are separate questions.",
    state: "implemented",
  },
  architecture: {
    label: "Architecture reference",
    detail:
      "This summary describes implemented boundaries. Provider adapters and release qualification are identified separately where relevant.",
    state: "documented",
  },
  "core-concepts": {
    label: "Implemented concepts",
    detail:
      "Inventory, campaign planning, persisted operations, and freshness context are present in the product. Their use does not qualify every target or operation.",
    state: "implemented",
  },
  "installation-overview": {
    label: "Deployment documentation",
    detail:
      "Packaging paths and offline artifact tooling are documented. Customer network, CNI, and disconnected upgrade behavior still need site validation.",
    state: "site-validation",
  },
  deployment: {
    label: "Deployment documentation",
    detail:
      "This describes self-managed components and operator responsibilities; it is not evidence of a customer production deployment.",
    state: "documented",
  },
  "gated-control-plane-deployment": {
    label: "Documented workflow · customer target unverified",
    detail:
      "The gated workflow has not been run against a customer target. No customer deployment or backup restore is claimed.",
    state: "pending",
  },
  configuration: {
    label: "Configuration reference",
    detail:
      "Use the linked chart and deployment sources for exact values. A documented setting does not imply a verified customer configuration.",
    state: "documented",
  },
  authentication: {
    label: "Implemented contracts · provider qualification pending",
    detail:
      "Token validation and organization authorization are implemented. Provider-backed login and production identity-provider qualification are not claimed.",
    state: "pending",
  },
  organizations: {
    label: "Implemented authorization model",
    detail:
      "The management API enforces organization scope and roles; the dashboard UI is not the authorization boundary.",
    state: "implemented",
  },
  "api-overview": {
    label: "Contract summary",
    detail: "The linked versioned OpenAPI file is authoritative for request and response schemas.",
    state: "documented",
  },
  "agent-install": {
    label: "Deployment documentation",
    detail:
      "Follow the linked source for chart values, enrollment, and secret delivery in a specific environment.",
    state: "documented",
  },
  "agent-enrollment": {
    label: "Implemented identity mechanism · deployment varies",
    detail:
      "Signed agent requests are distinct from browser identity. Optional relay and client-certificate paths have separate requirements.",
    state: "implemented",
  },
  "agent-connectivity": {
    label: "Documented paths · site validation required",
    detail:
      "Network routes, relay configuration, DNS, and enforcement depend on the customer environment.",
    state: "site-validation",
  },
  "operator-install": {
    label: "Deployment documentation",
    detail:
      "The linked operator source is authoritative for manifests, chart values, and permissions.",
    state: "documented",
  },
  "maintenance-workflow": {
    label: "Implemented safeguards · qualification is scoped",
    detail:
      "The local veto and recovery checks apply to the documented maintenance workflow; they do not qualify host package or provider upgrades.",
    state: "implemented",
  },
  "fleet-inventory": {
    label: "Implemented inventory",
    detail: "Reported platform hints are advisory and may remain unknown or mixed.",
    state: "implemented",
  },
  campaigns: {
    label: "Implemented campaign workflow",
    detail:
      "Plans, independent approvals, target limits, and API enforcement are described in the linked campaign reference.",
    state: "implemented",
  },
  execution: {
    label: "Implemented operation records · outcome is not assumed",
    detail:
      "Blocked and recovery-required states preserve uncertainty; they do not mean rollback or successful recovery.",
    state: "implemented",
  },
  audit: {
    label: "Implemented audit views · export limits documented",
    detail:
      "A digest can detect accidental changes but is not a signature or an independent immutable checkpoint.",
    state: "implemented",
  },
  "m3-host-qualification": {
    label: "Qualification pending · M3 not complete",
    detail:
      "The public status record reports 0 of 22 required real-host rows accepted. Simulators and fixtures do not count as real-host evidence.",
    state: "pending",
  },
  "security-overview": {
    label: "Implemented boundaries · deployment assurance varies",
    detail:
      "User and machine identities are separate. Provider review, key rotation, customer PKI, and live network evidence remain distinct work.",
    state: "site-validation",
  },
  "customer-trust-state": {
    label: "Client contract implemented · customer service absent",
    detail: "Synthetic conformance is not evidence of a selected or verified customer backend.",
    state: "pending",
  },
  network: {
    label: "Architecture reference · live routes unverified",
    detail:
      "The linked source separates network paths and lists customer validation still required.",
    state: "site-validation",
  },
  safety: {
    label: "Implemented safeguards · local conditions decide",
    detail: "Management approval cannot override local operator checks or recovery fences.",
    state: "implemented",
  },
};
