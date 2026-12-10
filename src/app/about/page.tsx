import Link from "next/link";
import { ArrowRight, Eye, LockKeyhole, ShieldCheck, Workflow } from "lucide-react";
import { Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";

export const metadata = {
  title: "About Kordex",
  description:
    "KORDEX — Kubernetes Orchestrated Reliable Delegation with Enforced eXecution. Vendor-neutral fleet orchestration with independent local safety.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const principles = [
  {
    icon: Workflow,
    title: "Operational discipline",
    body: "Every change gets an explicit target list, independent approval, and an auditable outcome.",
  },
  {
    icon: ShieldCheck,
    title: "Automation with guardrails",
    body: "Central orchestration speeds up coordination while local operators keep final veto power.",
  },
  {
    icon: LockKeyhole,
    title: "Security by boundary",
    body: "Separate human OIDC roles, Ed25519 agent keys, and in-cluster Kubernetes RBAC.",
  },
  {
    icon: Eye,
    title: "Evidence over claims",
    body: "A feature is qualified only when real-world failure and recovery scenarios pass.",
  },
];

const acronymPrinciples = [
  ["K", "Kubernetes", "Unified cluster, node, and workload context across your fleet."],
  ["O", "Orchestrated", "Explicit campaign plans with concurrency caps and policy binding."],
  ["R", "Reliable", "Pre-flight safety checks and verified recovery checkpoints."],
  ["D", "Delegation", "Signed, bounded work sent to outbound agents—no hub kubeconfigs."],
  ["E", "Enforced", "In-cluster operator veto that central approval cannot override."],
  ["X", "eXecution", "Controlled, audited maintenance tied directly to its approval."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT KORDEX"
        title="Infrastructure flexibility, without giving up safety."
        description="Vendor-neutral fleet coordination built around signed delegation and independent local enforcement."
      />
      <SiteMediaSlot slot="about-banner" className="shell site-media-secondary" />
      <section className="about-statement">
        <div className="shell about-statement-inner">
          <span>THE NAME IS THE ARCHITECTURE</span>
          <p className="about-kordex-wordmark" aria-label="KORDEX">
            KORDE<span>X</span>
          </p>
          <h2 aria-label="Kubernetes Orchestrated Reliable Delegation with Enforced eXecution">
            Kubernetes Orchestrated Reliable Delegation with Enforced e
            <span className="brand-x">X</span>ecution
          </h2>
          <p>
            Upgrade infrastructure. Not your risk. Teams shouldn&apos;t have to trade vendor
            independence or speed for operational safety.
          </p>
        </div>
      </section>
      <section className="about-acronym-section" aria-labelledby="about-acronym-title">
        <div className="shell">
          <div className="about-acronym-heading">
            <span className="section-kicker">SIX LETTERS, SIX RESPONSIBILITIES</span>
            <h2 id="about-acronym-title">How each letter maps to the system.</h2>
          </div>
          <ol className="about-acronym-grid">
            {acronymPrinciples.map(([letter, word, detail]) => (
              <li key={letter} className={letter === "X" ? "is-x" : undefined}>
                <span>{letter}</span>
                <div>
                  <h3>{word}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="ENGINEERING PRINCIPLES"
            title="Guardrails are part of the product."
          />
          <div className="principles-grid">
            {principles.map(({ icon: Icon, title, body }) => (
              <article key={title}>
                <span className="principle-icon">
                  <Icon size={19} />
                </span>
                <h2>{title}</h2>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="about-qualification">
        <div className="shell">
          <div>
            <Eyebrow>PRODUCT MATURITY</Eyebrow>
            <h2>Confidence comes from evidence.</h2>
            <p>
              Inventory, signed campaigns, and constrained worker drain/recovery are implemented.
              Host and provider upgrade paths remain opt-in and gated pending M3 qualification.
            </p>
          </div>
          <Link className="button button-secondary" href="/roadmap">
            View roadmap &amp; status
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
