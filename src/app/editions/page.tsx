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
import { Eyebrow, PageHero } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";
import { communityRepoUrl } from "@/lib/site";

export const metadata = {
  title: "Community and Enterprise editions",
  description:
    "Self-hosted Community foundation and proposed Enterprise direction, with production safety always shared.",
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
    summary: "Self-hosted fleet visibility, diagnostics, and approval-driven worker maintenance.",
    features: [
      {
        name: "Fleet, cluster, node, and workload visibility",
        status: "Implemented",
      },
      {
        name: "Signed campaigns and independent approvals",
        status: "Implemented",
      },
      {
        name: "PDB-safe worker drain and recovery",
        status: "Implemented",
      },
      {
        name: "Self-hosted Helm & Kustomize hub",
        status: "Documented",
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
    summary: "Delegated governance and multi-site administration for distributed organizations.",
    features: [
      {
        name: "Enterprise identity and delegated roles",
        status: "In development",
      },
      { name: "Multi-site governance and guardrails", status: "Planned" },
      { name: "Reusable policy and campaign templates", status: "Planned" },
      { name: "Advanced reporting and integrations", status: "Planned" },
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
        description="Self-hosted Community foundations paired with a planned Enterprise governance tier—with operational safety shared across both."
        actions={
          <>
            <Link className="button button-primary" href="#community">
              Compare editions <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="#shared-safety">
              Shared safety rule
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
                <small>Self-hosted foundation</small>
              </span>
            </div>
            <div className="edition-system-branch enterprise">
              <span className="edition-system-code">EE</span>
              <span>
                <b>Enterprise</b>
                <small>Delegated governance</small>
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
              <Eyebrow>CAPABILITY LINEUP</Eyebrow>
              <h2>What exists today vs. what is planned.</h2>
            </div>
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
                      Public repository · release candidate in prep
                    </span>
                    <a className="edition-repository-link" href={communityRepoUrl}>
                      Browse Community repository <ArrowRight size={14} />
                    </a>
                  </>
                ) : (
                  <>
                    <span className="edition-product-state">
                      Early access · not yet generally available
                    </span>
                    <Link className="button button-secondary" href="/contact">
                      Request Enterprise Evaluation <ArrowRight size={14} />
                    </Link>
                  </>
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
              <p>Licensing never weakens local safeguards or strands an active operation.</p>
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
            <span className="edition-status-eyebrow">RELEASE STATUS</span>
            <p>
              No pricing, trial, software license, Community release, or orderable Enterprise
              package is published.
            </p>
          </div>
          <Link href="/roadmap" aria-label="View Kordex roadmap">
            Roadmap <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
