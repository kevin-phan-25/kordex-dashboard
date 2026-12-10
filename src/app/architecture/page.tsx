import Link from "next/link";
import { ArrowRight, Database, Fingerprint, KeyRound, Layers3, ShieldCheck } from "lucide-react";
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
          <SectionHeading eyebrow="DATA FLOW" title="Five distinct communication boundaries." />
          <div className="data-flow-list">
            <article>
              <div>
                <h3>Authenticated console</h3>
                <p>
                  OIDC + PKCE sessions with organization-scoped API roles. The dashboard never holds
                  Kubernetes credentials.
                </p>
                <small>Console → Management API</small>
              </div>
              <KeyRound size={18} />
            </article>
            <article>
              <div>
                <h3>Outbound agent reports</h3>
                <p>
                  Enrolled agents connect outbound with Ed25519 request signatures over HTTPS and
                  pull signed work from the hub inbox.
                </p>
                <small>Agent ↔ Hub · separate machine identity</small>
              </div>
              <Fingerprint size={18} />
            </article>
            <article>
              <div>
                <h3>Durable coordination state</h3>
                <p>
                  PostgreSQL stores inventory, campaign plans, approvals, concurrency reservations,
                  and append-only audit chains.
                </p>
                <small>API &amp; Scheduler → PostgreSQL</small>
              </div>
              <Database size={18} />
            </article>
            <article>
              <div>
                <h3>Local safety &amp; reconciliation</h3>
                <p>
                  The in-cluster operator verifies PDBs, readiness, and local policy before running
                  bounded maintenance.
                </p>
                <small>Operator → Kubernetes API · local veto</small>
              </div>
              <ShieldCheck size={18} />
            </article>
            <article>
              <div>
                <h3>Customer-owned infrastructure</h3>
                <p>
                  Clusters and nodes stay inside your network boundary—no inbound hub route
                  required.
                </p>
                <small>Customer environment</small>
              </div>
              <Layers3 size={18} />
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
              Core inventory, campaigns, and constrained worker drain/recovery are implemented. Host
              package and provider upgrade adapters remain opt-in and in M3 qualification.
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
