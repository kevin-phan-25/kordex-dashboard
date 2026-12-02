import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero, CapabilityGrid, SectionHeading, CallToAction } from "@/components/marketing";
import { WorkflowTimeline } from "@/components/visuals";

export const metadata = {
  title: "Platform overview",
  description:
    "Explore the Kordex infrastructure lifecycle orchestration platform: fleet inventory, campaigns, local safety, and operational evidence.",
  alternates: { canonical: "/platform" },
  openGraph: { url: "/platform" },
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="THE PLATFORM"
        title="A coordinated control plane for infrastructure lifecycle operations."
        description="Kordex brings inventory, operational planning, authorization, controlled execution, and outcome visibility together—while keeping local safety enforcement close to infrastructure."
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
            title="An operational lifecycle with explicit boundaries."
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
              drain/recovery are implemented. M3 is NOT COMPLETE: 11 real-host scenarios are
              required on Debian 13 Trixie at an approved exact point release (current handoff:
              13.8) and 11 on genuine RHEL 9.8+ at an approved exact image/minor. All 22 rows remain
              NOT RUN, 0/22 are accepted, and host/provider upgrade gates remain off.
            </p>
            <Link className="text-link" href="/roadmap">
              See the maturity matrix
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
            <p>Host package/reboot · GKE node-pool upgrade · disconnected operation</p>
            <div>
              <span className="status-pip gray" />
              PLANNED
            </div>
            <p>Broader lifecycle adapters · additional qualified targets</p>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
