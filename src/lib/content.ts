export type ContentSection = {
  title: string;
  body: string;
  points?: string[];
};

export type DetailPage = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  summary: string;
  sections: ContentSection[];
  status?: string;
};

export const platformPages: DetailPage[] = [
  {
    slug: "fleet-management",
    title: "Know what is connected to your fleet.",
    eyebrow: "FLEET MANAGEMENT",
    description:
      "Bring organization, site, fleet, cluster, and node inventory into one operational view, with freshness and source context alongside each record.",
    summary:
      "The agent reports heartbeats and node inventory to the management API. Kubernetes distribution and role hints are advisory; unknown evidence remains unknown.",
    sections: [
      {
        title: "Inventory with context",
        body: "Follow infrastructure from an organization to sites, fleets, clusters, and individual nodes. Review identity, platform hints, and observed status together.",
        points: [
          "Agent-reported node identity and heartbeat freshness",
          "Cluster, site, and fleet organization",
          "Platform and compatibility hints with their known limitations",
        ],
      },
      {
        title: "Freshness is part of the record",
        body: "A last-seen time helps operators distinguish current reports from stale information. Inventory pages are bounded, and page counts should not be mistaken for fleet totals.",
        points: [
          "Connectivity and last report time",
          "Unknown and mixed signals remain explicit",
          "Read-only visibility does not grant execution permission",
        ],
      },
      {
        title: "Build an operational picture",
        body: "Use inventory to understand where infrastructure belongs before planning a campaign. A selection expands to explicit cluster targets and is checked again during preview and admission.",
      },
    ],
  },
  {
    slug: "orchestration",
    title: "Coordinate change with an explicit record.",
    eyebrow: "CAMPAIGN ORCHESTRATION",
    description:
      "Plan infrastructure operations against known targets, bind the plan to reported policy, collect independent approval, and track the resulting operations.",
    summary:
      "Campaign state, approvals, reservations, and audit records are managed by the control plane and PostgreSQL. Local safety checks remain authoritative during execution.",
    sections: [
      {
        title: "Plan before dispatch",
        body: "Campaign planning expands selected sites or fleets into explicit cluster IDs, discovers current local policy, and binds selected policy identity and generation into the plan.",
        points: [
          "Preflight and fresh policy discovery",
          "Explicit target lists and concurrency limits",
          "A reviewable preview before campaign creation",
        ],
      },
      {
        title: "Approval has a separate actor",
        body: "Approval is an independent step. The API rejects approval by the campaign creator, editor, or starter, including users who also have an administrator or approver role.",
        points: [
          "Role-checked organization access",
          "Approval and start are distinct actions",
          "Persisted campaign limits shown at review",
        ],
      },
      {
        title: "Track operations through outcomes",
        body: "The scheduler delivers durable work while operation history records phases, checkpoints, receipts, and blockers. A blocked or recovery-required state is visible; it is not silently retried into success.",
      },
    ],
    status:
      "Inventory, signed approval-driven campaigns, and constrained stateless-worker drain/recovery are implemented. Upgrade executors are not production-qualified.",
  },
  {
    slug: "execution-safety",
    title: "Keep a local veto in the execution path.",
    eyebrow: "EXECUTION SAFETY",
    description:
      "Central coordination does not remove the local operator's authority to check disruption conditions, enforce a signed permit, and stop when safe execution cannot be established.",
    summary:
      "The management plane coordinates approved work. The Kubernetes operator independently enforces local safety and recovery boundaries.",
    sections: [
      {
        title: "Local controls stay local",
        body: "The operator owns the disruption veto at the cluster boundary. Workload availability checks and Kubernetes API authorization remain relevant when work reaches a node.",
        points: [
          "Signed, bounded operation requests",
          "Local policy and workload-disruption checks",
          "No hub override for a local safety denial",
        ],
      },
      {
        title: "Fail closed on missing evidence",
        body: "Stale or missing policy and capability reports block admission. Unknown compatibility signals do not select a mutating driver or imply that a target is safe.",
        points: [
          "Fresh policy binding",
          "Explicit gates for maintenance executors",
          "Admission and reservation checks remain server-side",
        ],
      },
      {
        title: "Bounded operations",
        body: "Supported operation choices come from fixed catalogs and typed contracts. New lifecycle driver interfaces are not new executors; they remain blocked until qualification-backed activation exists.",
      },
    ],
    status:
      "M3 is NOT COMPLETE: all 22 required real-host rows remain NOT RUN and 0/22 are accepted. M3 requires Debian 13 Trixie at an explicitly approved exact point release (the current handoff specifies 13.8) and genuine RHEL 9.8+ at an approved exact image/minor; those exact guest/image identities are not recorded in the current matrix. Host/provider upgrade gates remain off.",
  },
  {
    slug: "recovery",
    title: "Make uncertainty visible until recovery is verified.",
    eyebrow: "RECOVERY & VERIFICATION",
    description:
      "Follow operation checkpoints, node readiness, reported phase, and recovery blockers so operators can decide what needs attention.",
    summary:
      "Kordex preserves durable operation state and exposes recovery context. A recovery-required state is a fenced intervention condition, not proof of automatic rollback.",
    sections: [
      {
        title: "Follow durable checkpoints",
        body: "Operation history exposes the latest checkpoint and receipt summaries along with recent phase transitions. Active work refreshes while the page is visible.",
        points: [
          "Current operation phase and reported reason",
          "Checkpoint and receipt summaries",
          "Freshness context for reported state",
        ],
      },
      {
        title: "Keep recovery boundaries clear",
        body: "The read-only recovery queue displays blocked, recovery-required, and failed operations. It does not authorize retry, uncordon, or reservation release.",
        points: [
          "A held reservation remains visible",
          "No automatic retry or rollback promise",
          "Human intervention is explicit when safe recovery cannot be verified",
        ],
      },
      {
        title: "Audit the operational outcome",
        body: "Persisted operation transitions and audit records help teams inspect what was authorized and observed. External retention and independent review still require deployment controls.",
      },
    ],
    status:
      "Recovery visibility is implemented; production recovery qualification for host and provider upgrades remains incomplete.",
  },
];

export const solutionPages: DetailPage[] = [
  {
    slug: "enterprise",
    title: "Operational coordination for complex estates.",
    eyebrow: "ENTERPRISE INFRASTRUCTURE",
    description:
      "Give infrastructure teams a shared view of inventory, campaign intent, approval, execution state, and audit evidence across organization-scoped environments.",
    summary:
      "Kordex is designed for enterprise workflows; production scale, availability targets, and customer value measurements are not claimed without deployment evidence.",
    sections: [
      {
        title: "A clear operating model",
        body: "Organization, fleet, site, and cluster boundaries structure inventory and API authorization. Membership roles are checked on API requests.",
        points: [
          "Viewer, operator, approver, and administrator roles",
          "Tenant-scoped inventory and audit requests",
          "Revision-checked organization concurrency settings",
        ],
      },
      {
        title: "Coordinate change across teams",
        body: "Use explicit campaigns to surface target selection, policy, approval, concurrency, and outcome. Separate actors can review and approve work.",
      },
      {
        title: "Evaluate with evidence",
        body: "Start with an isolated technical evaluation. Review the deployment model and current qualification matrix before selecting an operation for a real environment.",
      },
    ],
  },
  {
    slug: "kubernetes",
    title: "Kubernetes operations with a local safety boundary.",
    eyebrow: "KUBERNETES OPERATIONS",
    description:
      "Coordinate inventory and supported maintenance workflows while the in-cluster operator retains local policy enforcement, reconciliation, and recovery responsibility.",
    summary:
      "Kubernetes inventory and constrained stateless-worker drain/recovery have implementation evidence. Distribution support does not imply upgrade qualification.",
    sections: [
      {
        title: "Agent and operator roles",
        body: "The agent reports identity, heartbeat, inventory, and capability hints. The operator watches maintenance resources and uses Kubernetes APIs for local safety checks and reconciliation.",
      },
      {
        title: "Start with a bounded workflow",
        body: "Existing maintenance supports validation and constrained worker drain/recovery. Host upgrades and GKE node-pool upgrades remain separately gated and unqualified.",
        points: [
          "Disruption budgets and readiness are local inputs",
          "Kubernetes compatibility entries are not qualification",
          "Unknown distribution hints remain unknown",
        ],
      },
      {
        title: "Know the deployment boundary",
        body: "Kordex does not require the web dashboard to hold Kubernetes credentials. The management UI calls the organization-scoped API; execution happens through deployed agents and operators.",
      },
    ],
    status:
      "Each Kubernetes distribution and version still needs specific compatibility and qualification evidence.",
  },
  {
    slug: "linux",
    title: "A governed path for Linux fleet operations.",
    eyebrow: "LINUX INFRASTRUCTURE",
    description:
      "Understand node identity and policy readiness, then evaluate gated Linux maintenance workflows with explicit safety and qualification boundaries.",
    summary:
      "Host package and reboot execution is opt-in and not production-qualified. M3 requires all 11 scenarios on Debian 13 Trixie at an explicitly approved exact point release (the current handoff specifies 13.8) and genuine RHEL 9.8+ at an approved exact image/minor. All 22 host rows remain NOT RUN, 0/22 are accepted, and M3 is NOT COMPLETE.",
    sections: [
      {
        title: "Discover before mutation",
        body: "Linux discovery uses bounded filesystem evidence and explicit OS release identity. Unknown or ambiguous identity must not select a mutating driver.",
      },
      {
        title: "Treat qualification as a release gate",
        body: "Fixtures, simulators, contract tests, and Kubernetes envtest results do not count as real-host qualification. They do not substitute for real package transactions, reboot, interruption, and verified recovery on disposable systems.",
        points: [
          "Debian 13 Trixie at an approved exact point release (current handoff: 13.8) and genuine RHEL 9.8+ at an approved exact image/minor are required",
          "All 22 required OS/scenario rows remain NOT RUN; 0/22 are accepted and M3 is NOT COMPLETE",
          "Ubuntu 24.04 is supplemental only; GKE node-pool upgrade qualification is deferred until M3 evidence is accepted",
          "Offline artifacts and transfer workflows remain under qualification",
        ],
      },
      {
        title: "Make the safety state visible",
        body: "Gated operations remain disabled by default. A failed or uncertain operation should remain blocked for review rather than be presented as a successful upgrade.",
      },
    ],
    status: "No host upgrade executor is production-qualified.",
  },
  {
    slug: "private-infrastructure",
    title: "Keep infrastructure under your operational control.",
    eyebrow: "PRIVATE INFRASTRUCTURE",
    description:
      "Explore self-managed and private-network deployment paths with clear boundaries around what has been tested and what still needs site qualification.",
    summary:
      "A gated control-plane deployment workflow and private/offline packaging paths are documented. The deployment workflow has not run against a customer target; customer network enforcement and disconnected upgrade workflows are not qualified.",
    sections: [
      {
        title: "Self-managed control plane",
        body: "Kordex includes Kubernetes-based self-managed hub packaging through Helm and Kustomize, plus a gated target-bound deployment controller. It requires customer inputs and an immutable signed release; no customer deployment has been run. The dashboard receives no Kubernetes credentials.",
      },
      {
        title: "Private and restricted connectivity",
        body: "Private agent relay and restricted-egress manifests are available. Endpoint addresses, DNS selectors, customer PKI, and CNI policy enforcement require deployment-specific validation.",
      },
      {
        title: "Offline workflows need evidence",
        body: "Signed image bundle and offline artifact tooling exist, but disconnected customer installation, package dependency closure, network enforcement, and host-upgrade qualification remain unverified.",
      },
    ],
    status:
      "Documented deployment paths are not equivalent to a qualified production configuration.",
  },
];

export const allDetailPages = [...platformPages, ...solutionPages];

export const capabilityCards = [
  {
    icon: "Network",
    title: "Fleet intelligence",
    text: "Inventory, node identity, platform hints, and freshness in one organization-scoped view.",
    href: "/platform/fleet-management",
  },
  {
    icon: "Workflow",
    title: "Campaign orchestration",
    text: "Plan explicit targets, bind fresh local policy, collect independent approval, and track operations.",
    href: "/platform/orchestration",
  },
  {
    icon: "ShieldCheck",
    title: "Execution safety",
    text: "Keep local disruption checks and bounded execution controls in the operational path.",
    href: "/platform/execution-safety",
  },
  {
    icon: "RotateCcw",
    title: "Recovery & verification",
    text: "Inspect checkpoints, readiness, reported blockers, and recovery state without hiding uncertainty.",
    href: "/platform/recovery",
  },
  {
    icon: "ScrollText",
    title: "Audit & governance",
    text: "Trace organization-scoped actions, approvals, operation phases, and evidence records.",
    href: "/security",
  },
  {
    icon: "Server",
    title: "Flexible deployment",
    text: "Review self-managed, private-network, restricted-egress, and offline deployment paths with their limits.",
    href: "/solutions/private-infrastructure",
  },
];

export const maturityItems = [
  {
    status: "IMPLEMENTED",
    title: "Fleet inventory",
    detail:
      "Organization-scoped inventory, agent heartbeats, node reports, cluster hints, and freshness context.",
  },
  {
    status: "IMPLEMENTED",
    title: "Campaign planning and approvals",
    detail:
      "Explicit target planning, fresh local policy binding, independent approvals, scheduling, and audit state.",
  },
  {
    status: "IMPLEMENTED",
    title: "Constrained Kubernetes maintenance",
    detail:
      "Validation and stateless-worker drain/recovery with local operator checks; distribution qualification remains separate.",
  },
  {
    status: "IMPLEMENTED",
    title: "Agent request identity",
    detail:
      "Enrolled Ed25519 agent signatures over HTTPS; optional client-certificate transport modes have scoped limitations.",
  },
  {
    status: "IN QUALIFICATION",
    title: "Linux host package and reboot",
    detail:
      "Opt-in and disabled by default. M3 requires 11 scenarios each on Debian 13 Trixie at an approved exact point release (current handoff: 13.8) and genuine RHEL 9.8+ at an approved exact image/minor; all 22 rows are NOT RUN, 0/22 are accepted, and M3 is NOT COMPLETE. Ubuntu 24.04 is supplemental only.",
  },
  {
    status: "IN QUALIFICATION",
    title: "GKE node-pool upgrades",
    detail:
      "Separately gated and not production-qualified. Core qualification requirements defer expansion until Debian 13 and genuine RHEL 9.8+ M3 evidence is accepted.",
  },
  {
    status: "IN QUALIFICATION",
    title: "M3 host evidence and qualification controller",
    detail:
      "The controller validates evidence dependencies and emits the canonical 22-row matrix as NOT RUN. 0/22 required real-host scenarios are accepted; M3 is NOT COMPLETE. Controller and test implementation is not real-host qualification.",
  },
  {
    status: "IN QUALIFICATION",
    title: "Self-managed control-plane deployment workflow",
    detail:
      "A strict preflight and target-bound deployment workflow exists for customer-operated Kubernetes, but it requires a signed release and customer inputs and has not been run against a customer target.",
  },
  {
    status: "IN QUALIFICATION",
    title: "Customer trust-state integration",
    detail:
      "Kordex-side signed-receipt verification and CAS client tooling have synthetic conformance coverage. No customer backend or durable replay-registry service has been selected or independently verified.",
  },
  {
    status: "IN QUALIFICATION",
    title: "Private and offline deployment",
    detail:
      "Packaging, offline tooling, and a gated deployment controller exist; customer connectivity, enforcement, disconnected operation, and target deployment remain unverified.",
  },
  {
    status: "PLANNED",
    title: "Broader lifecycle adapters",
    detail:
      "Additional operating systems, infrastructure types, and providers need typed implementations and qualification evidence.",
  },
  {
    status: "IN QUALIFICATION",
    title: "Production upgrade qualification",
    detail:
      "M3 requires 11 real-host scenarios on Debian 13 Trixie at the explicitly approved exact point release (current handoff: 13.8) and 11 on genuine RHEL 9.8+ at its approved exact image/minor. All 22 rows remain NOT RUN, 0/22 are accepted, and execution gates remain off. Tooling implementation is not real-host qualification; no delivery date is published.",
  },
];
