import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero, CapabilityGrid, SectionHeading, CallToAction } from "@/components/marketing";
import { WorkflowTimeline } from "@/components/visuals";

export const metadata = {
  title: "Platform overview",
  description:
    "See how Kordex coordinates fleet inventory and infrastructure maintenance with signed campaigns, local safety checks, and auditable outcomes.",
  alternates: { canonical: "/platform" },
  openGraph: { url: "/platform" },
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="THE PLATFORM"
        title="Coordinate infrastructure maintenance with local safety in the loop."
        description="Kordex brings fleet inventory, maintenance planning, independent approval, controlled execution, and outcome visibility together."
        actions={
          <>
            <Link className="button button-primary" href="/product-tour">
              Explore product tour
              <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="/architecture">
              View architecture
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="CAPABILITY MODEL"
            title="A clear path from inventory to outcome."
            description="Each stage builds on current evidence and leaves a record that teams can inspect."
          />
          <WorkflowTimeline />
          <CapabilityGrid />
        </div>
      </section>
      <section className="platform-boundary section-pad">
        <div className="shell boundary-grid">
          <div>
            <span className="eyebrow-text">CURRENT QUALIFICATION</span>
            <h2>Implemented capability and production qualification are different questions.</h2>
            <p>
              Fleet inventory, signed approval-driven campaigns, and constrained stateless-worker
              drain/recovery are implemented. M3 is NOT COMPLETE: host package and provider upgrade
              paths are not production-qualified, and their execution gates remain off. The roadmap
              links to the current real-host requirements and evidence status.
            </p>
            <Link className="text-link" href="/roadmap">
              See current maturity
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="boundary-status">
            <div>
              <span className="status-pip green" />
              IMPLEMENTED
            </div>
            <p>Inventory · campaigns · constrained Kubernetes drain/recovery</p>
            <div>
              <span className="status-pip amber" />
              IN QUALIFICATION
            </div>
            <p>Host package/reboot · GKE node-pool upgrade</p>
            <div>
              <span className="status-pip gray" />
              PLANNED
            </div>
            <p>Additional providers and qualified targets</p>
          </div>
        </div>
      </section>
      <CallToAction
        title="Evaluate the workflow against your infrastructure."
        body="Review the current capability boundaries, then discuss whether a technical evaluation fits your operating context."
        secondaryHref="/product-tour"
        secondaryLabel="Explore product tour"
      />
    </>
  );
}
