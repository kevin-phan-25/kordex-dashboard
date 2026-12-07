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
import { CallToAction, Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";

export const metadata = {
  title: "Security",
  description:
    "Review Kordex authentication, authorization, agent identity, local safety boundaries, and current qualification limits.",
  alternates: { canonical: "/security" },
  openGraph: { url: "/security" },
};
const controls = [
  {
    status: "IMPLEMENTED",
    icon: KeyRound,
    title: "OIDC user authentication",
    body: "The management API supports a configured OIDC ID-token contract and an opt-in RFC 9068 JWT access-token mode. Provider-backed login and scope mapping are not qualified.",
  },
  {
    status: "IMPLEMENTED",
    icon: LockKeyhole,
    title: "Organization-scoped authorization",
    body: "The API enforces viewer, operator, approver, and administrator roles and organization membership. Unknown roles fail closed; the UI is not the authorization boundary.",
  },
  {
    status: "IMPLEMENTED",
    icon: Fingerprint,
    title: "Agent enrollment and signed requests",
    body: "Enrollment credentials expire after ten minutes and are returned once. Enrolled agents authenticate requests with Ed25519 signatures over HTTPS.",
  },
  {
    status: "IMPLEMENTED",
    icon: ShieldCheck,
    title: "Independent execution safeguards",
    body: "Local operator checks and Kubernetes authorization remain authoritative. Missing or stale policy and capability evidence blocks admission.",
  },
  {
    status: "IMPLEMENTED",
    icon: Fingerprint,
    title: "Customer trust-state verifier tooling",
    body: "Kordex provides a customer-rooted signed-receipt verifier, compare-and-swap client contract, and synthetic conformance tests. No customer backend or durable replay-registry service has been selected or independently verified.",
  },
  {
    status: "IN DEVELOPMENT",
    icon: Network,
    title: "Private transport qualification",
    body: "Optional client-certificate transport and a constrained relay are implemented. Customer PKI, private routing, and live network-policy enforcement have not been qualified.",
  },
  {
    status: "NOT YET QUALIFIED",
    icon: CircleAlert,
    title: "Production upgrade recovery",
    body: "Host package and provider upgrade executors are not production-qualified. Their execution gates remain off by default.",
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
        description="Kordex separates user authorization, agent identity, durable coordination, and local execution safeguards. The current implementation and remaining qualification work are stated directly."
      />
      <SiteMediaSlot slot="security-illustration" className="shell site-media-secondary" />
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="IMPLEMENTATION STATUS"
            title="Controls with clear owners and evidence."
            description="Implementation status and production qualification are reported separately. No certification is claimed."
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
      <section className="shell security-qualification-details">
        <details>
          <summary>Review the host upgrade qualification boundary</summary>
          <p>
            The current M3 bar requires eleven real-host scenarios on Debian 13 Trixie at the
            current stable point release verified when the lab is provisioned, and eleven on genuine
            RHEL 9.8 or later. All canonical rows remain NOT RUN; zero are accepted. A single
            package-and-reboot lab demonstration does not qualify host upgrades or establish
            workload-drain or zero-downtime behavior.
          </p>
        </details>
      </section>
      <section className="security-boundary-section">
        <div className="shell">
          <SectionHeading
            eyebrow="TRUST BOUNDARIES"
            title="Different identities. Different enforcement points."
            description="Each boundary has its own credential, authorization check, or local control."
          />
          <div className="security-boundary-map">
            <div className="security-boundary-item">
              <KeyRound size={17} />
              <b>Human user</b>
              <small>Configured OIDC identity</small>
              <span>API validates audience, issuer, expiry, and membership</span>
            </div>
            <div className="boundary-arrow">
              Scoped request
              <ArrowRight size={14} />
            </div>
            <div className="security-boundary-item">
              <LockKeyhole size={17} />
              <b>Management API</b>
              <small>Organization role authorization</small>
              <span>Persists campaign, approval, operation, and audit state</span>
            </div>
            <div className="boundary-arrow">
              Signed operation
              <ArrowRight size={14} />
            </div>
            <div className="security-boundary-item">
              <Fingerprint size={17} />
              <b>Agent identity</b>
              <small>Enrolled Ed25519 key</small>
              <span>HTTPS request signature and bounded delivery</span>
            </div>
            <div className="boundary-arrow">
              Local policy
              <ArrowRight size={14} />
            </div>
            <div className="security-boundary-item">
              <ShieldCheck size={17} />
              <b>Operator & cluster</b>
              <small>Kubernetes API authorization</small>
              <span>Local disruption veto and recovery reconciliation</span>
            </div>
          </div>
          <div className="trust-caption">
            <CircleAlert size={14} />
            Transport certificate modes, site network policy, server-side rate limits, secret
            storage, and external immutable audit retention require deployment-specific review and
            validation.
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="shell security-limit-grid">
          <div>
            <Eyebrow>KNOWN LIMITATIONS</Eyebrow>
            <h2>Security assurance depends on deployment evidence.</h2>
            <p>
              Kordex does not claim SOC 2, ISO 27001, FedRAMP, FIPS, or other certification.
              Automated contract tests are not a substitute for provider-backed identity review,
              customer PKI validation, production deployment assessment, or recovery qualification.
            </p>
          </div>
          <div className="security-limits-list">
            <p>
              <Check size={15} />
              Encrypted HTTP-only dashboard session cookies
            </p>
            <p>
              <Check size={15} />
              API-side organization and role enforcement
            </p>
            <p>
              <Check size={15} />
              Separate machine identity for enrolled agents
            </p>
            <p>
              <CircleAlert size={15} />
              No production-qualified upgrade executor
            </p>
            <p>
              <CircleAlert size={15} />
              No live customer network enforcement evidence
            </p>
          </div>
        </div>
      </section>
      <section className="shell security-evidence">
        <div>
          <Eyebrow>PUBLIC TECHNICAL EVIDENCE</Eyebrow>
          <h2>Read the implementation boundaries.</h2>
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
          Read the architecture
          <ArrowRight size={14} />
        </Link>
        <Link href="/docs">
          Browse security documentation
          <ArrowRight size={14} />
        </Link>
        <Link href="/roadmap">
          Review product maturity
          <ArrowRight size={14} />
        </Link>
      </div>
      <CallToAction />
    </>
  );
}
