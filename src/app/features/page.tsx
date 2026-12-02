import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { CapabilityCatalog } from "@/components/capability-catalog";
import { CallToAction, PageHero } from "@/components/marketing";
import { featureGroups } from "@/lib/product-catalog";

export const metadata = {
  title: "Infrastructure lifecycle features",
  description:
    "See Kordex fleet inventory, campaign orchestration, local safety, recovery, and the qualification boundaries for lifecycle operations.",
  alternates: { canonical: "/features" },
  openGraph: { url: "/features" },
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="PLATFORM CAPABILITIES"
        title="Coordinate change. Keep safety close."
        description="Kordex connects fleet context, maintenance intent, authorization, local execution, and recovery evidence. Capability status is shown alongside qualification status."
        actions={
          <Link className="button button-primary" href="/product-tour">
            Explore the simulated demo <ArrowRight size={15} />
          </Link>
        }
      />
      <section className="feature-safety-ribbon">
        <div className="shell">
          <ShieldCheck size={18} aria-hidden="true" />
          <p>
            <b>Safety is enforced in the operation path.</b> Frontend status is informative; the
            backend and local operator remain authoritative.
          </p>
          <Link href="/security">
            Security model <ArrowRight size={14} />
          </Link>
        </div>
      </section>
      <section className="section-pad catalog-page-section">
        <div className="shell">
          <div className="catalog-legend" aria-label="Capability status legend">
            <span>STATUS KEY</span>
            <span>
              <i className="implemented" /> Implemented
            </span>
            <span>
              <i className="demonstrated" /> Demonstrated
            </span>
            <span>
              <i className="in-qualification" /> In qualification
            </span>
            <span>
              <i className="unverified" /> Unverified
            </span>
            <span>
              <i className="planned" /> Planned
            </span>
            <span>
              <i className="unsupported" /> Unsupported
            </span>
          </div>
          <CapabilityCatalog groups={featureGroups} />
        </div>
      </section>
      <CallToAction
        title="See the system boundaries behind each operation."
        body="Review the architecture and the current maturity record before planning an evaluation."
        primaryHref="/architecture"
        primaryLabel="View architecture"
        secondaryHref="/roadmap"
        secondaryLabel="View development status"
      />
    </>
  );
}
