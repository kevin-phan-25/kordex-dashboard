import Link from "next/link";
import { ArrowRight, CircleAlert } from "lucide-react";
import { CapabilityCatalog } from "@/components/capability-catalog";
import { CallToAction, PageHero } from "@/components/marketing";
import { integrationGroups } from "@/lib/product-catalog";

export const metadata = {
  title: "Infrastructure integrations and compatibility",
  description:
    "Review Kordex Kubernetes, Linux, provider, and storage integration status. Registry presence is not qualification or authorization to execute maintenance.",
  alternates: { canonical: "/integrations" },
  openGraph: { url: "/integrations" },
};

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        eyebrow="INTEGRATIONS & COMPATIBILITY"
        title="Vendor-neutral by design. Evidence-led by default."
        description="Kordex is built around provider-neutral contracts. Each distribution and operation still needs its own implementation and qualification evidence."
        actions={
          <Link className="button button-primary" href="/roadmap">
            View qualification status <ArrowRight size={15} />
          </Link>
        }
      />
      <section className="integration-warning">
        <div className="shell">
          <CircleAlert size={18} aria-hidden="true" />
          <p>
            <b>No Kubernetes distribution is currently qualified.</b> Compatibility registry entries
            are advisory and do not authorize operations. Linux host and GKE upgrade paths remain
            opt-in, disabled by default, and unqualified.
          </p>
        </div>
      </section>
      <section className="section-pad catalog-page-section">
        <div className="shell">
          <div className="catalog-legend" aria-label="Integration status legend">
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
          <CapabilityCatalog groups={integrationGroups} />
          <div className="integration-source-note">
            <span>QUALIFICATION RECORD</span>
            <p>
              M3 requires eleven real-host scenarios on Debian 13 and eleven on genuine RHEL 9.8 or
              later. All 22 remain NOT RUN; 0/22 are accepted. Ubuntu is supplemental only.
            </p>
            <Link href="/docs">
              Read product documentation <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
      <CallToAction
        title="Need a target that is not listed?"
        body="Review the implementation boundaries and discuss an evaluation against the current evidence."
        primaryHref="/architecture"
        primaryLabel="Review architecture"
        secondaryHref="/contact"
        secondaryLabel="Contact Kordex"
      />
    </>
  );
}
