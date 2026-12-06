import Link from "next/link";
import { ArrowRight, Check, Search, ShieldCheck, Workflow } from "lucide-react";
import { CallToAction, Eyebrow, PageHero, SectionHeading } from "@/components/marketing";

export const metadata = {
  title: "How Kordex works",
  description:
    "See how Kordex coordinates fleet discovery, maintenance governance, local safety checks, execution, and recovery review.",
  alternates: { canonical: "/how-it-works" },
  openGraph: { url: "/how-it-works" },
};

const steps = [
  {
    icon: Search,
    title: "Discover",
    body: "Review connected clusters, nodes, workload signals, and inventory freshness before planning a change.",
    detail: "Unknown or stale evidence stays visible and cannot be treated as approval to proceed.",
  },
  {
    icon: ShieldCheck,
    title: "Govern",
    body: "Choose explicit targets, review the plan and safety blockers, and obtain a separate authorized approval.",
    detail: "Approval is tied to the reviewed campaign. It does not override the local operator.",
  },
  {
    icon: Workflow,
    title: "Execute and verify",
    body: "The local operator evaluates current conditions, permits supported work or blocks it, then reports operation and recovery state.",
    detail: "Host package and provider upgrade paths remain opt-in and not production-qualified.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="HOW KORDEX WORKS"
        title="A maintenance workflow teams can review before work begins."
        description="Kordex brings fleet context, approval, local safeguards, and operational evidence into one coordinated path. The managed environment keeps its own authority to reject unsafe work."
        actions={
          <>
            <Link className="button button-primary" href="/contact">
              Request evaluation <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="/product-tour">
              Explore the sample tour
            </Link>
          </>
        }
      />

      <section className="section-pad how-it-works-section">
        <div className="shell">
          <SectionHeading
            eyebrow="THREE STEPS"
            title="Discover. Govern. Execute and verify."
            description="Each step uses explicit targets and current evidence. No diagram or sample view is connected to live infrastructure."
          />
          <ol className="how-it-works-steps">
            {steps.map(({ icon: Icon, title, body, detail }) => (
              <li key={title}>
                <span className="how-it-works-step-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h2>{title}</h2>
                <p>{body}</p>
                <small>{detail}</small>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="how-it-works-boundary">
        <div className="shell how-it-works-boundary-inner">
          <div>
            <Eyebrow>INDEPENDENT LOCAL SAFETY</Eyebrow>
            <h2>Central authorization does not override local safety.</h2>
            <p>
              The management plane coordinates and records an approved plan. The in-cluster operator
              independently checks current conditions and retains the ability to block unsafe
              disruption.
            </p>
          </div>
          <div className="how-it-works-local-flow" aria-label="Local safety decision flow">
            <span>Approved request</span>
            <ArrowRight size={16} aria-hidden="true" />
            <span>Local evaluation</span>
            <ArrowRight size={16} aria-hidden="true" />
            <span className="how-it-works-decision">
              <Check size={14} aria-hidden="true" /> Proceed or block
            </span>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell how-it-works-links">
          <div>
            <Eyebrow>KEEP EXPLORING</Eyebrow>
            <h2>See the architecture and the illustrative product flow.</h2>
          </div>
          <Link className="text-link" href="/architecture">
            Review architecture <ArrowRight size={15} />
          </Link>
          <Link className="text-link" href="/roadmap">
            Review current maturity <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
