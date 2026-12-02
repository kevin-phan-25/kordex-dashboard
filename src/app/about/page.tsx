import Link from "next/link";
import { ArrowRight, Eye, LockKeyhole, ShieldCheck, Workflow } from "lucide-react";
import { CallToAction, Eyebrow, PageHero, SectionHeading } from "@/components/marketing";

export const metadata = {
  title: "About Kordex",
  description:
    "The Kordex vision: infrastructure operations that are coordinated, controlled, observable, and accountable.",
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
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT KORDEX"
        title="Infrastructure operations should be coordinated, controlled, observable, and accountable."
        description="Kordex is being built around the operational discipline infrastructure teams need when changes affect shared, distributed systems."
      />
      <section className="about-statement">
        <div className="shell about-statement-inner">
          <span>THE KORDEX PRINCIPLE</span>
          <h2>
            Make the plan visible.
            <br />
            <em>Keep safety enforceable.</em>
            <br />
            Record what happened.
          </h2>
          <p>
            Infrastructure teams need automation that respects the authority of the systems and
            people responsible for them.
          </p>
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
            {principles.map(({ icon: Icon, title, body }, index) => (
              <article key={title}>
                <span className="principle-icon">
                  <Icon size={19} />
                </span>
                <span className="principle-number">0{index + 1}</span>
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
              Current Kordex implementation supports fleet inventory, signed approval-driven
              campaigns, and constrained stateless-worker drain/recovery. M3 is NOT COMPLETE: 11
              real-host scenarios are required on Debian 13 Trixie at an approved exact point
              release (current handoff: 13.8) and 11 on genuine RHEL 9.8+ at an approved exact
              image/minor. All 22 rows remain NOT RUN, 0/22 are accepted, and host/provider upgrade
              gates remain off.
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
        primaryHref="/architecture"
        primaryLabel="Explore architecture"
        secondaryHref="/contact"
        secondaryLabel="Contact the Kordex team"
      />
    </>
  );
}
