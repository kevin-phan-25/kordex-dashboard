import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Building2,
  CircleAlert,
  Layers3,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { CallToAction, Eyebrow, PageHero, SectionHeading } from "@/components/marketing";

export const metadata = {
  title: "Community and Enterprise editions",
  description:
    "Explore the proposed free Community and commercial Enterprise editions of Kordex, with production safety shared across both.",
  alternates: { canonical: "/editions" },
  openGraph: { url: "/editions" },
};

const comparison = [
  {
    icon: ShieldCheck,
    title: "Production safety and recovery",
    community: "Included in the shared platform foundation.",
    enterprise: "The same safety behavior and local enforcement.",
    current:
      "Safety is never a paid feature. Current implementation and qualification limits still apply to every edition.",
  },
  {
    icon: Boxes,
    title: "Core inventory and lifecycle workflows",
    community: "A useful self-managed baseline for supported Kordex workflows.",
    enterprise: "Everything in Community, with advanced fleet coordination.",
    current:
      "Inventory, campaign coordination, and constrained worker maintenance exist in the core; host upgrade qualification remains incomplete.",
  },
  {
    icon: Workflow,
    title: "Fleet-scale orchestration",
    community: "Core planning and currently supported operations.",
    enterprise:
      "Proposed: cross-site waves, calendars, dependencies, and advanced rollout coordination.",
    current: "Advanced commercial orchestration is a proposal, not an available entitlement.",
  },
  {
    icon: Building2,
    title: "Governance and identity",
    community: "Essential authentication, authorization, and basic approvals.",
    enterprise:
      "Proposed: delegated administration, SAML, SCIM, custom roles, and staged approvals.",
    current:
      "The core has OIDC and organization-scoped roles. Enterprise identity and governance additions are not represented as shipped.",
  },
  {
    icon: Layers3,
    title: "Audit, reporting, and integrations",
    community: "Basic operational records and documented interfaces.",
    enterprise:
      "Proposed: advanced reporting, retention integrations, SIEM, ITSM, and fleet analytics.",
    current:
      "No commercial integration bundle, reporting service, or retention offer is published.",
  },
  {
    icon: BadgeCheck,
    title: "Deployment and support",
    community: "Self-managed operation, including offline workflows where supported.",
    enterprise:
      "Proposed: managed release channels, long-term support, certified bundles, and commercial support.",
    current:
      "Deployment paths and offline packaging require environment-specific qualification; no support or certification program is announced.",
  },
];

const safetyPrinciples = [
  "Local safety checks and policy enforcement remain available in every edition.",
  "Recovery and emergency controls cannot be disabled by license expiry or capacity policy.",
  "Enterprise entitlements add optional capabilities; they never grant infrastructure authorization or bypass safety checks.",
];

export default function EditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="COMMUNITY & ENTERPRISE"
        title="One Kordex core. Two ways to operate."
        description="The proposed edition model keeps a capable free Community Edition and adds commercial fleet, governance, and integration capabilities through Enterprise—without splitting the safety engine."
        actions={
          <>
            <Link className="button button-primary" href="#compare-editions">
              Compare editions <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="/contact">
              Discuss the product direction <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <section className="edition-safety-band">
        <div className="shell edition-safety-inner">
          <span className="edition-safety-icon" aria-hidden="true">
            <ShieldCheck size={21} />
          </span>
          <div>
            <Eyebrow>NON-NEGOTIABLE PRODUCT PRINCIPLE</Eyebrow>
            <h2>Production safety is never a paid feature.</h2>
            <p>
              Both editions are intended to use the same operational safety, trust, and recovery
              foundations. An Enterprise license must never override local enforcement or strand an
              operation already in progress.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad" id="compare-editions">
        <div className="shell">
          <SectionHeading
            eyebrow="PROPOSED EDITION BOUNDARIES"
            title="Keep the core useful. Add enterprise scale around it."
            description="These are proposed product boundaries, not a claim that separate editions or license enforcement are already implemented."
          />
          <div className="edition-cards">
            <article className="edition-card" id="community">
              <div className="edition-card-top">
                <span className="edition-kicker">TARGET · FREE COMMUNITY</span>
                <span className="edition-status">PROPOSED</span>
              </div>
              <h2>Community Edition</h2>
              <p className="edition-card-lede">
                A self-hosted infrastructure lifecycle platform people can use as a real operational
                foundation.
              </p>
              <ul>
                <li>Core inventory, planning, and supported lifecycle workflows</li>
                <li>Production safety, recovery, trust, and basic audit</li>
                <li>CLI, APIs, Kubernetes resources, and web dashboard</li>
                <li>Self-managed and offline workflows where qualified</li>
                <li>No arbitrary node or cluster cap in the proposed model</li>
              </ul>
              <p className="edition-terms">
                Intended to be free. Software license and distribution terms have not been
                published.
              </p>
            </article>

            <article className="edition-card enterprise" id="enterprise">
              <div className="edition-card-top">
                <span className="edition-kicker enterprise">TARGET · COMMERCIAL ENTERPRISE</span>
                <span className="edition-status">PROPOSED</span>
              </div>
              <h2>Enterprise Edition</h2>
              <p className="edition-card-lede">
                Commercial capabilities for organizations coordinating larger estates and more
                complex governance.
              </p>
              <ul>
                <li>Advanced multi-site campaigns and maintenance coordination</li>
                <li>Delegated governance, enterprise identity, and approvals</li>
                <li>Optional ITSM, SIEM, monitoring, and CMDB integrations</li>
                <li>Advanced reporting, release channels, and offline distribution</li>
                <li>The same shared safety and recovery foundations as Community</li>
              </ul>
              <p className="edition-terms">
                Commercial direction only. No pricing, trial, or orderable Enterprise package is
                published.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-pad edition-comparison-section">
        <div className="shell">
          <SectionHeading
            eyebrow="CAPABILITY COMPARISON"
            title="Differentiate by scale and governance—not by safety."
            description="The Enterprise column describes proposed additions. Every row remains subject to owner approval, implementation, and qualification."
          />
          <div className="edition-comparison-list">
            {comparison.map(({ icon: Icon, title, community, enterprise, current }) => (
              <article className="edition-comparison-row" key={title}>
                <div className="edition-capability">
                  <span aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <h3>{title}</h3>
                </div>
                <div>
                  <span className="edition-column-label">Community target</span>
                  <p>{community}</p>
                </div>
                <div>
                  <span className="edition-column-label">Enterprise target</span>
                  <p>{enterprise}</p>
                </div>
                <div className="edition-current-state">
                  <span className="edition-column-label">Current project status</span>
                  <p>{current}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell edition-core-grid">
          <div>
            <Eyebrow>ONE SHARED PLATFORM</Eyebrow>
            <h2>One orchestration and safety core. Editions compose around it.</h2>
            <p>
              The direction is a shared Kordex core with optional Enterprise capabilities—not two
              independently maintained products. Entitlements, if introduced, must be enforced at
              server-side operation boundaries and remain separate from authorization and safety.
            </p>
          </div>
          <div className="edition-core-stack" aria-label="Proposed shared architecture">
            <div>
              <b>Enterprise additions</b>
              <span>Governance · fleet scale · integrations</span>
            </div>
            <div className="edition-core-shared">
              <b>Shared Kordex core</b>
              <span>Inventory · APIs · orchestration · safety · recovery</span>
            </div>
            <div>
              <b>Customer infrastructure</b>
              <span>Kubernetes · Linux · private and offline environments</span>
            </div>
          </div>
        </div>
      </section>

      <section className="edition-status-band">
        <div className="shell edition-status-inner">
          <CircleAlert size={19} aria-hidden="true" />
          <div>
            <Eyebrow>IMPLEMENTATION STATUS</Eyebrow>
            <h2>The edition model is proposed, not shipped.</h2>
            <p>
              No edition switch, commercial entitlement enforcement, pricing, or separate package is
              implemented here. Existing capabilities and qualification status do not change: M3
              remains NOT COMPLETE, with 0/22 real-host qualification scenarios accepted.
            </p>
            <ul>
              {safetyPrinciples.map((principle) => (
                <li key={principle}>{principle}</li>
              ))}
            </ul>
            <div className="edition-status-links">
              <Link className="text-link" href="/roadmap">
                Review product maturity <ArrowRight size={14} />
              </Link>
              <Link className="text-link" href="/security">
                Review security boundaries <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CallToAction
        title="Build the right edition boundaries with your infrastructure team."
        body="Share how your teams operate across fleets, governance, and disconnected environments."
        primaryHref="/contact"
        primaryLabel="Discuss Kordex editions"
        secondaryHref="/docs"
        secondaryLabel="Explore the platform"
      />
    </>
  );
}
