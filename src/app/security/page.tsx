import Link from "next/link";
import {
  ArrowRight,
  CircleAlert,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  Network,
  ShieldCheck,
} from "lucide-react";
import { Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";
import { SourceRevisionNote } from "@/components/source-revision-note";

export const metadata = {
  title: "Security",
  description:
    "A clear overview of KORDEX authentication, authorization, machine identity, local safeguards, and qualification limits.",
  alternates: { canonical: "/security" },
  openGraph: { url: "/security" },
};

const controls = [
  {
    status: "Implemented mechanism",
    icon: KeyRound,
    title: "User authentication and API authorization",
    body: "The dashboard uses OIDC authorization code flow with PKCE. The API validates tokens and enforces organization membership and roles on protected requests.",
    limit: "Identity-provider behavior still depends on the configured provider and deployment.",
  },
  {
    status: "Implemented mechanism",
    icon: Fingerprint,
    title: "Separate machine identity",
    body: "Enrolled agents use per-cluster Ed25519 keys to sign outbound HTTPS requests. Agent identity is separate from a browser user’s OIDC session.",
    limit:
      "Optional client-certificate transport is disabled by default and has no live customer PKI qualification.",
  },
  {
    status: "Implemented mechanism",
    icon: ShieldCheck,
    title: "Approval and local safety boundaries",
    body: "Campaign plans bind targets and approvals. The local Kubernetes operator checks current conditions and may hold work after central approval.",
    limit:
      "An approval does not override a local safety check or qualify every target and operation.",
  },
  {
    status: "Implemented mechanism · limits apply",
    icon: LockKeyhole,
    title: "Audit and recovery evidence",
    body: "Operations record checkpoints and recovery observations. Signed exports can be checked with the project verifier and a separately supplied trust bundle.",
    limit:
      "The browser checks export digest and tenant binding, not its signature. Key custody and independent immutable retention are not qualified.",
  },
];

const trustBoundaries = [
  {
    icon: KeyRound,
    title: "User",
    identity: "OIDC session",
    enforcement: "The management API checks token and organization role.",
  },
  {
    icon: Network,
    title: "Management API",
    identity: "Tenant-scoped authorization",
    enforcement: "Plans, approvals, and operations are checked and recorded centrally.",
  },
  {
    icon: Fingerprint,
    title: "Agent",
    identity: "Per-cluster Ed25519 key",
    enforcement:
      "Outbound reports use machine identity; the hub does not hold a cluster kubeconfig.",
  },
  {
    icon: ShieldCheck,
    title: "Local operator",
    identity: "Kubernetes service account",
    enforcement: "Local policy checks can hold work and verify recovery against the cluster API.",
  },
];

const evidenceLinks = [
  ["Security model", "https://github.com/kevin-phan-25/kordex/blob/main/docs/security.md"],
  ["Threat model", "https://github.com/kevin-phan-25/kordex/blob/main/docs/threat-model.md"],
  ["Agent protocol", "https://github.com/kevin-phan-25/kordex/blob/main/docs/agent-protocol.md"],
  [
    "Upgrade qualification",
    "https://github.com/kevin-phan-25/kordex/blob/main/docs/KORDEX-UPGRADE-QUALIFICATION.md",
  ],
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="SECURITY"
        title="Controls you can inspect. Limits we state clearly."
        description="KORDEX separates user and machine identities, enforces authorization in the API, and keeps local safety decisions with the cluster operator. These mechanisms do not by themselves establish production qualification."
      />
      <SiteMediaSlot slot="security-illustration" className="shell site-media-secondary" />

      <section className="section-pad security-controls-section">
        <div className="shell">
          <SectionHeading
            eyebrow="IMPLEMENTED IN THE CORE"
            title="Mechanisms and their operating boundaries."
          />
          <div className="security-cards">
            {controls.map(({ status, icon: Icon, title, body, limit }) => (
              <article className="security-card" key={title}>
                <div className="security-card-top">
                  <span className="security-card-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="maturity-pill implemented">{status}</span>
                </div>
                <h2>{title}</h2>
                <p>{body}</p>
                <p className="security-card-limit">
                  <CircleAlert size={15} aria-hidden="true" />
                  <span>{limit}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="security-boundary-section">
        <div className="shell">
          <SectionHeading
            eyebrow="IDENTITY AND ENFORCEMENT"
            title="Each boundary has a separate job."
          />
          <ol className="security-boundary-map" aria-label="KORDEX trust boundaries">
            {trustBoundaries.map(({ icon: Icon, title, identity, enforcement }, index) => (
              <li className="security-boundary-item" key={title}>
                <span className="security-boundary-index">0{index + 1}</span>
                <Icon size={18} aria-hidden="true" />
                <b>{title}</b>
                <small>{identity}</small>
                <span className="security-boundary-explanation">{enforcement}</span>
              </li>
            ))}
          </ol>
          <p className="trust-caption">
            <CircleAlert size={16} aria-hidden="true" />
            Central approval cannot bypass local operator checks. Unknown or blocked recovery is not
            presented as success.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="security-limit-grid">
            <div>
              <Eyebrow>DEPLOYMENT ASSURANCE</Eyebrow>
              <h2>Controls depend on the environment around them.</h2>
              <p>
                The customer-operated deployment owns ingress TLS, certificate and secret custody,
                database protection and recovery, network-policy enforcement, and external log
                retention. Those settings require site-specific validation.
              </p>
            </div>
            <aside
              className="security-limits-list"
              aria-label="Qualification and certification limits"
            >
              <p>
                <CircleAlert size={16} aria-hidden="true" />
                M3 real-host qualification is incomplete: 0 of 22 required rows are accepted.
              </p>
              <p>
                <CircleAlert size={16} aria-hidden="true" />
                Host package and GKE node-pool upgrade gates remain disabled and unqualified.
              </p>
              <p>KORDEX does not claim SOC 2, ISO 27001, FedRAMP, or FIPS certification.</p>
            </aside>
          </div>
          <div className="security-qualification-link">
            <Link className="text-link" href="/roadmap">
              Review current public qualification status <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="shell security-source-section">
        <SourceRevisionNote subject="security" />
        <div className="security-evidence">
          <div>
            <Eyebrow>CORE SOURCE DOCUMENTATION</Eyebrow>
            <h2>Review the implementation detail.</h2>
          </div>
          <ul>
            {evidenceLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="shell security-links">
        <Link href="/architecture">
          Architecture <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link href="/docs">
          Documentation <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link href="/contact">
          Contact the project <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
