import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Building2,
  Check,
  CircleAlert,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { CallToAction, Eyebrow, PageHero } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";
import { communityRepoUrl } from "@/lib/site";

export const metadata = {
  title: "Community and Enterprise editions",
  description:
    "Review Kordex's proposed Community foundation and Enterprise direction, with operational safety shared and no published pricing or license terms.",
  alternates: { canonical: "/editions" },
  openGraph: { url: "/editions" },
};

const editions = [
  {
    id: "community",
    code: "COMMUNITY",
    name: "Community",
    label: "PUBLIC COMMUNITY DEVELOPMENT",
    icon: Boxes,
    summary:
      "A useful self-managed starting point for fleet visibility and controlled maintenance.",
    features: [
      {
        name: "Fleet, cluster, and node visibility",
        status: "Implemented · not production-qualified",
      },
      {
        name: "Signed campaigns and independent approval",
        status: "Implemented · not production-qualified",
      },
      {
        name: "Constrained worker drain and recovery",
        status: "Implemented · not production-qualified",
      },
      {
        name: "Self-managed deployment procedures",
        status: "Documented · site validation required",
      },
    ],
    tone: "community",
  },
  {
    id: "enterprise",
    code: "ENTERPRISE",
    name: "Enterprise",
    label: "PLANNED COMMERCIAL DIRECTION",
    icon: Building2,
    summary: "Governance and coordination options for complex, distributed organizations.",
    features: [
      {
        name: "Enterprise identity and delegated roles",
        status: "Under development or acceptance",
      },
      { name: "Multi-site administration and governance", status: "Planned direction" },
      { name: "Reusable policies and campaign templates", status: "Planned direction" },
      { name: "Advanced reporting and integrations", status: "Planned direction" },
    ],
    tone: "enterprise",
  },
];

const sharedFoundation = [
  { icon: ShieldCheck, label: "Safety enforcement" },
  { icon: Workflow, label: "Recovery workflows" },
  { icon: Network, label: "Trust controls" },
  { icon: Check, label: "Emergency operations" },
];

export default function EditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="KORDEX / EDITIONS"
        title="A shared operational core. A proposed Enterprise direction."
        description="Review the public Community foundation and proposed Enterprise direction. The repository is public, but no software license or release is published yet. Safety stays shared across any future editions."
        actions={
          <>
            <Link className="button button-primary" href="#community">
              Explore the editions <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="#shared-safety">
              What is always included
            </Link>
          </>
        }
      />

      <section className="edition-system-section" aria-label="Proposed shared edition architecture">
        <div className="shell">
          <div className="edition-system-head">
            <Eyebrow>PROPOSED PRODUCT MODEL</Eyebrow>
            <span className="edition-proposal-tag">
              <span /> PROPOSED
            </span>
          </div>
          <div className="edition-system-map">
            <div className="edition-system-branch">
              <span className="edition-system-code">CE</span>
              <span>
                <b>Community</b>
                <small>Self-managed foundation</small>
              </span>
            </div>
            <div className="edition-system-branch enterprise">
              <span className="edition-system-code">EE</span>
              <span>
                <b>Enterprise</b>
                <small>Governance direction</small>
              </span>
            </div>
            <div className="edition-system-connector" aria-hidden="true">
              <span />
            </div>
            <div className="edition-system-core">
              <div className="edition-core-mark">
                <Network size={19} />
              </div>
              <div>
                <b>Shared Kordex core</b>
                <small>Coordination · safety · recovery</small>
              </div>
              <span className="edition-live-dot" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad edition-lineup-section" id="edition-lineup">
        <div className="shell">
          <div className="edition-lineup-heading">
            <div>
              <Eyebrow>IMPLEMENTATION STATUS</Eyebrow>
              <h2>Compare what exists with what remains planned.</h2>
            </div>
            <p>Each status describes capability maturity, not a paid entitlement.</p>
          </div>
          <div className="edition-lineup" role="list" aria-label="Community and Enterprise status">
            {editions.map(({ id, code, name, label, icon: Icon, summary, features, tone }) => (
              <article className={`edition-product-card ${tone}`} id={id} key={id} role="listitem">
                <div className="edition-product-top">
                  <div className="edition-product-symbol">
                    <Icon size={20} />
                  </div>
                  <span className="edition-product-code">{code} / KORDEX</span>
                </div>
                <div className="edition-product-title">
                  <h3>{name}</h3>
                  <span className="edition-product-label">{label}</span>
                </div>
                <p className="edition-product-summary">{summary}</p>
                {id === "community" ? (
                  <SiteMediaSlot slot="community-banner" className="edition-media-slot" />
                ) : (
                  <SiteMediaSlot slot="enterprise-banner" className="edition-media-slot" />
                )}
                <ul>
                  {features.map(({ name: feature, status }) => (
                    <li key={feature}>
                      <CircleAlert size={14} aria-hidden="true" />
                      <span>
                        <span className="edition-feature-status">{status}</span>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                {id === "community" ? (
                  <>
                    <span className="edition-product-state">
                      Public repository · no license or release published
                    </span>
                    <a className="edition-repository-link" href={communityRepoUrl}>
                      Browse the Community repository <ArrowRight size={14} />
                    </a>
                  </>
                ) : (
                  <span className="edition-product-state">
                    Not a generally available commercial package
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="edition-safety-section" id="shared-safety">
        <div className="shell edition-safety-shell">
          <div className="edition-safety-heading">
            <span className="edition-shield">
              <ShieldCheck size={23} />
            </span>
            <div>
              <Eyebrow>SHARED BY DESIGN</Eyebrow>
              <h2>Production safety is never a paid feature.</h2>
              <p>Licensing must never weaken safeguards or strand an operation in progress.</p>
            </div>
          </div>
          <div className="edition-safety-grid">
            {sharedFoundation.map(({ icon: Icon, label }) => (
              <div className="edition-safety-item" key={label}>
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
                <Check size={14} aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad edition-status-section">
        <div className="shell edition-status-card">
          <CircleAlert size={19} aria-hidden="true" />
          <div>
            <span className="edition-status-eyebrow">PROJECT STATUS</span>
            <p>
              This is product direction, not a released edition model. Host package and provider
              upgrade paths are opt-in and not production-qualified; review current implementation
              and qualification status before evaluating a real environment.
            </p>
            <span className="edition-status-detail">
              No pricing, trial, software license, Community release, or orderable Enterprise
              package is published.
            </span>
          </div>
          <Link href="/roadmap" aria-label="View Kordex roadmap">
            Roadmap <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <CallToAction
        title="Evaluate the current Kordex foundation."
        body="Review the architecture and maturity record, then discuss whether a technical evaluation fits your operating model."
        primaryHref="/contact"
        primaryLabel="Request evaluation"
        secondaryHref="/editions#community"
        secondaryLabel="Explore Community"
      />
    </>
  );
}
