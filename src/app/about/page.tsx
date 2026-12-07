import Link from "next/link";
import { ArrowRight, Eye, LockKeyhole, ShieldCheck, Workflow } from "lucide-react";
import { CallToAction, Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { SiteMediaSlot } from "@/components/site-media";

export const metadata = {
  title: "About Kordex",
  description:
    "KORDEX means Kubernetes Orchestrated Reliable Delegation with Enforced eXecution. Kordex is a vendor-neutral infrastructure lifecycle and fleet orchestration platform.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};
const principles = [
  {
    icon: Workflow,
    title: "Operational discipline",
    body: "Routine work deserves a clear plan, visible authorization, controlled sequencing, and a record of the outcome.",
  },
  {
    icon: ShieldCheck,
    title: "Automation with guardrails",
    body: "Coordination should make operations repeatable while local systems keep the authority to stop unsafe work.",
  },
  {
    icon: LockKeyhole,
    title: "Security-first engineering",
    body: "Identity, authorization, trust boundaries, and recovery behavior belong in the design—not just a final checklist.",
  },
  {
    icon: Eye,
    title: "Transparent qualification",
    body: "A feature is not production-ready because an interface exists. Qualification must reflect evidence from realistic failure conditions.",
  },
];
const acronymPrinciples = [
  [
    "K",
    "Kubernetes",
    "Coordinate supported cluster maintenance with current node and workload context.",
  ],
  [
    "O",
    "Orchestrated",
    "Plan explicit targets and follow the work from a central management plane.",
  ],
  ["R", "Reliable", "Check safety conditions before action and inspect the reported recovery."],
  [
    "D",
    "Delegation",
    "Carry bounded, signed authorization to the system responsible for execution.",
  ],
  ["E", "Enforced", "Keep the local operator's independent veto in force."],
  ["X", "eXecution", "Perform supported operations and tie outcomes to the reviewed plan."],
];
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT KORDEX"
        title="Infrastructure flexibility, without giving up safety."
        description="KORDEX is a vendor-neutral infrastructure lifecycle and fleet orchestration platform designed around independent local safety and auditable maintenance."
      />
      <SiteMediaSlot slot="about-banner" className="shell site-media-secondary" />
      <section className="about-statement">
        <div className="shell about-statement-inner">
          <span>THE KORDEX NAME · THE ENGINEERING PHILOSOPHY</span>
          <p className="about-kordex-wordmark" aria-label="KORDEX">
            KORDE<span>X</span>
          </p>
          <h2 aria-label="Kubernetes Orchestrated Reliable Delegation with Enforced eXecution">
            Kubernetes Orchestrated Reliable Delegation with Enforced e
            <span className="brand-x">X</span>ecution
          </h2>
          <p>
            Upgrade infrastructure. Not your risk. Infrastructure teams should not have to choose
            between operational flexibility, vendor independence, and maintenance safety. KORDEX
            coordinates approved work while local systems retain authority to reject unsafe action.
          </p>
        </div>
      </section>
      <section className="about-acronym-section" aria-labelledby="about-acronym-title">
        <div className="shell">
          <div className="about-acronym-heading">
            <span className="section-kicker">SIX PRINCIPLES, MADE OPERATIONAL</span>
            <h2 id="about-acronym-title">Every letter points to a system responsibility.</h2>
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
            description="These principles shape how Kordex represents capabilities, authorizes operations, and reports outcomes."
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
            <Eyebrow>HONEST PRODUCT MATURITY</Eyebrow>
            <h2>Confidence comes from evidence, not labels.</h2>
            <p>
              Kordex supports fleet inventory, signed approval-driven campaigns, and constrained
              stateless-worker drain/recovery. Host package and provider upgrade paths remain
              opt-in, disabled by default, and not production-qualified. The public roadmap links to
              the current M3 requirements and evidence status.
            </p>
          </div>
          <Link className="button button-secondary" href="/roadmap">
            Review the maturity record
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
      <CallToAction
        title="Start with a technical conversation."
        body="Discuss an evaluation, deployment model, or the implementation evidence behind Kordex."
        primaryHref="/contact"
        primaryLabel="Request evaluation"
        secondaryHref="/editions#community"
        secondaryLabel="Explore Community"
      />
    </>
  );
}
