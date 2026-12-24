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
  audience?: string;
  sections: ContentSection[];
  status?: string;
};

export const platformPages: DetailPage[] = [
  {
    slug: "fleet-management",
    title: "See every cluster, node, and workload in context.",
    eyebrow: "FLEET MANAGEMENT",
    description:
      "Organization, site, fleet, cluster, and node inventory with live heartbeat freshness.",
    summary:
      "Agents report heartbeats, node identity, and workload signals outbound to the hub. Unknown or stale signals stay explicit.",
    sections: [
      {
        title: "Structured fleet inventory",
        body: "Navigate from organization to sites, fleets, clusters, and individual nodes with platform and compatibility hints alongside observed health.",
        points: [
          "Agent-reported node identity and heartbeat freshness",
          "Organization, site, fleet, and cluster grouping",
          "Guided Helm/Kustomize cluster enrollment with single-use tokens",
        ],
      },
      {
        title: "Freshness is first-class",
        body: "Last-seen timestamps separate live state from stale reports. Read-only visibility never grants execution permission.",
        points: [
          "Live connectivity and report age per cluster",
          "Workload pods, Events, metrics, and bounded pod logs",
          "Explicit unknown states instead of silent assumptions",
        ],
      },
      {
        title: "Ready for campaign planning",
        body: "Selections expand into explicit cluster IDs and are re-verified against fresh policy before admission.",
      },
    ],
  },
  {
    slug: "orchestration",
    title: "Coordinate change with an explicit, signed record.",
    eyebrow: "CAMPAIGN ORCHESTRATION",
    description:
      "Bind targets to fresh local policy, require independent approval, and track every phase.",
    summary:
      "The control plane and PostgreSQL manage campaigns, approvals, concurrency ceilings, and audit logs. Local operators keep execution veto authority.",
    sections: [
      {
        title: "Plan before dispatch",
        body: "Expand selected sites or fleets into explicit cluster IDs, bind current local policy generation, and review concurrency limits before creation.",
        points: [
          "Preflight checks and fresh policy binding",
          "Explicit target lists and org/site/zone concurrency caps",
          "Reviewable preview before campaign start",
        ],
      },
      {
        title: "Independent approval",
        body: "The API enforces separation of duties—campaign creators, editors, and starters cannot approve their own campaigns.",
        points: [
          "API-enforced viewer, operator, approver, and admin roles",
          "Approval and start are distinct audited actions",
          "Persisted campaign limits shown at review",
        ],
      },
      {
        title: "Durable operation tracking",
        body: "The scheduler delivers signed work while operation history records phases, checkpoints, receipts, and blockers.",
      },
    ],
    status:
      "Implemented for inventory, signed campaigns, and constrained worker drain/recovery. Upgrade executors are opt-in and not production-qualified.",
  },
  {
    slug: "execution-safety",
    title: "Keep a local safety veto in the execution path.",
    eyebrow: "EXECUTION SAFETY",
    description:
      "Central approval delegates bounded work. The in-cluster operator verifies live conditions and can hold unsafe disruption.",
    summary:
      "The hub coordinates approved plans; the local Kubernetes operator independently enforces disruption budgets and recovery boundaries.",
    sections: [
      {
        title: "Local controls stay local",
        body: "The operator owns the disruption veto at the cluster boundary, checking PDBs, readiness, and Kubernetes API authorization before acting.",
        points: [
          "Ed25519-signed, target-bound operation requests",
          "Live PodDisruptionBudget and readiness checks",
          "No hub override for a local safety denial",
        ],
      },
      {
        title: "Fail closed on missing evidence",
        body: "Stale policy reports, missing capability leases, or unknown OS/distribution signals block admission automatically.",
        points: [
          "Fresh policy and RBAC readiness binding",
          "Fixed operation catalogs and typed contracts",
          "Default-off gates for unqualified upgrade executors",
        ],
      },
    ],
    status:
      "Host and provider upgrade paths are opt-in and not production-qualified. See /roadmap for M3 qualification status.",
  },
  {
    slug: "recovery",
    title: "Keep recovery state visible until verified.",
    eyebrow: "RECOVERY & VERIFICATION",
    description:
      "Inspect checkpoints, node readiness, blockers, and held reservations without hiding uncertainty.",
    summary:
      "Kordex preserves durable operation state and surfaces recovery-required operations as fenced conditions requiring explicit verification.",
    sections: [
      {
        title: "Durable checkpoints",
        body: "Operation history displays latest checkpoints, signed receipts, and phase transitions in real time while active.",
        points: [
          "Current phase, reason, and freshness context",
          "Checkpoint and receipt summaries",
          "Searchable audit records and verifiable signed exports",
        ],
      },
      {
        title: "Explicit recovery boundaries",
        body: "The recovery queue highlights blocked, recovery-required, and failed operations with their held reservations—never silently retrying past a fault.",
        points: [
          "Held reservations stay visible",
          "No silent retry or unproven auto-rollback",
          "Clear operator handoff when recovery needs intervention",
        ],
      },
    ],
    status:
      "Recovery visibility is implemented; host and provider upgrade recovery qualification remains in progress.",
  },
];

export const solutionPages: DetailPage[] = [
  {
    slug: "enterprise",
    title: "One shared operating record across teams and sites.",
    eyebrow: "ENTERPRISE INFRASTRUCTURE",
    description:
      "For platform, SRE, and security leaders coordinating maintenance across distributed estates.",
    summary:
      "Kordex unifies fleet context, campaign intent, independent approval, and audit evidence across organizations and sites.",
    audience: "Infrastructure leadership, platform engineering, SRE, and security teams",
    sections: [
      {
        title: "Clear ownership across teams",
        body: "Scope inventory, concurrency limits, and campaigns by organization, site, and fleet—with API-enforced roles and separate approvers.",
        points: [
          "Organization-scoped inventory and audit trails",
          "Separation of duties between creator and approver",
          "Exportable, verifiable audit bundles",
        ],
      },
      {
        title: "Fits your existing stack",
        body: "Kordex is a coordination layer. Kubernetes, OIDC identity providers, GitOps, and ITSM tools keep their own responsibilities.",
      },
    ],
    status:
      "Implemented for inventory, signed campaigns, and constrained worker drain/recovery. See /roadmap for qualification boundaries.",
  },
  {
    slug: "kubernetes",
    title: "Kubernetes maintenance with local safety in the loop.",
    eyebrow: "KUBERNETES OPERATIONS",
    description:
      "For platform teams managing multi-cluster worker pools, PDBs, and workload constraints.",
    summary:
      "Combine fleet inventory, workload diagnostics, and PDB-aware worker drain/recovery with an in-cluster operator veto.",
    audience: "Kubernetes platform and SRE teams",
    sections: [
      {
        title: "Workload context before eviction",
        body: "Inspect clusters, nodes, pods, Events, metrics, and bounded logs alongside maintenance eligibility.",
      },
      {
        title: "Local drain decisions",
        body: "The in-cluster operator evaluates live disruption budgets, readiness, and storage placement hints before draining a node.",
        points: [
          "Cluster-boundary PDB and readiness checks",
          "Read-only storage safety checks (Longhorn, OpenEBS LocalPV, Rook/Ceph)",
          "Unknown distribution/version signals stay explicit",
        ],
      },
    ],
    status:
      "Constrained stateless-worker drain/recovery is implemented; host and GKE upgrade paths remain opt-in and not production-qualified.",
  },
  {
    slug: "linux",
    title: "Bring Linux hosts into the maintenance plan.",
    eyebrow: "LINUX INFRASTRUCTURE",
    description:
      "For teams coordinating Linux host lifecycle alongside the Kubernetes workloads running on them.",
    summary:
      "Host identity and fixed-catalog Ansible EE paths exist for lab evaluation, but package and reboot execution remains opt-in and disabled by default.",
    audience: "Linux fleet operators and infrastructure engineering teams",
    sections: [
      {
        title: "Explicit host identity",
        body: "Bounded OS and capability evidence ensures unknown or ambiguous host identity never selects a mutating executor.",
      },
      {
        title: "Qualification-gated execution",
        body: "Host package and reboot gates remain off until M3 real-host qualification scenarios are completed and accepted.",
        points: [
          "Host-upgrade gate disabled by default",
          "Requires real-host Debian 13 and genuine RHEL 9.8+ qualification",
          "Coordinate inventory and approvals today while M3 completes",
        ],
      },
    ],
    status: "No host package or reboot executor is production-qualified.",
  },
  {
    slug: "private-infrastructure",
    title: "Coordinate maintenance inside your own network.",
    eyebrow: "PRIVATE INFRASTRUCTURE",
    description: "For private cloud, on-premises, restricted-egress, and air-gapped environments.",
    summary:
      "Self-hosted hub-and-spoke architecture with outbound-only agent connections and signed offline bundle tooling.",
    audience: "Private cloud, hybrid, restricted-egress, and on-premises teams",
    sections: [
      {
        title: "Outbound-only agent model",
        body: "Run the hub inside your environment. Cluster agents connect outbound with Ed25519 signatures—no inbound route into managed clusters.",
      },
      {
        title: "Private and offline packaging",
        body: "Helm, Kustomize, and signed OCI offline bundle workflows are documented. Site PKI, ingress, DNS, and disconnected operations require local validation.",
      },
    ],
    status:
      "Self-managed and offline packaging is documented; site-specific network and disconnected qualification remain open.",
  },
];

export const allDetailPages = [...platformPages, ...solutionPages];

export const capabilityCards = [
  {
    icon: "Network",
    title: "Fleet intelligence",
    text: "Clusters, nodes, pods, Events, and heartbeat freshness in one organization-scoped view.",
    href: "/platform/fleet-management",
  },
  {
    icon: "Workflow",
    title: "Campaign orchestration",
    text: "Explicit targets, fresh policy binding, independent approval, and durable tracking.",
    href: "/platform/orchestration",
  },
  {
    icon: "ShieldCheck",
    title: "Execution safety",
    text: "In-cluster operator checks and PDB vetoes that central approval cannot bypass.",
    href: "/platform/execution-safety",
  },
  {
    icon: "RotateCcw",
    title: "Recovery & verification",
    text: "Durable checkpoints, held reservations, and visible blockers until recovery is verified.",
    href: "/platform/recovery",
  },
  {
    icon: "ScrollText",
    title: "Audit & governance",
    text: "Signed approvals, role-checked APIs, and verifiable tenant audit exports.",
    href: "/security",
  },
  {
    icon: "Server",
    title: "Flexible deployment",
    text: "Self-hosted Helm/Kustomize hub, outbound agents, and offline bundle tooling.",
    href: "/solutions/private-infrastructure",
  },
];

export const maturityItems = [
  {
    status: "IMPLEMENTED",
    title: "Fleet inventory & workload visibility",
    detail:
      "Organization-scoped cluster/node inventory, heartbeats, freshness, workloads, Events, metrics, and bounded pod logs.",
  },
  {
    status: "IMPLEMENTED",
    title: "Campaign planning & independent approvals",
    detail:
      "Explicit target binding, fresh local policy checks, separate approver enforcement, concurrency limits, and verifiable audit exports.",
  },
  {
    status: "IMPLEMENTED",
    title: "Constrained Kubernetes maintenance",
    detail:
      "ValidateOnly and stateless-worker drain/recovery with local operator PDB checks; distribution qualification remains separate.",
  },
  {
    status: "IMPLEMENTED",
    title: "Agent request identity",
    detail: "Single-use 10-minute enrollment tokens and Ed25519-signed agent requests over HTTPS.",
  },
  {
    status: "LAB DEMONSTRATED",
    title: "Linux host package & reboot (M3)",
    detail:
      "One disposable Debian 13 package, reboot, and recovery lab demonstration completed on 2026-12-03. It is not workload-drain or zero-downtime evidence and accepts no M3 rows: M3 is NOT COMPLETE, with 0/22 accepted and all 22 canonical rows NOT RUN. Host execution remains disabled; Ubuntu is supplemental only.",
  },
  {
    status: "QUALIFICATION PENDING",
    title: "GKE node-pool upgrades",
    detail:
      "Implemented behind a disabled-by-default gate, but not production-qualified; provider-upgrade qualification is pending until Debian 13 and genuine RHEL 9.8+ M3 evidence is accepted. GKE ValidateOnly/drain checks do not perform a node-pool version upgrade.",
  },
  {
    status: "IN QUALIFICATION",
    title: "Trust-state & recovery witness integration",
    detail:
      "Standalone trust-state, recovery-signer, recovery-witness, and replay-registry services have local PostgreSQL/mTLS conformance tests; independent customer deployment remains unverified.",
  },
  {
    status: "IN QUALIFICATION",
    title: "Self-managed & offline deployment",
    detail:
      "Helm, Kustomize, and signed offline bundle workflows exist; customer target deployment and disconnected operations require site validation.",
  },
  {
    status: "PLANNED",
    title: "Broader lifecycle adapters",
    detail:
      "Additional cloud providers (EKS, AKS) and operating systems require typed adapters and qualification evidence.",
  },
];
