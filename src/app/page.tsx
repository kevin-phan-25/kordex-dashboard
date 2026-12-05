import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  CircleAlert,
  Fingerprint,
  LockKeyhole,
  Network,
  Server,
  ShieldCheck,
  Waypoints,
  Workflow,
} from "lucide-react";
import { ProductScreenshotFrame } from "@/components/visuals";

export const metadata = {
  title: "One control plane for clusters, nodes, and maintenance | Kordex",
  description:
    "See your Kubernetes clusters and Linux nodes in one place. Plan maintenance, require approval, execute with local safeguards, and verify the outcome.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "One control plane for clusters, nodes, and maintenance | Kordex",
    description:
      "See your Kubernetes clusters and Linux nodes in one place. Plan maintenance, require approval, execute with local safeguards, and verify the outcome.",
  },
};

const capabilities = [
  {
    icon: Network,
    title: "Clusters and fleet inventory",
    text: "See registered clusters, connectivity, reported state, and when each system last checked in.",
  },
  {
    icon: Server,
    title: "Nodes and readiness",
    text: "Review node identity, operating system, readiness, and available capacity signals.",
  },
  {
    icon: Boxes,
    title: "Workloads and issues",
    text: "Bring workload health and disruption context into maintenance planning where supported.",
  },
  {
    icon: Workflow,
    title: "Maintenance campaigns",
    text: "Run ValidateOnly or constrained drain and recovery paths with explicit targets and limits.",
  },
  {
    icon: Fingerprint,
    title: "Approval and audit trail",
    text: "Keep the plan, separate approval, operation phases, blockers, and reported outcomes together.",
  },
  {
    icon: LockKeyhole,
    title: "Deployment you control",
    text: "Run a self-managed hub and review private-network deployment paths against your environment.",
  },
];

const operatingSteps = [
  ["01", "Discover", "Build a shared view of clusters, nodes, and reported state."],
  ["02", "Plan", "Choose explicit targets and review the work before it is created."],
  ["03", "Approve", "Require a separate authorized person to approve the campaign."],
  ["04", "Execute", "Deliver signed work while local safeguards can stop unsafe changes."],
  ["05", "Verify", "Follow operation status, blockers, and recovery through a durable record."],
];

export default function HomePage() {
  return (
    <>
      <section className="home-v2-hero shell">
        <div className="home-v2-copy">
          <span className="home-v2-eyebrow">
            <span /> INFRASTRUCTURE OPERATIONS
          </span>
          <h1>
            One control plane for <em>clusters, nodes, and maintenance.</em>
          </h1>
          <p>
            Discover fleet inventory, plan maintenance, require approval, execute with local safety
            checks, and verify what happened—all in one operational view.
          </p>
          <div className="home-v2-actions">
            <Link className="button button-primary" href="/contact">
              Request an evaluation <ArrowRight size={16} />
            </Link>
            <Link className="button button-secondary" href="/#operating-loop">
              How it works <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="home-v2-trust" aria-label="Operational safeguards">
            <span>
              <ShieldCheck size={15} /> Independent local safeguards
            </span>
            <span>
              <LockKeyhole size={15} /> Organization-scoped access
            </span>
            <span>
              <Fingerprint size={15} /> Auditable operations
            </span>
          </div>
        </div>
        <ProductScreenshotFrame />
      </section>

      <section className="credibility-strip" aria-label="Product status">
        <div className="shell credibility-inner">
          <span className="credibility-label">KORDEX TODAY</span>
          <span>
            <i className="status-dot-green" /> Self-managed control plane
          </span>
          <span>
            <i className="status-dot-blue" /> Private network paths documented
          </span>
          <span>
            <i className="status-dot-amber" /> Qualification in progress
          </span>
        </div>
      </section>

      <section className="home-v2-section home-v2-problems">
        <div className="shell">
          <div className="home-v2-section-heading">
            <span className="home-v2-kicker">THE DAY-TO-DAY PROBLEM</span>
            <h2>Infrastructure work gets harder when context is scattered.</h2>
            <p>
              Scripts, tickets, and dashboards each show a piece. Safe change needs the whole
              picture.
            </p>
          </div>
          <div className="home-v2-problem-grid">
            <article>
              <span className="home-v2-card-index">01</span>
              <h3>Cluster and node context is fragmented</h3>
              <p>
                Teams piece together fleet identity, freshness, readiness, and workload state across
                tools.
              </p>
            </article>
            <article>
              <span className="home-v2-card-index">02</span>
              <h3>Ad-hoc maintenance carries avoidable risk</h3>
              <p>
                Target selection, sequencing, local policy, and recovery checks are easy to miss in
                one-off scripts.
              </p>
            </article>
            <article>
              <span className="home-v2-card-index">03</span>
              <h3>Decisions lose their history</h3>
              <p>
                Approval and execution records should answer who authorized work, what ran, and what
                needs attention.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="home-v2-section home-v2-loop" id="operating-loop">
        <div className="shell">
          <div className="home-v2-section-heading">
            <span className="home-v2-kicker">ONE OPERATIONAL LOOP</span>
            <h2>From fleet visibility to a verified outcome.</h2>
            <p>
              The management plane coordinates each step. Local operators retain the authority to
              stop unsafe work.
            </p>
          </div>
          <ol className="operating-loop-list">
            {operatingSteps.map(([number, title, text], index) => (
              <li key={number}>
                <span className="operating-loop-number">{number}</span>
                <div className="operating-loop-marker" aria-hidden="true">
                  {index === 0 ? (
                    <Network size={18} />
                  ) : index === 1 ? (
                    <Workflow size={18} />
                  ) : index === 2 ? (
                    <Check size={18} />
                  ) : index === 3 ? (
                    <ShieldCheck size={18} />
                  ) : (
                    <Fingerprint size={18} />
                  )}
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-v2-section home-v2-capabilities" id="product">
        <div className="shell">
          <div className="home-v2-section-heading home-v2-heading-row">
            <div>
              <span className="home-v2-kicker">WHAT YOU MANAGE</span>
              <h2>Shared operational context for the work ahead.</h2>
            </div>
            <p>
              Inventory and bounded maintenance are available today. Upgrade paths remain opt-in and
              experimental.
            </p>
          </div>
          <div className="home-v2-capability-grid">
            {capabilities.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <span className="home-v2-capability-icon">
                  <Icon size={19} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="experimental-note">
            <CircleAlert size={17} />
            <p>
              <strong>Experimental paths:</strong> host package and GKE node-pool upgrades exist as
              opt-in workflows, but are not production-qualified. One bounded lab package-and-reboot
              demo does not establish drain or zero-downtime behavior.
            </p>
            <Link href="/roadmap">
              Current maturity <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-v2-safety" id="security">
        <div className="shell home-v2-safety-grid">
          <div>
            <span className="home-v2-kicker">SAFETY STAYS CLOSE TO THE SYSTEM</span>
            <h2>Central coordination. A local veto.</h2>
            <p>
              The hub prepares and tracks approved work. The local operator checks policy and
              disruption conditions at execution time, and can fail closed when safety cannot be
              established.
            </p>
            <Link className="home-v2-inline-link" href="/security">
              Explore the security model <ArrowRight size={15} />
            </Link>
          </div>
          <div
            className="safety-flow"
            role="img"
            aria-label="The management plane coordinates signed work; the local operator checks it and can stop it"
          >
            <div className="safety-flow-node">
              <span>
                <Waypoints size={18} />
              </span>
              <div>
                <b>Management plane</b>
                <small>Plan · approval · signed operation</small>
              </div>
            </div>
            <div className="safety-flow-connector">
              <span>signed, bounded work</span>
              <i />
            </div>
            <div className="safety-flow-node local">
              <span>
                <ShieldCheck size={18} />
              </span>
              <div>
                <b>Local operator</b>
                <small>Check policy · enforce veto · report</small>
              </div>
              <strong>CAN STOP</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-v2-section home-v2-deploy" id="deployment">
        <div className="shell">
          <div className="home-v2-section-heading">
            <span className="home-v2-kicker">DEPLOYMENT</span>
            <h2>Keep the control plane in your environment.</h2>
            <p>Self-managed hub and spoke, with deployment requirements made explicit.</p>
          </div>
          <div className="home-v2-deploy-grid">
            <article>
              <Server size={19} />
              <h3>Self-managed hub</h3>
              <p>
                Deploy the management plane in customer-operated Kubernetes using the documented
                packaging paths.
              </p>
              <span>DEPLOYMENT VALIDATION REQUIRED</span>
            </article>
            <article>
              <LockKeyhole size={19} />
              <h3>Private networks</h3>
              <p>
                Private and restricted-egress paths are documented; DNS, certificates, and network
                policies need site validation.
              </p>
              <span>ENVIRONMENT-SPECIFIC</span>
            </article>
            <article>
              <CircleAlert size={19} />
              <h3>Air-gapped environments</h3>
              <p>
                Offline packaging is a supported path with limits. Disconnected installation and
                upgrade workflows still need qualification.
              </p>
              <span>LIMITS APPLY</span>
            </article>
          </div>
          <Link className="home-v2-inline-link" href="/solutions/private-infrastructure">
            Review deployment details <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="home-v2-editions">
        <div className="shell home-v2-editions-inner">
          <div>
            <span className="home-v2-kicker">PROPOSED EDITIONS</span>
            <h2>One safety standard across Community and Enterprise.</h2>
          </div>
          <p>
            Community and Enterprise editions are proposed. Packages, licensing, and pricing are not
            published. Essential local safeguards are not edition-gated.
          </p>
          <Link className="home-v2-inline-link" href="/editions">
            Read the edition proposal <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="home-v2-final-cta">
        <div className="shell home-v2-final-inner">
          <div>
            <span className="home-v2-kicker">START WITH THE FACTS</span>
            <h2>See whether Kordex fits your operating model.</h2>
            <p>
              Read the install and architecture docs, or talk through an evaluation with the team.
            </p>
          </div>
          <div className="home-v2-actions">
            <Link
              className="button button-primary"
              href={process.env.NEXT_PUBLIC_DOCS_URL || "/docs"}
            >
              Read the docs <ArrowRight size={16} />
            </Link>
            <Link className="button button-secondary" href="/contact">
              Request an evaluation <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
