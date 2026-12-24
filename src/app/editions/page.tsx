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
import { CommercialPageHeader, QualificationNote } from "@/components/commercial-presentation";
import styles from "@/components/commercial-presentation.module.css";
import { SiteMediaSlot } from "@/components/site-media";
import { communityRepoUrl } from "@/lib/site";

export const metadata = {
  title: "Community and Enterprise editions",
  description:
    "Public Community development and a planned Enterprise direction, with operational safety shared across the product.",
  alternates: { canonical: "/editions" },
  openGraph: { url: "/editions" },
};

const editions = [
  {
    id: "community",
    name: "Community",
    label: "PUBLIC COMMUNITY DEVELOPMENT",
    summary: "Self-hosted fleet visibility, diagnostics, and approval-driven worker maintenance.",
    features: [
      { name: "Fleet, cluster, node, and workload visibility", status: "Implemented" },
      { name: "Signed campaigns and independent approvals", status: "Implemented" },
      { name: "PDB-safe worker drain and recovery", status: "Implemented" },
      { name: "Self-hosted Helm & Kustomize hub", status: "Documented" },
    ],
    availability: "Public repository · release candidate in preparation",
    tone: "community",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    label: "PLANNED COMMERCIAL DIRECTION",
    summary: "Delegated governance and multi-site administration for distributed organizations.",
    features: [
      { name: "Enterprise identity and delegated roles", status: "In development" },
      { name: "Multi-site governance and guardrails", status: "Planned" },
      { name: "Reusable policy and campaign templates", status: "Planned" },
      { name: "Advanced reporting and integrations", status: "Planned" },
    ],
    availability: "Early access · in development · not generally available",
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
      <CommercialPageHeader
        eyebrow="EDITIONS"
        title="Community development is public. Enterprise is in progress."
        description="The Community release candidate is being prepared. Enterprise remains in early access and under development, not generally available. Safety stays shared across the product."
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

      <section className={`shell ${styles.section}`} id="edition-lineup">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>AVAILABILITY AND MATURITY</p>
            <h2>What exists today, and what remains planned.</h2>
          </div>
          <p>
            Compare the current Community development state with the proposed commercial direction.
          </p>
        </div>
        <div className={styles.editionCards} aria-label="Community and Enterprise comparison">
          {editions.map(({ id, name, label, summary, features, availability, tone }) => {
            const Icon = id === "community" ? Boxes : Building2;
            return (
              <article
                className={`${styles.editionCard} ${tone === "enterprise" ? styles.enterprise : ""}`}
                id={id}
                key={id}
              >
                <div className={styles.editionCardHeader}>
                  <h2>
                    <Icon size={19} aria-hidden="true" /> {name}
                  </h2>
                  <span>{label}</span>
                </div>
                <p>{summary}</p>
                <SiteMediaSlot
                  slot={id === "community" ? "community-banner" : "enterprise-banner"}
                  className={`edition-media-slot ${styles.editionMedia}`}
                />
                <ul className={styles.editionFeatures}>
                  {features.map(({ name: feature, status }) => (
                    <li key={feature}>
                      <CircleAlert size={14} aria-hidden="true" />
                      <span>
                        <span className={styles.editionFeatureStatus}>{status}</span>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className={styles.editionAvailability}>{availability}</p>
                <div className={styles.editionAction}>
                  {id === "community" ? (
                    <a className="text-link" href={communityRepoUrl}>
                      Browse Community repository <ArrowRight size={14} />
                    </a>
                  ) : (
                    <Link className="button button-secondary" href="/contact">
                      Request Enterprise Evaluation <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className={`${styles.sharedSafety} ${styles.section}`} id="shared-safety">
        <div className={`shell ${styles.sharedSafetyGrid}`}>
          <div>
            <p className={styles.eyebrow}>SHARED BY DESIGN</p>
            <h2>Production safety is never a paid feature.</h2>
            <p>Licensing never weakens local safeguards or strands an active operation.</p>
          </div>
          <ul className={styles.safetyItems} aria-label="Shared safety foundation">
            {sharedFoundation.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={16} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`shell ${styles.section}`}>
        <QualificationNote label="RELEASE STATUS">
          <p>
            No pricing, trial, software license, Community release, or orderable Enterprise package
            is published.
          </p>
          <p>
            <Link className="text-link" href="/roadmap">
              Read the maturity record <ArrowRight size={14} />
            </Link>
          </p>
        </QualificationNote>
      </section>
    </>
  );
}
