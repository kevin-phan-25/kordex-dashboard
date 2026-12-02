# Frontend API follow-up requests for Codex

## Scope

This is a bounded handoff for WEB-003, the future authenticated Operations Console. WEB-001 remains a static public website and synthetic product tour. It does not call the Kordex API, add Next.js proxy routes, or implement infrastructure behavior.

The current contract was read from `api/openapi/v1.json` in the core repository (OpenAPI 0.7.0). Existing APIs already cover organization summary, fleet/site/cluster lists, node inventory, cluster nodes and policies, campaigns, campaign previews, approvals, campaign events, operations, audit, and the Kubernetes compatibility catalog. Do not duplicate those APIs for the Operations Console.

## API-1: Read-only workload and storage observations

**User workflow:** Inspect which workloads, disruption budgets, and storage observations are associated with a cluster or target node before reviewing an operation.

**Suggested endpoint:**

`GET /v1/organizations/{organizationID}/clusters/{clusterID}/safety-observations`

**Suggested query:** cursor or bounded `limit`/`offset`; optional node UID filter. Avoid an unbounded full-cluster response.

**Response contract:**

- `observedAt`, `freshUntil` or equivalent freshness data, and an explicit aggregate observation state.
- Workload kind, namespace, name, stable UID, owner reference, target node UID/name, desired/ready counts, and scheduling-relevant state where collected.
- PDB identity and observed generation, `disruptionsAllowed`, and selected workload association.
- PVC/PV identity, storage class, topology/locality and attachment relationship, and relevant read-only storage observations.
- Per-section states that distinguish `Known`, `NotInstalled`, `Unknown`, `Unauthorized`, `Unreachable`, `Unhealthy`, and `Stale`.
- Stable reason codes and observation timestamps. An absent CRD must not be represented as unhealthy storage.

**Authorization:** Require the same authenticated organization membership as other organization reads. Respect existing RBAC; do not expose credentials, pod environment, secret values, or unrestricted execution output.

**Failure behavior:** Return an explicit typed unavailable/unknown observation for denied or failed reads. Missing evidence must not imply health or grant operation eligibility.

**Acceptance:** Contract tests cover RBAC, pagination, stale and partial observations, missing CRDs, unknown states, and secret-field exclusion. The endpoint is read-only and cannot create, mutate, or authorize operations.

## API-2: Structured campaign-preview blocker attribution

**Current contract:** `POST /v1/organizations/{organizationID}/campaigns/preview` returns per-node selection, `blocking`, a string `reason`, action, and stage. The response has no stable blocker code or structured workload/storage reference for an actionable safety-blocker view.

**Requested change:** Add an optional structured `blockers[]` to each preview node while preserving existing `reason` for compatibility. Each blocker should contain:

- Stable `reasonCode` from a documented, versioned enum.
- Human-readable summary that contains no sensitive execution output.
- `observedAt` and freshness/state.
- Optional affected object kind, namespace, name, and UID.
- Optional policy name and generation when the authoritative evaluator provides them.
- A supported operator action hint, if one exists; hints must not include a force-continue or safety bypass.

**Authorization:** Use the existing organization membership and campaign operation permissions. The preview remains non-persisting and non-mutating. Frontend visibility never authorizes start or approval.

**Acceptance:** Preserve the current preview's fail-closed behavior and snapshot binding. Add tests for PDB, local PV, missing/unknown observations, policy rejection, stale inventory, and authorization failure. A frontend must never be able to convert a blocker to an allow result.

## Explicit non-request

The core contract already exposes node capacity, allocatable resources, labels, taints, conditions, OS/kernel/Kubernetes version, inventory freshness, campaign events, operation phases, audit pages, and compatibility status. WEB-003 should consume those existing schemas through the supported authenticated Operations Console architecture; this document does not request a second endpoint for them.
