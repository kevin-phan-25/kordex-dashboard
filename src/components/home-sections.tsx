import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Box,
  Cloud,
  Fingerprint,
  GitBranch,
  HardDrive,
  KeyRound,
  Network,
  Server,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const principles: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Network, title: "Vendor-neutral core", detail: "Keep your infrastructure choices." },
  { icon: ShieldCheck, title: "Independent local safety", detail: "The local operator can veto." },
  {
    icon: Server,
    title: "Self-hosted deployment path",
    detail: "Keep the hub in your environment.",
  },
  {
    icon: Fingerprint,
    title: "Auditable maintenance",
    detail: "Keep approvals and outcomes together.",
  },
];

const productAreas: { icon: LucideIcon; title: string; detail: string; href: string }[] = [
  {
    icon: Network,
    title: "Clusters",
    detail: "See connected inventory, freshness, and reported health across a fleet.",
    href: "/platform/fleet-management",
  },
  {
    icon: Server,
    title: "Nodes",
    detail: "Review readiness, identity, and the signals available before maintenance.",
    href: "/platform/fleet-management",
  },
  {
    icon: Blocks,
    title: "Workloads",
    detail: "Bring workload context and disruption blockers into the maintenance review.",
    href: "/platform/execution-safety",
  },
  {
    icon: Workflow,
    title: "Maintenance",
    detail: "Plan explicit targets, collect approval, and track supported operations.",
    href: "/platform/orchestration",
  },
];

const differentiators: {
  icon: LucideIcon;
  title: string;
  message: string;
  detail: string;
  boundary: string;
}[] = [
  {
    icon: Network,
    title: "Vendor-neutral architecture",
    message: "Keep your infrastructure choices.",
    detail:
      "The core coordination plane is self-managed and does not require a public cloud provider. Optional provider adapters remain separately gated.",
    boundary: "Vendor-neutral design does not qualify every environment or executor.",
  },
  {
    icon: ShieldCheck,
    title: "Independent local safety",
    message: "Central coordination. Local authority.",
    detail:
      "The hub prepares and tracks approved work. The local Kubernetes operator checks execution conditions and can reject unsafe disruption.",
    boundary: "A central approval cannot override a local safety denial.",
  },
  {
    icon: Workflow,
    title: "Kubernetes-aware maintenance",
    message: "Understand workloads before touching nodes.",
    detail:
      "Readiness, disruption budgets, and node context inform supported drain paths. Workload visibility is developing and remains bounded.",
    boundary: "Host package and provider upgrades are not production-qualified.",
  },
  {
    icon: HardDrive,
    title: "Self-hosted and restricted environments",
    message: "Run Kordex in your environment.",
    detail:
      "The hub-and-spoke model supports customer-operated deployments and outbound agent connections. Offline packaging has documented limits.",
    boundary:
      "Customer deployment, disconnected operation, and upgrade paths need site validation.",
  },
  {
    icon: Fingerprint,
    title: "Auditable maintenance coordination",
    message: "Know who approved it, what changed, and what happened.",
    detail:
      "Signed campaigns keep explicit targets, independent approval, operation status, blockers, and reported outcomes together.",
    boundary: "Audit records are not a compliance certification or external immutable archive.",
  },
  {
    icon: KeyRound,
    title: "Enterprise delegated governance",
    message: "Set clear operational boundaries across teams.",
    detail:
      "Kordex's Enterprise direction includes delegated access and governance for distributed organizations.",
    boundary:
      "Enterprise runtime features remain under development or acceptance; no commercial package is generally available.",
  },
];

const realities = [
  {
    title: "Disruption budgets and quorum",
    tags: "PDBs · replicas · quorum",
    risk: "Evicting one worker can exceed a workload’s allowed disruption or reduce a quorum below its operating threshold.",
    observes:
      "The constrained drain path checks Kubernetes disruption conditions locally and can stop when they are not met.",
    boundary:
      "Application quorum policy and every distribution/version combination are not qualified.",
  },
  {
    title: "Stateful data and storage",
    tags: "Local PVs · MongoDB · Rook/Ceph",
    risk: "A pod may depend on node-local data, storage placement, or application recovery sequencing.",
    observes:
      "Kordex brings reported node and workload context into the maintenance record where available.",
    boundary:
      "It does not provide application-specific MongoDB, Ceph, or storage repair orchestration.",
  },
  {
    title: "Specialized workloads and placement",
    tags: "hostNetwork · taints · affinity",
    risk: "A workload may have no equivalent destination when a node is cordoned or drained.",
    observes:
      "Local Kubernetes checks remain authoritative for the supported drain path; unknown evidence fails closed.",
    boundary: "Kordex does not infer that a workload can move safely from labels alone.",
  },
  {
    title: "Mixed node roles and hardware",
    tags: "GPU · storage · generations · OS",
    risk: "Different roles, architectures, operating systems, and generations can have different constraints.",
    observes: "Inventory reports identity, freshness, readiness, and selected capability hints.",
    boundary:
      "Unknown compatibility stays unknown; no broad host upgrade executor is production-qualified.",
  },
];

const ecosystem: { icon: LucideIcon; name: string; status: string; detail: string }[] = [
  {
    icon: Blocks,
    name: "Kubernetes APIs and operators",
    status: "Implemented · bounded",
    detail:
      "Inventory and local checks support constrained maintenance paths; distribution qualification remains separate.",
  },
  {
    icon: Workflow,
    name: "Ansible execution",
    status: "Opt-in · not production-qualified",
    detail:
      "A fixed-catalog host package path exists for disposable evaluation. Its execution gate remains off by default.",
  },
  {
    icon: Cloud,
    name: "Cloud provider APIs",
    status: "GKE adapter · opt-in and unqualified",
    detail:
      "The GKE node-pool path is separately gated. EKS and AKS lifecycle executors are not implemented.",
  },
  {
    icon: KeyRound,
    name: "Identity providers",
    status: "OIDC contract implemented · provider review needed",
    detail:
      "Kordex supports configured OIDC contracts; provider-backed login and scope mapping are not qualified.",
  },
  {
    icon: GitBranch,
    name: "ITSM, observability, and GitOps",
    status: "Integration status varies",
    detail:
      "No general connector or compatibility claim is published for these systems. Kordex is designed to coordinate alongside them.",
  },
];

export function HomePrinciples() {
  return (
    <section className="home-principles" aria-label="Kordex design principles">
      <div className="shell home-principles-grid">
        {principles.map(({ icon: Icon, title, detail }) => (
          <div className="home-principle" key={title}>
            <span>
              <Icon size={17} aria-hidden="true" />
            </span>
            <div>
              <b>{title}</b>
              <small>{detail}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AudienceStrip() {
  return (
    <section className="audience-strip" aria-labelledby="audience-title">
      <div className="shell audience-strip-inner">
        <div>
          <span className="section-kicker">FOR PLATFORM AND SRE TEAMS</span>
          <h2 id="audience-title">Your infrastructure. Your rules. Your environment.</h2>
          <p>
            KORDEX is designed for the teams coordinating Kubernetes fleets and Linux hosts across
            virtualized or bare-metal estates, on-premises data centers, cloud, and restricted
            networks.
          </p>
        </div>
        <ul aria-label="Representative operating environments">
          <li>Kubernetes clusters</li>
          <li>Linux hosts · bare metal and VMs</li>
          <li>On-premises data centers</li>
          <li>Public and private cloud</li>
          <li>Restricted networks</li>
        </ul>
        <small>Deployment and compatibility still require site-specific validation.</small>
      </div>
    </section>
  );
}

export function ProductAreas() {
  return (
    <section className="home-section product-areas" aria-labelledby="product-areas-title">
      <div className="shell">
        <div className="home-section-heading">
          <span className="section-kicker">ONE FLEET VIEW</span>
          <h2 id="product-areas-title">
            Clusters, nodes, workloads, and maintenance in one workflow.
          </h2>
          <p>
            Start with operational context. Plan only the changes supported by current evidence and
            policy.
          </p>
        </div>
        <div className="product-areas-grid">
          {productAreas.map(({ icon: Icon, title, detail, href }) => (
            <Link className="product-area-card" href={href} key={title}>
              <span>
                <Icon size={19} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{detail}</p>
              <b>Explore {title.toLowerCase()}</b>
            </Link>
          ))}
        </div>
        <p className="product-areas-limit">
          Kordex coordinates supported Kubernetes maintenance. It is not a VM or bare-metal
          provisioning platform.
        </p>
      </div>
    </section>
  );
}

export function OperatingModel() {
  return (
    <section className="home-section operating-model" id="how-it-works">
      <span id="operating-loop" className="operating-loop-anchor" aria-hidden="true" />
      <div className="shell">
        <div className="home-section-heading">
          <span className="section-kicker">HOW IT WORKS</span>
          <h2>Coordinate maintenance from discovery through recovery.</h2>
          <p>
            Replace scattered checks and handoffs with one reviewable path. The local operator
            retains authority to stop unsafe work.
          </p>
        </div>
        <div className="workflow-contrast">
          <div className="workflow-track fragmented-track">
            <div className="workflow-track-label">
              <span>THE OPERATIONAL CHALLENGE</span>
              <b>Context is spread across tools and teams</b>
            </div>
            <ul className="workflow-fragments">
              <li>Inventory and freshness</li>
              <li>Workload safety checks</li>
              <li>Change tickets and approval</li>
              <li>Scripts, execution, and recovery</li>
            </ul>
          </div>
          <div className="workflow-track kordex-track">
            <div className="workflow-track-label">
              <span>KORDEX COORDINATION FLOW</span>
              <b>Three steps, with a local safety veto</b>
            </div>
            <ol className="workflow-steps" aria-label="Kordex maintenance coordination model">
              <li>
                <h3>Discover</h3>
                <p>Review clusters, nodes, workload signals, and freshness.</p>
              </li>
              <li>
                <h3>Govern</h3>
                <p>Plan targets, inspect blockers, and obtain separate approval.</p>
              </li>
              <li>
                <h3>Execute and verify</h3>
                <p>Let local checks decide, then inspect operation and recovery evidence.</p>
              </li>
            </ol>
            <p className="operating-safety-note">
              Central authorization does not override local safety.
            </p>
          </div>
        </div>
        <div className="model-links">
          <Link href="/how-it-works">
            See the full workflow <ArrowRight size={15} />
          </Link>
          <Link href="/product-tour">
            Explore the sample workflow <ArrowUpRight size={15} />
          </Link>
          <Link href="/architecture">
            View the architecture <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Differentiators() {
  return (
    <section className="home-section differentiators" id="platform">
      <div className="shell">
        <div className="home-section-heading">
          <span className="section-kicker">WHY KORDEX</span>
          <h2>An operational coordination layer for the infrastructure you already run.</h2>
          <p>
            Kordex works alongside your Kubernetes, automation, identity, and cloud tools. It is not
            a replacement for them.
          </p>
        </div>
        <div className="differentiator-grid">
          {differentiators.map(({ icon: Icon, title, message, detail, boundary }) => (
            <article className="differentiator-card" key={title}>
              <span className="differentiator-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <b>{message}</b>
              <p>{detail}</p>
              <small>{boundary}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InfrastructureRealities() {
  return (
    <section className="home-section infrastructure-realities">
      <div className="shell">
        <div className="home-section-heading">
          <span className="section-kicker">BUILT AROUND OPERATIONAL REALITY</span>
          <h2>Built around the infrastructure that makes maintenance difficult.</h2>
          <p>
            These details matter during review. Their presence in inventory does not mean every
            workload is safe to move.
          </p>
        </div>
        <div className="reality-grid">
          {realities.map(({ title, tags, risk, observes, boundary }) => (
            <article className="reality-card" key={title}>
              <div className="reality-card-top">
                <Box size={17} aria-hidden="true" />
                <span>{tags}</span>
              </div>
              <h3>{title}</h3>
              <dl>
                <div>
                  <dt>Operational risk</dt>
                  <dd>{risk}</dd>
                </div>
                <div>
                  <dt>Kordex today</dt>
                  <dd>{observes}</dd>
                </div>
                <div>
                  <dt>Still requires care</dt>
                  <dd>{boundary}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <p className="reality-footnote">
          <HardDrive size={14} /> Compatibility and application-specific safeguards must be reviewed
          for each environment.
        </p>
      </div>
    </section>
  );
}

export function ToolEcosystem() {
  return (
    <section className="home-section tool-ecosystem">
      <div className="shell ecosystem-layout">
        <div className="ecosystem-intro">
          <span className="section-kicker">FITS YOUR TOOLCHAIN</span>
          <h2>Connect the tools you already use.</h2>
          <p>
            Kordex coordinates maintenance intent and evidence across a workflow. Existing systems
            remain responsible for their own jobs.
          </p>
          <Link href="/architecture">
            See the coordination boundaries <ArrowRight size={15} />
          </Link>
        </div>
        <div className="ecosystem-list">
          {ecosystem.map(({ icon: Icon, name, status, detail }) => (
            <article key={name}>
              <span className="ecosystem-icon">
                <Icon size={17} aria-hidden="true" />
              </span>
              <div>
                <h3>{name}</h3>
                <span>{status}</span>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BuyerOutcomes() {
  return (
    <section className="home-section buyer-outcomes">
      <div className="shell buyer-outcomes-layout">
        <div>
          <span className="section-kicker">FOR PLATFORM, SRE, AND INFRASTRUCTURE LEADERS</span>
          <h2>Make ownership and maintenance state easier to follow.</h2>
        </div>
        <div className="outcome-list">
          <p>
            <span aria-hidden="true">→</span> Fewer manual coordination handoffs
          </p>
          <p>
            <span aria-hidden="true">→</span> Clearer ownership before work begins
          </p>
          <p>
            <span aria-hidden="true">→</span> Approvals and outcomes in one record
          </p>
          <p>
            <span aria-hidden="true">→</span> A repeatable review path across teams
          </p>
          <small>
            Intended operational benefits. Customer time savings and business outcomes have not been
            measured.
          </small>
        </div>
      </div>
    </section>
  );
}
