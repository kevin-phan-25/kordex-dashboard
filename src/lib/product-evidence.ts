export const reviewedCoreSource = {
  revision: "0e2ec1c56ac74cfb045a0c33ab288835fb61ee6f",
  checkedOn: "2026-12-24",
  statusRecordUpdatedOn: "2026-12-02",
} as const;

// Paths verified in the core tree at reviewedCoreSource.revision. Core doc links
// intentionally use main so readers can reach current engineering guidance.
export const reviewedCoreDocumentationSources = [
  "api/openapi/v1.json",
  "dashboard/README.md",
  "deployments/helm/README.md",
  "docs/KORDEX-ENTERPRISE-ARCHITECTURE.md",
  "docs/KORDEX-SECURITY-MODEL.md",
  "docs/agent-protocol.md",
  "docs/air-gapped-deployment.md",
  "docs/campaign-verification.md",
  "docs/campaigns.md",
  "docs/failure-recovery.md",
  "docs/gke-live-inventory.md",
  "docs/kustomize-hub.md",
  "docs/m3-control-plane-deployment.md",
  "docs/m3-trust-state-adapter.md",
  "docs/maintenance-operator.md",
  "docs/phase6-hardening.md",
  "docs/private-agent-relay-operations.md",
  "docs/private-management-connectivity-architecture.md",
  "docs/product-vision.md",
  "docs/production-upgrade-requirements.md",
  "docs/public/product-status.json",
  "operator/README.md",
] as const;

export function currentCoreDocumentationUrl(source: string): string {
  if (!reviewedCoreDocumentationSources.some((knownSource) => knownSource === source)) {
    throw new Error(`Unreviewed core documentation source: ${source}`);
  }
  return `https://github.com/kevin-phan-25/kordex/blob/main/${source
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}
