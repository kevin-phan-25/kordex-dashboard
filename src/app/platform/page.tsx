import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero, CapabilityGrid, SectionHeading, CallToAction } from "@/components/marketing";
import { WorkflowTimeline } from "@/components/visuals";

export const metadata = {
  title: "Platform overview",
  description:
    "Coordinate Kubernetes fleet inventory and maintenance with signed campaigns, local safety vetoes, and verifiable outcomes.",
  alternates: { canonical: "/platform" },
  openGraph: { url: "/platform" },
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="THE PLATFORM"
        title="Coordinate infrastructure maintenance with local safety in the loop."
        description="Fleet visibility, signed approvals, local operator enforcement, and auditable recovery in one self-hosted control plane."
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
            title="From fleet visibility to verified recovery."
            description="Every stage runs on live evidence and leaves a signed audit record."
          />
          <WorkflowTimeline />
          <CapabilityGrid />
        </div>
      </section>
      <section className="platform-boundary section-pad">
        <div className="shell boundary-grid">
          <div>
            <span className="eyebrow-text">CURRENT STATUS</span>
            <h2>Clear capability boundaries.</h2>
            <p>
              Fleet inventory, signed campaigns, and constrained worker drain/recovery are
              implemented. Upgrade execution remains disabled by default and is not
              production-qualified.
            </p>
            <Link className="text-link" href="/roadmap">
              View maturity record
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="boundary-status">
            <div>
              <span className="status-pip green" />
              IMPLEMENTED
            </div>
            <p>Inventory · workloads · signed campaigns · PDB-safe worker drain</p>
            <div>
              <span className="status-pip amber" />
              LAB DEMONSTRATED · NOT QUALIFIED
            </div>
            <p>
              One Debian 13 package/reboot/recovery lab demo; M3 remains NOT COMPLETE with 0/22 rows
              accepted.
            </p>
            <div>
              <span className="status-pip amber" />
              GKE QUALIFICATION PENDING
            </div>
            <p>
              Provider node-pool version upgrades are implemented but disabled by default; their
              qualification follows M3.
            </p>
            <div>
              <span className="status-pip gray" />
              PLANNED
            </div>
            <p>EKS, AKS, and additional OS adapters</p>
          </div>
        </div>
      </section>
      <CallToAction
        title="Evaluate KORDEX on your infrastructure."
        body="Walk through the sample workflow or talk with the team about your environment."
        secondaryHref="/product-tour"
        secondaryLabel="Explore product tour"
      />
    </>
  );
}
