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
      "Host and provider upgrade paths are opt-in and not production-qualified. The public roadmap links to the current real-host qualification requirements and evidence status.",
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
    title: "Give complex infrastructure work a shared operating record.",
    eyebrow: "ENTERPRISE INFRASTRUCTURE",
    description:
      "For infrastructure directors, SRE managers, platform leaders, and security reviewers coordinating maintenance across teams and sites.",
    summary:
      "Kordex organizes fleet context, campaign intent, independent approval, execution state, and audit evidence. Production scale, customer savings, and service guarantees are not claimed.",
    audience: "Infrastructure leadership, platform engineering, SRE, and security teams",
    sections: [
      {
        title: "Coordinate across teams and sites",
        body: "Use organization, fleet, site, and cluster boundaries to give operators a shared view before work starts. Campaigns make target selection, limits, approval, blockers, and status visible together.",
        points: [
          "Inventory and campaign records are organization-scoped",
          "Approval is separate from campaign creation and start",
          "API roles are enforced by the management service",
        ],
      },
      {
        title: "Work alongside your existing systems",
        body: "Kordex is a coordination layer for maintenance. Kubernetes, automation, identity, cloud, and ticketing systems keep their own responsibilities; integrations are listed only where implemented.",
      },
      {
        title: "Evaluate with a bounded workflow",
        body: "Start with inventory, campaign planning, signed approval, and constrained stateless-worker drain/recovery. Review the deployment and maturity record before selecting a real target.",
      },
    ],
    status:
      "Current implementation supports inventory, signed approval-driven campaigns, and constrained stateless-worker drain/recovery. Production scale and customer value have not been measured.",
  },
  {
    slug: "kubernetes",
    title: "Coordinate Kubernetes maintenance with local safety in the loop.",
    eyebrow: "KUBERNETES OPERATIONS",
    description:
      "For platform teams managing multiple clusters, worker pools, disruption budgets, and workload placement constraints.",
    summary:
      "Kordex combines reported cluster and node inventory with constrained worker drain/recovery. A local operator checks conditions and keeps the authority to stop work.",
    audience: "Kubernetes platform and SRE teams",
    sections: [
      {
        title: "See cluster and workload context",
        body: "Agents report inventory and freshness. Workload status and issue visibility are being expanded in bounded steps; they are not a complete observability system.",
      },
      {
        title: "Keep the drain decision local",
        body: "The in-cluster operator checks local policy and Kubernetes disruption conditions during the supported worker drain/recovery path. Missing or unsafe evidence can stop the operation.",
        points: [
          "Disruption budgets and readiness are evaluated at the cluster boundary",
          "Unknown distribution and version signals remain unqualified",
          "A catalog entry is not a production qualification result",
        ],
      },
      {
        title: "Separate maintenance from upgrades",
        body: "Constrained stateless-worker drain/recovery has implementation evidence. Host package and GKE node-pool upgrade paths remain opt-in, disabled by default, and not production-qualified.",
      },
    ],
    status:
      "Each Kubernetes distribution and version still needs specific compatibility and qualification evidence.",
  },
  {
    slug: "linux",
    title: "Bring Linux hosts into the maintenance conversation.",
    eyebrow: "LINUX INFRASTRUCTURE",
    description:
      "For infrastructure teams coordinating Linux host maintenance alongside the Kubernetes workloads and teams that depend on those hosts.",
    summary:
      "Linux identity and host maintenance paths can be reviewed in Kordex, but package and reboot execution remains opt-in, disabled by default, and not production-qualified.",
    audience: "Linux fleet operators and infrastructure engineering teams",
    sections: [
      {
        title: "Keep host identity explicit",
        body: "Kordex uses bounded host identity and policy evidence. Unknown or ambiguous operating-system identity must not select a mutating executor.",
      },
      {
        title: "Treat package execution as experimental",
        body: "A bounded lab package-and-reboot demonstration is not production qualification, workload-drain proof, or evidence of safe recovery across a fleet.",
        points: [
          "The host-upgrade gate is off by default",
          "Real package, reboot, interruption, and recovery evidence is still required",
          "Review the public maturity page before evaluating any mutating path",
        ],
      },
      {
        title: "Use Kordex for coordination today",
        body: "Fleet inventory, signed approvals, constrained campaign execution, and reported recovery state are available for evaluation within their documented limits.",
      },
    ],
    status: "No host package or reboot executor is production-qualified.",
  },
  {
    slug: "private-infrastructure",
    title: "Coordinate maintenance from inside your environment.",
    eyebrow: "PRIVATE INFRASTRUCTURE",
    description:
      "For operators in private, restricted-egress, and disconnected environments who need a clear control-plane and local-execution boundary.",
    summary:
      "Kordex documents a self-managed hub-and-spoke deployment path. Customer deployment, network enforcement, fully disconnected operations, and upgrade workflows still require site-specific validation.",
    audience: "Private cloud, hybrid, restricted-egress, and on-premises infrastructure teams",
    sections: [
      {
        title: "Keep coordination in your network",
        body: "The hub is customer-operated. Cluster agents initiate outbound connections; the hub does not open a route into remote clusters. The public marketing site and isolated tour never connect to the control plane.",
      },
      {
        title: "Validate each network boundary",
        body: "Private and restricted-egress paths are documented. DNS, certificates, customer PKI, routing, ingress, and network policy need review in the target environment.",
      },
      {
        title: "Plan for disconnected limits",
        body: "Offline packaging and artifact tools exist with documented limits. A fully disconnected cluster cannot send fresh inventory or receive new central commands; disconnected installation and upgrade workflows remain unqualified.",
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
    title: "Workload issue visibility",
    detail:
      "Bounded pod identity, status, and issue-history capabilities are developing. Event, log, and metric coverage plus complete workload recovery evidence remain incomplete.",
  },
  {
    status: "IN QUALIFICATION",
    title: "Linux host package and reboot",
    detail:
      "Opt-in and disabled by default. M3 requires real-host scenarios on Debian 13 Trixie at the current stable point release selected for the lab and genuine RHEL 9.8 or later. All 22 canonical rows remain NOT RUN and M3 is NOT COMPLETE; Ubuntu is supplemental only.",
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
      "The controller validates evidence dependencies; it does not qualify host operations. All 22 canonical M3 rows remain NOT RUN and M3 is NOT COMPLETE.",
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
      "M3 requires 11 real-host scenarios on Debian 13 Trixie at the current stable point release verified when the lab is provisioned and 11 on genuine RHEL 9.8 or later. All 22 rows remain NOT RUN, 0/22 are accepted, and execution gates remain off. Tooling implementation is not real-host qualification; no delivery date is published.",
  },
];
