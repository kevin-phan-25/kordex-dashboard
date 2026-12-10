import Link from "next/link";
import {
  ArrowRight,
  Check,
  CircleAlert,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  Network,
  ShieldCheck,
} from "lucide-react";
import { Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";

export const metadata = {
  title: "Security",
  description:
    "OIDC authentication, organization RBAC, Ed25519 agent identity, verifiable audit exports, and local safety vetoes.",
  alternates: { canonical: "/security" },
  openGraph: { url: "/security" },
};

const controls = [
  {
    status: "IMPLEMENTED",
    icon: KeyRound,
    title: "OIDC user authentication",
    body: "Authorization-code flow with PKCE, encrypted HTTP-only cookies, ID-token and opt-in RFC 9068 JWT modes, and token revocation.",
  },
  {
    status: "IMPLEMENTED",
    icon: LockKeyhole,
    title: "Organization-scoped RBAC",
    body: "API-enforced viewer, operator, approver, and administrator roles. Unknown roles fail closed; creators cannot approve their own campaigns.",
  },
  {
    status: "IMPLEMENTED",
    icon: Fingerprint,
    title: "Ed25519 agent identity",
    body: "Single-use 10-minute enrollment tokens exchange for durable Ed25519 keys signing every outbound HTTPS request.",
  },
  {
    status: "IMPLEMENTED",
    icon: ShieldCheck,
    title: "Independent local safeguards",
    body: "In-cluster operator checks and Kubernetes RBAC remain authoritative. Missing or stale policy evidence blocks admission.",
  },
  {
    status: "IMPLEMENTED",
    icon: Fingerprint,
    title: "Verifiable audit & trust tooling",
    body: "Append-only audit chains, signed tenant exports (kordex-audit-verify), and standalone trust-state/witness verifier services.",
  },
  {
    status: "IN QUALIFICATION",
    icon: Network,
    title: "Private transport & host upgrades",
    body: "Optional mTLS relay and host/provider upgrade executors are gated off by default pending site validation and M3 qualification.",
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
        title="Security boundaries you can inspect."
        description="Separate identities, API-enforced authorization, signed delegation, and an in-cluster safety veto."
      />
      <SiteMediaSlot slot="security-illustration" className="shell site-media-secondary" />
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="SECURITY CONTROLS"
            title="Clear enforcement points, no claimed certifications."
          />
          <div className="security-cards">
            {controls.map(({ status, icon: Icon, title, body }) => (
              <article className="security-card" key={title}>
                <div className="security-card-top">
                  <span className="security-card-icon">
                    <Icon size={18} />
                  </span>
                  <span className={`maturity-pill ${status.toLowerCase().replaceAll(" ", "-")}`}>
                    {status}
                  </span>
                </div>
                <h2>{title}</h2>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="security-boundary-section">
        <div className="shell">
          <SectionHeading
            eyebrow="TRUST BOUNDARIES"
            title="Different identities. Different enforcement points."
          />
          <div className="security-boundary-map">
            <div className="security-boundary-item">
              <KeyRound size={17} />
              <b>Human user</b>
              <small>OIDC identity</small>
              <span>API validates issuer, audience, expiry, and org role</span>
            </div>
            <div className="boundary-arrow">
              Scoped API
              <ArrowRight size={14} />
            </div>
            <div className="security-boundary-item">
              <LockKeyhole size={17} />
              <b>Management API</b>
              <small>Org RBAC &amp; audit</small>
              <span>Persists plans, approvals, and signed receipts</span>
            </div>
            <div className="boundary-arrow">
              Signed work
              <ArrowRight size={14} />
            </div>
            <div className="security-boundary-item">
              <Fingerprint size={17} />
              <b>Agent</b>
              <small>Enrolled Ed25519 key</small>
              <span>Outbound HTTPS signatures · no kubeconfig on hub</span>
            </div>
            <div className="boundary-arrow">
              Local policy
              <ArrowRight size={14} />
            </div>
            <div className="security-boundary-item">
              <ShieldCheck size={17} />
              <b>Operator</b>
              <small>Kubernetes RBAC</small>
              <span>Enforces PDB veto and recovery verification</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="shell security-limit-grid">
          <div>
            <Eyebrow>TRANSPARENT SCOPE</Eyebrow>
            <h2>Honest about what is proven vs. open.</h2>
            <p>
              KORDEX does not claim SOC 2, ISO 27001, FedRAMP, or FIPS certification. Deployment
              hardening—PKI, ingress TLS, secret custody, and external log retention—stays under
              your operational control.
            </p>
          </div>
          <div className="security-limits-list">
            <p>
              <Check size={15} />
              Encrypted HTTP-only dashboard sessions
            </p>
            <p>
              <Check size={15} />
              API-enforced separation of duties for approvals
            </p>
            <p>
              <Check size={15} />
              Separate Ed25519 machine identity per cluster
            </p>
            <p>
              <CircleAlert size={15} />
              Upgrade executors remain gated off pending M3
            </p>
          </div>
        </div>
      </section>
      <section className="shell security-evidence">
        <div>
          <Eyebrow>SOURCE DOCUMENTATION</Eyebrow>
          <h2>Inspect the security &amp; threat models.</h2>
        </div>
        <ul>
          {evidenceLinks.map(([label, href]) => (
            <li key={href}>
              <a href={href}>
                {label}
                <ArrowRight size={14} />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <div className="shell security-links">
        <Link href="/architecture">
          Architecture
          <ArrowRight size={14} />
        </Link>
        <Link href="/docs">
          Documentation
          <ArrowRight size={14} />
        </Link>
        <Link href="/roadmap">
          Roadmap &amp; maturity
          <ArrowRight size={14} />
        </Link>
      </div>
    </>
  );
}
