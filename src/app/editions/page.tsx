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

export const metadata = {
  title: "Community and Enterprise editions",
  description:
    "A proposed free Community Edition and commercial Enterprise Edition, built on one Kordex core with safety shared across both.",
  alternates: { canonical: "/editions" },
  openGraph: { url: "/editions" },
};

const editions = [
  {
    id: "community",
    code: "CE",
    name: "Community",
    label: "INTENDED FREE",
    icon: Boxes,
    summary: "A capable, self-managed foundation for infrastructure lifecycle operations.",
    features: [
      "Fleet inventory and core workflows",
      "Kubernetes and Linux operations, where qualified",
      "CLI, API, Operations Console, and self-hosted deployment",
      "No arbitrary node or cluster cap proposed",
    ],
    tone: "community",
  },
  {
    id: "enterprise",
    code: "EE",
    name: "Enterprise",
    label: "COMMERCIAL DIRECTION",
    icon: Building2,
    summary: "More coordination and control for complex, distributed organizations.",
    features: [
      "Fleet-wide campaigns and maintenance waves",
      "Delegated governance and enterprise identity",
      "ITSM, SIEM, and ecosystem integrations",
      "Advanced reporting and release channels",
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
        title="One core. Two editions."
        description="Community stays useful on its own. Enterprise adds fleet scale and governance. Operational safety stays shared."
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
              <span /> NOT SHIPPED
            </span>
          </div>
          <div className="edition-system-map">
            <div className="edition-system-branch">
              <span className="edition-system-code">CE</span>
              <span>
                <b>Community</b>
                <small>Core operations</small>
              </span>
            </div>
            <div className="edition-system-branch enterprise">
              <span className="edition-system-code">EE</span>
              <span>
                <b>Enterprise</b>
                <small>Fleet + governance</small>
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
                <small>Orchestration · safety · recovery</small>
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
              <Eyebrow>CHOOSE YOUR OPERATING MODEL</Eyebrow>
              <h2>Built for your scale.</h2>
            </div>
            <p>Differentiate on coordination and governance—not on safety.</p>
          </div>
          <div className="edition-lineup">
            {editions.map(({ id, code, name, label, icon: Icon, summary, features, tone }) => (
              <article className={`edition-product-card ${tone}`} id={id} key={id}>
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
                <ul>
                  {features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <span className="edition-product-state">PROPOSED BOUNDARY</span>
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
              This is a product proposal—not separate builds, pricing, or license enforcement. M3
              remains NOT COMPLETE, with 0/22 real-host qualification scenarios accepted.
            </p>
            <span className="edition-status-detail">
              No pricing, trial, or orderable Enterprise package is published. Software license
              terms are not finalized.
            </span>
          </div>
          <Link href="/roadmap" aria-label="View Kordex roadmap">
            Roadmap <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <CallToAction
        title="One platform for infrastructure under control."
        body="Explore the architecture or talk with the Kordex team about the product direction."
        primaryHref="/architecture"
        primaryLabel="Explore architecture"
        secondaryHref="/contact"
        secondaryLabel="Contact the team"
      />
    </>
  );
}
