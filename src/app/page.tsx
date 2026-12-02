import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleAlert,
  Fingerprint,
  LockKeyhole,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import {
  ArchitectureSection,
  CallToAction,
  CapabilityGrid,
  Eyebrow,
  SectionHeading,
} from "@/components/marketing";
import { ProductScreenshotFrame, WorkflowTimeline } from "@/components/visuals";
import { siteName } from "@/lib/site";

export const metadata = {
  title: `Maintain any infrastructure. With confidence. | ${siteName}`,
  description:
    "Kordex is designed to coordinate infrastructure maintenance across Kubernetes, Linux hosts, data centers, and cloud environments, with local safety controls.",
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="home-hero shell">
        <div className="hero-copy">
          <Eyebrow>INFRASTRUCTURE LIFECYCLE ORCHESTRATION</Eyebrow>
          <h1>
            Maintain any infrastructure.
            <br />
            <span>With confidence.</span>
          </h1>
          <p>
            Kordex is designed to coordinate complex maintenance across Kubernetes, Linux hosts,
            data centers, and cloud environments. Current implementation and qualification are
            reported separately for every operation path.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/platform">
              Explore the platform
              <ArrowRight size={16} />
            </Link>
            <Link className="button button-secondary" href="/docs">
              View documentation
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="hero-resource-links">
            <Link href="/product-tour">
              Explore interactive demo <ArrowUpRight size={13} />
            </Link>
            <a href="https://github.com/kevin-phan-25/kordex" target="_blank" rel="noreferrer">
              View source <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="hero-assurance">
            <span>
              <ShieldCheck size={14} />
              Independent local safeguards
            </span>
            <span>
              <Fingerprint size={14} />
              Auditable operational state
            </span>
          </div>
        </div>
        <ProductScreenshotFrame />
      </section>
      <section className="positioning-band">
        <div className="shell positioning-grid">
          <div>
            <span className="overline">BUILT FOR OPERATIONAL COMPLEXITY</span>
            <h2>Designed for infrastructure teams that cannot afford operational guesswork.</h2>
          </div>
          <p>
            One coordinated view connects inventory, campaign intent, authorization, execution
            state, and recorded outcomes—while safety remains enforceable close to the
            infrastructure.
          </p>
        </div>
        <div className="shell positioning-principles">
          <div>
            <span>01</span>
            <b>Centralized visibility</b>
            <small>Understand what is registered and when it last reported.</small>
          </div>
          <div>
            <span>02</span>
            <b>Coordinated operations</b>
            <small>Plan explicit work with policy and independent approval.</small>
          </div>
          <div>
            <span>03</span>
            <b>Controlled execution</b>
            <small>Keep local safety checks in the execution path.</small>
          </div>
          <div>
            <span>04</span>
            <b>Auditable outcomes</b>
            <small>Inspect durable phases, checkpoints, and blockers.</small>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="THE OPERATIONAL CHALLENGE"
            title="Infrastructure complexity makes routine operations difficult."
            description="As fleets spread across environments, teams need more than a view of what is running. They need a controlled path from target selection to verified outcome."
          />
          <div className="problem-grid">
            <article>
              <span className="problem-number">01 / DISCONNECTED CONTEXT</span>
              <h3>Fragmented infrastructure</h3>
              <p>
                Teams operate across separate clusters, environments, servers, and tools. Inventory
                context becomes difficult to reconcile before planning change.
              </p>
              <div className="problem-footer">
                <CircleAlert size={15} />
                Context is spread across systems
              </div>
            </article>
            <article>
              <span className="problem-number">02 / OPERATIONAL RISK</span>
              <h3>Maintenance needs sequencing</h3>
              <p>
                Availability checks, authorization, local policy, and recovery conditions all matter
                when operations touch infrastructure.
              </p>
              <div className="problem-footer">
                <ShieldCheck size={15} />
                Safety needs its own boundary
              </div>
            </article>
            <article>
              <span className="problem-number">03 / LIMITED ACCOUNTABILITY</span>
              <h3>Outcomes need a record</h3>
              <p>
                Teams need a reliable account of what was planned, who authorized it, what happened,
                and what remains unresolved.
              </p>
              <div className="problem-footer">
                <Fingerprint size={15} />
                Evidence should follow the operation
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="approach-section">
        <div className="shell approach-grid">
          <div className="approach-copy">
            <Eyebrow>THE KORDEX APPROACH</Eyebrow>
            <h2>
              One coordinated lifecycle.
              <br />
              <span>Multiple layers of protection.</span>
            </h2>
            <p>
              Bring discovery, planning, approval, execution, and verification into one operational
              sequence. The management plane coordinates work; local components keep their safety
              responsibilities.
            </p>
            <Link className="text-link" href="/platform/orchestration">
              Explore campaign orchestration
              <ArrowRight size={15} />
            </Link>
          </div>
          <WorkflowTimeline compact />
        </div>
      </section>
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="PLATFORM CAPABILITIES"
            title="From fleet context to accountable operations."
            description="A connected platform for infrastructure lifecycle work, built around clear ownership and operational boundaries."
          />
          <CapabilityGrid />
          <div className="capability-footnote">
            <CircleAlert size={15} />
            <span>
              M3 requires 11 real-host scenarios each on Debian 13 Trixie at an approved exact point
              release (the current handoff specifies 13.8) and genuine RHEL 9.8+ at an approved
              exact image/minor. All 22 rows remain NOT RUN, 0/22 are accepted, and M3 is NOT
              COMPLETE. GKE node-pool upgrade qualification is deferred until M3 evidence is
              accepted.
            </span>
            <Link href="/roadmap">
              Review current maturity
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
      <ArchitectureSection />
      <section className="security-section">
        <div className="shell security-home-grid">
          <div>
            <Eyebrow>SECURITY BY DESIGN</Eyebrow>
            <h2>Security is an architectural requirement, not a marketing feature.</h2>
            <p>
              User identity, agent identity, organization authorization, durable operations, and
              local execution checks are distinct controls. The UI is not the authorization
              boundary.
            </p>
            <Link className="text-link" href="/security">
              Explore the security model
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="security-control-list">
            <div>
              <span className="security-control-icon">
                <LockKeyhole size={17} />
              </span>
              <div>
                <b>OIDC user access</b>
                <small>Organization memberships and roles are enforced by the API.</small>
              </div>
              <span className="implemented-chip">IMPLEMENTED</span>
            </div>
            <div>
              <span className="security-control-icon">
                <Fingerprint size={17} />
              </span>
              <div>
                <b>Agent request identity</b>
                <small>Enrolled Ed25519 signatures over HTTPS.</small>
              </div>
              <span className="implemented-chip">IMPLEMENTED</span>
            </div>
            <div>
              <span className="security-control-icon">
                <ShieldCheck size={17} />
              </span>
              <div>
                <b>Independent local checks</b>
                <small>Operator safety and recovery remain authoritative.</small>
              </div>
              <span className="implemented-chip">IMPLEMENTED</span>
            </div>
            <div>
              <span className="security-control-icon future">
                <Workflow size={17} />
              </span>
              <div>
                <b>Production qualification</b>
                <small>
                  All 22 host rows remain NOT RUN; 0/22 are accepted and M3 is NOT COMPLETE.
                </small>
              </div>
              <span className="qualification-chip">NOT RUN</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad edition-preview-section">
        <div className="shell">
          <SectionHeading
            eyebrow="PRODUCT EDITIONS"
            title="Two editions. One safety standard."
            description="Community is intended to stay useful on its own. Enterprise adds fleet scale and organizational capabilities; essential operational safety remains shared."
          />
          <div className="edition-preview-grid">
            <article>
              <span className="edition-kicker">PLANNED · FREE</span>
              <h3>Community Edition</h3>
              <p>
                A self-managed foundation for infrastructure visibility and lifecycle operations,
                without arbitrary node or cluster limits in the proposed model.
              </p>
            </article>
            <article>
              <span className="edition-kicker enterprise">PROPOSED · COMMERCIAL</span>
              <h3>Enterprise Edition</h3>
              <p>
                Advanced fleet coordination, governance, integrations, reporting, and operational
                services built on the same Kordex core.
              </p>
            </article>
          </div>
          <div className="edition-preview-footer">
            <p>
              Production safety, recovery, trust, and emergency controls are never edition-gated.
              The edition model is proposed; packages and licensing terms are not yet published.
            </p>
            <Link className="text-link" href="/editions">
              Compare the proposed editions
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="deployment-section section-pad">
        <div className="shell">
          <div className="deployment-header">
            <div>
              <Eyebrow>DEPLOYMENT OPTIONS</Eyebrow>
              <h2>Designed for infrastructure you control.</h2>
              <p>
                Review deployment paths that can fit your environment, alongside the validation each
                one still requires.
              </p>
            </div>
            <Link className="text-link" href="/solutions/private-infrastructure">
              Explore deployment options
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="deployment-cards">
            <article>
              <span className="deployment-icon">
                <Workflow size={18} />
              </span>
              <h3>Self-managed control plane</h3>
              <p>
                A gated target-bound workflow can deploy a signed release to customer-operated
                Kubernetes after preflight and approval. No customer deployment has been run.
              </p>
              <span className="maturity-inline qualification">GATED WORKFLOW</span>
            </article>
            <article>
              <span className="deployment-icon">
                <LockKeyhole size={18} />
              </span>
              <h3>Private connectivity</h3>
              <p>
                Review private relay and restricted-egress options with site-specific network
                validation.
              </p>
              <span className="maturity-inline qualification">SITE VALIDATION REQUIRED</span>
            </article>
            <article>
              <span className="deployment-icon">
                <Check size={18} />
              </span>
              <h3>Disconnected workflows</h3>
              <p>
                Offline artifacts and packaging are available; disconnected operations still need
                qualification evidence.
              </p>
              <span className="maturity-inline qualification">IN QUALIFICATION</span>
            </article>
          </div>
        </div>
      </section>
      <section className="technical-section">
        <div className="shell technical-grid">
          <div>
            <Eyebrow>ENGINEERED FOR OPERATIONS</Eyebrow>
            <h2>Technical control points teams can inspect.</h2>
            <p>
              Understand the identity, state, and enforcement boundaries behind each operational
              step.
            </p>
          </div>
          <div className="technical-points">
            <Link href="/architecture">
              <span>01</span>
              <div>
                <b>Agent architecture</b>
                <small>Outbound identity, heartbeat, inventory, and durable work delivery.</small>
              </div>
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/architecture">
              <span>02</span>
              <div>
                <b>Operator architecture</b>
                <small>
                  Local policy checks, Kubernetes reconciliation, and recovery responsibility.
                </small>
              </div>
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/platform/orchestration">
              <span>03</span>
              <div>
                <b>Campaign state management</b>
                <small>Explicit planning, approval, scheduler state, and operation history.</small>
              </div>
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/security">
              <span>04</span>
              <div>
                <b>Local safety and evidence</b>
                <small>
                  Bounded execution paths, checkpoints, and an honest qualification matrix.
                </small>
              </div>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <CallToAction
        title="Bring control to your infrastructure operations."
        body="Explore the Kordex architecture or discuss a technical evaluation with the team."
        primaryHref="/docs"
        primaryLabel="Explore documentation"
        secondaryHref="/contact"
        secondaryLabel="Contact the Kordex team"
      />
    </>
  );
}
