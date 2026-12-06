import Link from "next/link";
import { ArrowRight, Database, Fingerprint, KeyRound, Layers3, ShieldCheck } from "lucide-react";
import { ArchitectureDiagram } from "@/components/visuals";
import { CallToAction, Eyebrow, PageHero, SectionHeading } from "@/components/marketing";

export const metadata = {
  title: "Architecture",
  description:
    "See how Kordex coordinates infrastructure maintenance through a self-managed hub, authenticated agents, durable campaigns, and independent local safeguards.",
  alternates: { canonical: "/architecture" },
  openGraph: { url: "/architecture" },
};

export default function ArchitecturePage() {
  return (
    <>
      <PageHero
        eyebrow="ARCHITECTURE"
        title="Central coordination. Distributed execution. Independent safety."
        description="Kordex separates user access, durable campaign coordination, agent identity, and local execution checks so each component has a clear responsibility."
        actions={
          <Link className="button button-primary" href="/docs">
            Read technical documentation
            <ArrowRight size={15} />
          </Link>
        }
      />
      <section className="shell architecture-plain-language">
        <div>
          <Eyebrow>IN PLAIN LANGUAGE</Eyebrow>
          <h2>One place to coordinate. Local control where work happens.</h2>
        </div>
        <p>
          The management plane authenticates users, records approval, and sends signed work outward.
          Agents report back. The local operator checks current cluster conditions and can hold an
          operation; the hub does not bypass that veto.
        </p>
      </section>
      <section className="section-pad architecture-page-section">
        <div className="shell">
          <SectionHeading
            eyebrow="INTERACTIVE SYSTEM MAP"
            title="Explore the components and their trust boundaries."
            description="Select a component to inspect its purpose, responsibilities, and related technical material."
          />
          <ArchitectureDiagram />
        </div>
      </section>
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="HOW WORK MOVES"
            title="Coordination follows distinct communication paths."
          />
          <div className="data-flow-list">
            <article>
              <div>
                <h3>Authenticated user access</h3>
                <p>
                  The console uses OIDC and organization-scoped API access. User roles and tenant
                  membership are checked by the management API on requests.
                </p>
                <small>Console → API · no Kubernetes credentials in the dashboard</small>
              </div>
              <KeyRound size={18} />
            </article>
            <article>
              <div>
                <h3>Agent reports and operation delivery</h3>
                <p>
                  The agent reports outbound with enrolled Ed25519 request signatures over HTTPS.
                  Durable signed work is delivered through the management plane&apos;s inbox path.
                </p>
                <small>
                  Agent ↔ management plane · machine identity separate from user identity
                </small>
              </div>
              <Fingerprint size={18} />
            </article>
            <article>
              <div>
                <h3>Durable coordination state</h3>
                <p>
                  PostgreSQL owns organization inventory, campaign plans, approvals, scheduler
                  reservations, operation state, and audit records.
                </p>
                <small>API and scheduler → PostgreSQL · transactional operational state</small>
              </div>
              <Database size={18} />
            </article>
            <article>
              <div>
                <h3>Local reconciliation and safety</h3>
                <p>
                  The operator applies local safety checks and reconciles maintenance. Kubernetes
                  API access and allowlisted execution integrations follow their own permissions and
                  gates.
                </p>
                <small>Operator → Kubernetes API / configured execution path</small>
              </div>
              <ShieldCheck size={18} />
            </article>
            <article>
              <div>
                <h3>Customer-controlled infrastructure</h3>
                <p>
                  Clusters and nodes remain in the customer&apos;s environment. Inventory hints do
                  not attest compatibility or qualify an upgrade operation.
                </p>
                <small>Customer environment · local controls remain authoritative</small>
              </div>
              <Layers3 size={18} />
            </article>
          </div>
        </div>
      </section>
      <section className="architecture-deployment" id="deployment">
        <div className="shell architecture-deployment-grid">
          <div>
            <Eyebrow>DEPLOYMENT ARCHITECTURE</Eyebrow>
            <h2>Self-managed components, with deployment-specific responsibilities.</h2>
            <p>
              Helm and Kustomize packaging supports a self-managed hub and spoke layout. A gated,
              target-bound control-plane deployment workflow adds strict preflight and approval
              checks, but has not been run against a customer target. TLS termination, certificates,
              DNS, secret management, retention, backup/restore, and network policy enforcement must
              still be configured and validated for each environment.
            </p>
          </div>
          <div className="deployment-boundaries">
            <div>
              <span>CONTROL PLANE</span>
              <b>API · scheduler · PostgreSQL · dashboard</b>
              <small>Customer-operated Kubernetes environment</small>
            </div>
            <div className="boundary-connector">
              Authenticated reports · durable operation delivery
            </div>
            <div>
              <span>EXECUTION ENVIRONMENT</span>
              <b>Agent · operator · target infrastructure</b>
              <small>Customer cluster and infrastructure boundary</small>
            </div>
          </div>
        </div>
      </section>
      <section className="known-limits section-pad">
        <div className="shell known-limits-inner">
          <CircleNotice />
          <div>
            <h2>Architecture is not qualification.</h2>
            <p>
              Existing interfaces and integration contracts do not make a driver production-ready.
              Host package and provider upgrade paths are opt-in and not production-qualified. M3
              requires real-host scenarios on Debian 13 at the current stable point release selected
              for the lab and on genuine RHEL 9.8 or later. All canonical rows remain NOT RUN; a
              single bounded package-and-reboot lab demonstration does not qualify an executor.
            </p>
            <Link className="text-link" href="/roadmap">
              Review qualification status
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
function CircleNotice() {
  return (
    <span className="known-limit-icon">
      <ShieldCheck size={20} />
    </span>
  );
}
