import Link from "next/link";
import { ArrowRight, Database, Fingerprint, KeyRound, ShieldCheck, Workflow } from "lucide-react";
import { ArchitectureDiagram } from "@/components/visuals";
import { Eyebrow, PageHero, SectionHeading } from "@/components/marketing";

export const metadata = {
  title: "Architecture",
  description:
    "Self-hosted hub, outbound Ed25519 agents, durable PostgreSQL campaigns, and in-cluster safety operators.",
  alternates: { canonical: "/architecture" },
  openGraph: { url: "/architecture" },
};

export default function ArchitecturePage() {
  return (
    <>
      <PageHero
        eyebrow="ARCHITECTURE"
        title="Central delegation. Local enforcement."
        description="KORDEX separates user access, campaign state, agent identity, and cluster-side safety into distinct trust boundaries."
        actions={
          <Link className="button button-primary" href="/docs">
            Read documentation
            <ArrowRight size={15} />
          </Link>
        }
      />
      <section className="section-pad architecture-page-section">
        <div className="shell">
          <SectionHeading
            eyebrow="INTERACTIVE SYSTEM MAP"
            title="Inspect each component and trust boundary."
          />
          <ArchitectureDiagram />
        </div>
      </section>
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="TRUST AND EXECUTION FLOW"
            title="Coordination is central. Safety is local."
          />
          <div className="data-flow-list">
            <article>
              <div>
                <h3>User identity and management API</h3>
                <p>
                  The console authenticates users through the configured OIDC contract. The API
                  checks organization membership and roles; the browser does not receive Kubernetes
                  credentials.
                </p>
                <small>Browser session → organization-scoped management API</small>
              </div>
              <KeyRound size={18} />
            </article>
            <article>
              <div>
                <h3>Hub, scheduler, and durable state</h3>
                <p>
                  The management API coordinates campaign plans, independent approvals, target
                  reservations, operation checkpoints, and audit records in PostgreSQL.
                </p>
                <small>API and scheduler → persistent management state</small>
              </div>
              <Database size={18} />
            </article>
            <article>
              <div>
                <h3>Enrollment and machine identity</h3>
                <p>
                  Agents enroll separately from browser users and send outbound reports with Ed25519
                  request signatures. The hub delivers signed operations through a durable inbox;
                  transport modes remain distinct.
                </p>
                <small>Agent identity ≠ user OIDC identity</small>
              </div>
              <Fingerprint size={18} />
            </article>
            <article>
              <div>
                <h3>Signed campaign and local safety decision</h3>
                <p>
                  Explicit targets and independent approval precede operation delivery. The local
                  operator checks current disruption conditions and may hold work; central approval
                  cannot bypass that veto.
                </p>
                <small>Signed work → operator → Kubernetes API · proceed or hold</small>
              </div>
              <Workflow size={18} />
            </article>
            <article>
              <div>
                <h3>Recovery checks and reported evidence</h3>
                <p>
                  Operation checkpoints and recovery observations return to the management plane.
                  Unknown or blocked recovery remains visible and is not treated as success.
                </p>
                <small>Operator checks → agent report → operation history</small>
              </div>
              <ShieldCheck size={18} />
            </article>
          </div>
        </div>
      </section>
      <section className="architecture-deployment" id="deployment">
        <div className="shell architecture-deployment-grid">
          <div>
            <Eyebrow>SELF-HOSTED DEPLOYMENT</Eyebrow>
            <h2>Run the hub in your environment.</h2>
            <p>
              Packaged with Helm and Kustomize for customer-operated Kubernetes. You own TLS, DNS,
              OIDC provider setup, PostgreSQL operations, and network policy.
            </p>
            <div className="architecture-airgap-note">
              <b>Private and air-gapped environments</b>
              <p>
                Offline artifact tooling is documented. A fully disconnected deployment, customer
                network enforcement, and disconnected upgrade path still require
                environment-specific validation.
              </p>
              <Link className="text-link" href="/docs/installation-overview#section-1">
                Review deployment documentation <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div className="deployment-boundaries">
            <div>
              <span>CONTROL PLANE</span>
              <b>API · Scheduler · PostgreSQL · Console</b>
              <small>Customer-operated Kubernetes</small>
            </div>
            <div className="boundary-connector">Outbound Ed25519 HTTPS · signed operations</div>
            <div>
              <span>EXECUTION BOUNDARY</span>
              <b>Agent · Operator · Target clusters</b>
              <small>Local safety veto stays in-cluster</small>
            </div>
          </div>
        </div>
      </section>
      <section className="known-limits section-pad">
        <div className="shell known-limits-inner">
          <span className="known-limit-icon">
            <ShieldCheck size={20} />
          </span>
          <div>
            <h2>Architecture vs. qualification.</h2>
            <p>
              Inventory, campaign mechanisms, and constrained worker drain/recovery are implemented.
              The host package and GKE node-pool upgrade paths remain disabled and unqualified; M3
              real-host qualification is incomplete. This architecture overview is not release or
              production qualification evidence.
            </p>
            <Link className="text-link" href="/roadmap">
              View qualification status
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
