import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleAlert, Network, Server, WifiOff } from "lucide-react";
import { Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";
import { SourceRevisionNote } from "@/components/source-revision-note";

export const metadata = {
  title: "Deployment options",
  description:
    "Documented self-managed Kubernetes, private-network, and offline artifact paths with clear site-validation limits.",
  alternates: { canonical: "/deploy" },
  openGraph: { url: "/deploy" },
};

const deploymentPaths = [
  {
    icon: Server,
    state: "DOCUMENTED INSTALLATION",
    title: "Self-managed Kubernetes",
    body: "Helm and Kustomize manifests document the Hub, agent, and operator deployment paths. The control plane can run in infrastructure you operate.",
    boundary:
      "Customer deployment, high availability, backup restore, and production operation are not established by the manifests alone.",
  },
  {
    icon: Network,
    state: "NETWORK MODEL",
    title: "Private and hybrid networks",
    body: "Agents initiate outbound HTTPS to the configured management endpoint; the Hub does not need an inbound route to a cluster.",
    boundary:
      "DNS, TLS trust, ingress, firewall rules, CNI enforcement, and any provider identity require site-specific review.",
  },
  {
    icon: WifiOff,
    state: "ARTIFACT TOOLING DOCUMENTED",
    title: "Restricted and disconnected sites",
    body: "Signed release-bundle and offline artifact tools document how reviewed files can be transferred through a controlled process.",
    boundary:
      "A disconnected cluster cannot report live state. Disconnected host-upgrade qualification remains pending; this is not a qualified air-gapped deployment claim.",
  },
];

const prerequisites = [
  "Customer-operated Kubernetes for the Hub and PostgreSQL state",
  "OIDC issuer, DNS, ingress, and TLS certificates where authentication is enabled",
  "Protected database backups and a tested site-owned recovery process",
  "Outbound agent route, trusted certificates, and enforced network policies",
  "Secret, signing-key, and offline trust-bundle custody under site control",
];

const publicGuides = [
  {
    label: "Kustomize Hub and spoke guide",
    href: "https://github.com/kevin-phan-25/kordex/blob/main/deployments/kustomize/README.md",
  },
  {
    label: "Private and offline deployment guide",
    href: "https://github.com/kevin-phan-25/kordex/blob/main/docs/air-gapped-deployment.md",
  },
  {
    label: "Deployment manifests",
    href: "https://github.com/kevin-phan-25/kordex/tree/main/deployments",
  },
];

export default function DeployPage() {
  return (
    <>
      <PageHero
        eyebrow="DEPLOYMENT"
        title="Choose where the coordination plane runs."
        description="KORDEX documents self-managed Kubernetes and private-network deployment paths. Deployment artifacts do not establish customer production qualification or support every provider-specific upgrade."
        actions={
          <>
            <Link className="button button-primary" href="/docs/installation-overview">
              Read deployment overview <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className="button button-secondary" href="/architecture#deployment">
              Review architecture
            </Link>
          </>
        }
      />
      <SiteMediaSlot slot="deployment-illustration" className="shell site-media-secondary" />

      <section className="section-pad deploy-options-section">
        <div className="shell">
          <SectionHeading
            eyebrow="DEPLOYMENT PATHS"
            title="Separate the install path from the proof."
          />
          <div className="deploy-options-grid">
            {deploymentPaths.map(({ icon: Icon, state, title, body, boundary }) => (
              <article key={title}>
                <span className="deploy-option-icon">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="deploy-option-status">{state}</span>
                <h2>{title}</h2>
                <p>{body}</p>
                <div className="deploy-option-limit">
                  <CircleAlert size={15} aria-hidden="true" />
                  <span>{boundary}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="deploy-prerequisites">
        <div className="shell deploy-prerequisites-inner">
          <div>
            <Eyebrow>ENVIRONMENT RESPONSIBILITIES</Eyebrow>
            <h2>Operate the site controls around KORDEX.</h2>
            <p>
              These prerequisites are customer or operator responsibilities. Their presence in a
              guide does not mean a particular site has been tested.
            </p>
          </div>
          <ul>
            {prerequisites.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad provider-boundary-section">
        <div className="shell provider-boundary-inner">
          <div>
            <Eyebrow>PROVIDER QUALIFICATION</Eyebrow>
            <h2>Provider adapters are listed by their actual status.</h2>
            <p>
              Core inventory and campaign coordination do not require a cloud-provider API. The
              optional GKE node-pool upgrade path remains disabled and unqualified. EKS and AKS
              node-pool upgrades are unsupported in the public status record.
            </p>
          </div>
          <Link className="button button-secondary" href="/roadmap">
            View qualification status <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section-pad deploy-guides-section">
        <div className="shell">
          <SectionHeading
            eyebrow="AUTHORITATIVE GUIDES"
            title="Check the current source instructions."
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

      <section className="shell deploy-source-section">
        <SourceRevisionNote subject="deployment" />
        <div className="deploy-release-note">
          <CircleAlert size={18} aria-hidden="true" />
          <p>
            Community release artifacts are still in verification and are not published for
            download. Follow the <Link href="/roadmap">public roadmap</Link> for status.
          </p>
        </div>
      </section>

      <div className="shell deploy-contact-link">
        <Link className="text-link" href="/contact">
          Contact the project with a deployment question <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
