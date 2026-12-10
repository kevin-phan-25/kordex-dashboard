import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleAlert, Network, Server, WifiOff } from "lucide-react";
import { Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";

export const metadata = {
  title: "Deployment options",
  description:
    "Self-hosted Helm and Kustomize hub deployments, outbound private-network agents, and signed offline bundles.",
  alternates: { canonical: "/deploy" },
  openGraph: { url: "/deploy" },
};

const deploymentPaths = [
  {
    icon: Server,
    title: "Self-managed hub",
    status: "HELM & KUSTOMIZE",
    body: "Deploy the API, scheduler, PostgreSQL, and console in your own Kubernetes cluster with digest-pinned images.",
    limit: "Site TLS, OIDC, backups, and HA require local validation.",
  },
  {
    icon: Network,
    title: "Private network",
    status: "OUTBOUND AGENTS",
    body: "Cluster agents initiate outbound HTTPS connections—no inbound route from the hub and no cloud API dependency.",
    limit: "DNS, PKI, ingress, and network policies remain site-owned.",
  },
  {
    icon: WifiOff,
    title: "Offline & air-gapped",
    status: "SIGNED BUNDLES",
    body: "Signed OCI image and artifact bundle workflows support controlled transfer into restricted environments.",
    limit: "Disconnected clusters cannot report live state; offline upgrade qualification is open.",
  },
];

const publicGuides = [
  {
    label: "Kustomize hub & spoke guide",
    href: "https://github.com/kevin-phan-25/kordex/blob/main/deployments/kustomize/README.md",
  },
  {
    label: "Private & offline deployment guide",
    href: "https://github.com/kevin-phan-25/kordex/blob/main/docs/air-gapped-deployment.md",
  },
  {
    label: "All deployment manifests",
    href: "https://github.com/kevin-phan-25/kordex/tree/main/deployments",
  },
];

export default function DeployPage() {
  return (
    <>
      <PageHero
        eyebrow="DEPLOY KORDEX"
        title="Run the coordination plane in your environment."
        description="Self-hosted hub, outbound-only cluster agents, and guided Helm or Kustomize enrollment."
        actions={
          <>
            <Link className="button button-primary" href="/docs">
              Deployment docs <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="/architecture#deployment">
              Deployment architecture
            </Link>
          </>
        }
      />
      <SiteMediaSlot slot="deployment-illustration" className="shell site-media-secondary" />

      <section className="section-pad deploy-options-section">
        <div className="shell">
          <SectionHeading eyebrow="DEPLOYMENT MODELS" title="Built for the network you operate." />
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
            <Eyebrow>OPERATOR RESPONSIBILITIES</Eyebrow>
            <h2>You own your environment and credentials.</h2>
            <p>
              KORDEX runs inside your infrastructure without telemetry or SaaS lock-in. Plan these
              four operational inputs before deploying:
            </p>
          </div>
          <ul>
            <li>Kubernetes cluster &amp; PostgreSQL for the hub</li>
            <li>OIDC provider, TLS certificates, DNS, and ingress</li>
            <li>Outbound HTTPS path from agents to the hub</li>
            <li>Backup, retention, and recovery procedures</li>
          </ul>
        </div>
      </section>

      <section className="section-pad deploy-guides-section">
        <div className="shell">
          <SectionHeading eyebrow="SOURCE GUIDES" title="Inspect the deployment manifests." />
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
          Community release artifacts are in verification and not yet published for download. Track
          status on the <Link href="/roadmap">Roadmap</Link>.
        </p>
      </div>
    </>
  );
}
