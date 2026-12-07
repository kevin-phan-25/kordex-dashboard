import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleAlert, Network, Server, WifiOff } from "lucide-react";
import { CallToAction, Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";

export const metadata = {
  title: "Deployment options",
  description:
    "Review documented Kordex self-managed, private-network, and offline deployment paths with their current validation limits.",
  alternates: { canonical: "/deploy" },
  openGraph: { url: "/deploy" },
};

const deploymentPaths = [
  {
    icon: Server,
    title: "Self-managed",
    status: "PACKAGING DOCUMENTED",
    body: "Helm and Kustomize paths describe a customer-operated hub with cluster agents and operators in the managed environment.",
    limit:
      "Customer deployment, production authentication, backup/restore, and network enforcement are not production-qualified.",
  },
  {
    icon: Network,
    title: "Private network",
    status: "SITE VALIDATION REQUIRED",
    body: "Agents initiate their management connection outbound to the customer-operated control plane. The core does not require cloud-provider APIs.",
    limit:
      "DNS, certificates, PKI, routing, ingress, and network policy must be reviewed and validated at each site.",
  },
  {
    icon: WifiOff,
    title: "Offline and air-gapped paths",
    status: "DOCUMENTED WITH LIMITS",
    body: "The public repository documents offline image and artifact packaging procedures for controlled operator transfer.",
    limit:
      "A fully disconnected cluster cannot send fresh inventory or receive central commands. End-to-end offline installation and upgrade qualification remains open.",
  },
];

const publicGuides = [
  {
    label: "Self-managed deployment overview",
    href: "https://github.com/kevin-phan-25/kordex/blob/main/deployments/kustomize/README.md",
  },
  {
    label: "Private and offline deployment guide",
    href: "https://github.com/kevin-phan-25/kordex/blob/main/docs/air-gapped-deployment.md",
  },
  {
    label: "Deployment documentation index",
    href: "https://github.com/kevin-phan-25/kordex/tree/main/deployments",
  },
];

export default function DeployPage() {
  return (
    <>
      <PageHero
        eyebrow="DEPLOY KORDEX"
        title="Run the coordination plane in your environment."
        description="Kordex is designed around a self-managed hub and outbound cluster connections. Deployment packaging and architecture are documented; customer production readiness and disconnected operation still require validation."
        actions={
          <>
            <Link className="button button-primary" href="/docs">
              Read deployment documentation <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="/architecture#deployment">
              View deployment architecture
            </Link>
          </>
        }
      />
      <SiteMediaSlot slot="deployment-illustration" className="shell site-media-secondary" />

      <section className="section-pad deploy-options-section">
        <div className="shell">
          <SectionHeading
            eyebrow="DOCUMENTED PATHS"
            title="Choose the environment you need to evaluate."
            description="These options describe deployment intent and public procedures, not a claim that every target configuration is qualified."
          />
          <div className="deploy-options-grid">
            {deploymentPaths.map(({ icon: Icon, title, status, body, limit }) => (
              <article key={title}>
                <span className="deploy-option-icon">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="deploy-option-status">{status}</span>
                <h2>{title}</h2>
                <p>{body}</p>
                <div className="deploy-option-limit">
                  <CircleAlert size={15} aria-hidden="true" />
                  <span>{limit}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="deploy-prerequisites">
        <div className="shell deploy-prerequisites-inner">
          <div>
            <Eyebrow>BEFORE AN EVALUATION</Eyebrow>
            <h2>Plan identity, network, and recovery responsibilities up front.</h2>
            <p>
              The customer owns the deployment environment, TLS termination, identity-provider
              configuration, database operations, backups, and site network policy. Keep credentials
              and cluster configuration out of the public website and evaluation form.
            </p>
          </div>
          <ul>
            <li>Customer-managed control plane and persistent state</li>
            <li>Reviewed OIDC, certificates, DNS, and ingress configuration</li>
            <li>Outbound agent connectivity and local operator permissions</li>
            <li>Recovery, backup, retention, and maintenance ownership</li>
          </ul>
        </div>
      </section>

      <section className="section-pad deploy-guides-section">
        <div className="shell">
          <SectionHeading
            eyebrow="PUBLIC TECHNICAL GUIDES"
            title="Read the source procedures before planning a deployment."
          />
          <ul>
            {publicGuides.map(({ label, href }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="shell deploy-release-note">
        <CircleAlert size={18} aria-hidden="true" />
        <p>
          Community release preparation is not a published release. No download button is shown
          until an actual public release is available.
        </p>
      </div>

      <CallToAction
        title="Review a deployment path with the Kordex team."
        body="Share your environment at a high level. Do not send credentials, cluster configuration, or sensitive infrastructure data."
      />
    </>
  );
}
