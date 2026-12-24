import Link from "next/link";
import { ArrowRight, Check, Search, ShieldCheck, Workflow } from "lucide-react";
import { Eyebrow, PageHero, SectionHeading } from "@/components/marketing";

export const metadata = {
  title: "How Kordex works",
  description:
    "Discover fleets, govern changes with signed approvals, and enforce local safety during execution.",
  alternates: { canonical: "/how-it-works" },
  openGraph: { url: "/how-it-works" },
};

const steps = [
  {
    icon: Search,
    title: "Discover",
    body: "Inspect connected clusters, nodes, workloads, Events, and heartbeat freshness.",
    detail: "Stale or unknown state stays visible and blocks unsafe planning.",
  },
  {
    icon: ShieldCheck,
    title: "Plan & approve",
    body: "Review explicit targets, current policy, and operation limits before a separate actor approves.",
    detail: "The management API enforces roles and approval separation.",
  },
  {
    icon: Workflow,
    title: "Execute locally",
    body: "The hub delivers signed work while the in-cluster operator checks live disruption conditions.",
    detail: "The operator can hold work even after central approval.",
  },
  {
    icon: Check,
    title: "Verify recovery",
    body: "Follow operation checkpoints and review node and workload recovery observations.",
    detail: "Blocked or unknown outcomes remain visible until uncertainty is resolved.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="HOW KORDEX WORKS"
        title="A maintenance workflow you can review before it runs."
        description="Centralized coordination meets local enforcement—so every change is explicit, signed, and verifiable."
        actions={
          <>
            <Link className="button button-primary" href="/architecture">
              Explore architecture <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="/docs">
              Read documentation
            </Link>
            <Link className="button button-secondary" href="/product-tour">
              Explore sample tour <ArrowRight size={15} />
            </Link>
          </>
        }
      />

      <section className="section-pad how-it-works-section">
        <div className="shell">
          <SectionHeading eyebrow="FOUR STAGES" title="Discover. Approve. Execute. Verify." />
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
            <Eyebrow>ENFORCED EXECUTION</Eyebrow>
            <h2>Central authorization never overrides local safety.</h2>
            <p>
              The hub delegates signed, bounded work. The in-cluster operator evaluates live cluster
              conditions and retains final veto authority.
            </p>
          </div>
          <div className="how-it-works-local-flow" aria-label="Local safety decision flow">
            <span>Approved signed work</span>
            <ArrowRight size={16} aria-hidden="true" />
            <span>Local operator check</span>
            <ArrowRight size={16} aria-hidden="true" />
            <span className="how-it-works-decision">
              <Check size={14} aria-hidden="true" /> Proceed or hold
            </span>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell how-it-works-links">
          <div>
            <Eyebrow>KEEP EXPLORING</Eyebrow>
            <h2>Inspect the architecture and qualification status.</h2>
          </div>
          <Link className="text-link" href="/architecture">
            Architecture <ArrowRight size={15} />
          </Link>
          <Link className="text-link" href="/roadmap">
            Roadmap &amp; maturity <ArrowRight size={15} />
          </Link>
          <Link className="text-link" href="/docs/maintenance-workflow">
            Maintenance workflow reference <ArrowRight size={15} />
          </Link>
          <Link className="text-link" href="/product-tour">
            View the fictional product tour <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
