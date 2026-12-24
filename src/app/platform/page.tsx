import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CallToAction } from "@/components/marketing";
import {
  CommercialPageHeader,
  PlatformArchitectureFigure,
} from "@/components/commercial-presentation";
import styles from "@/components/commercial-presentation.module.css";

export const metadata = {
  title: "Platform overview",
  description:
    "Understand how KORDEX provides vendor-neutral Kubernetes fleet visibility and bounded maintenance while local operators keep safety authority.",
  alternates: { canonical: "/platform" },
  openGraph: { url: "/platform" },
};

const capabilities = [
  {
    title: "See fleet state",
    description:
      "Review organization, site, cluster, node, workload signals, and the freshness of reported state.",
    href: "/platform/fleet-management",
  },
  {
    title: "Plan bounded work",
    description:
      "Bind explicit targets to fresh local policy, require independent approval, and track each phase.",
    href: "/platform/orchestration",
  },
  {
    title: "Verify the outcome",
    description:
      "Follow checkpoints, receipts, blockers, and recovery state without hiding uncertainty.",
    href: "/platform/recovery",
  },
];

const maturity = [
  {
    label: "Implemented",
    title: "Fleet visibility and constrained worker maintenance",
    description:
      "Inventory, workload signals, signed campaigns, independent approvals, and PDB-safe worker drain/recovery.",
    warning: false,
  },
  {
    label: "Lab demonstrated · not qualified",
    title: "Host package, reboot, and recovery path",
    description:
      "A bounded Debian 13 lab demonstration exists. M3 remains NOT COMPLETE, with 0/22 real-host rows accepted.",
    warning: true,
  },
  {
    label: "GKE qualification pending",
    title: "Provider node-pool version upgrades",
    description:
      "Implemented behind a disabled-by-default gate; qualification follows accepted M3 evidence.",
    warning: true,
  },
  {
    label: "Planned",
    title: "Additional providers and operating systems",
    description: "EKS, AKS, and additional OS adapters are planned.",
    warning: false,
  },
];

export default function PlatformPage() {
  return (
    <>
      <CommercialPageHeader
        eyebrow="THE KORDEX PLATFORM"
        title="A shared view of Kubernetes fleets. Maintenance with local safety."
        description="As a vendor-neutral coordination layer, KORDEX helps platform teams understand fleet state, review bounded maintenance, and follow outcomes across clusters while each local operator keeps its disruption veto."
        actions={
          <>
            <Link className="button button-primary" href="/product-tour">
              Explore the product tour <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="/docs">
              Read documentation <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <section className={`shell ${styles.section}`} aria-label="KORDEX operating model">
        <PlatformArchitectureFigure />
      </section>

      <section className={`shell ${styles.section}`} aria-labelledby="platform-capabilities">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>HOW TEAMS USE KORDEX</p>
            <h2 id="platform-capabilities">From fleet context to a verified result.</h2>
          </div>
        </div>
        <div className={styles.capabilityGrid}>
          {capabilities.map((capability, index) => (
            <article className={styles.capabilityCard} key={capability.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <Link href={capability.href}>
                Explore capability <ArrowUpRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${styles.maturitySection} ${styles.section}`}
        aria-labelledby="platform-maturity"
      >
        <div className="shell">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>QUALIFICATION BOUNDARIES</p>
              <h2 id="platform-maturity">What is implemented, demonstrated, and still pending.</h2>
            </div>
            <p>
              Compatibility signals and lab demonstrations are not production qualification. See the
              maturity record for the full evidence boundary.
            </p>
          </div>
          <div className={styles.maturityGrid}>
            {maturity.map(({ label, title, description, warning }) => (
              <article className={styles.maturityCard} key={label}>
                <span className={`${styles.maturityTag} ${warning ? styles.warning : ""}`}>
                  {label}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p className="text-link">
            <Link href="/roadmap">
              View the maturity record <ArrowRight size={15} />
            </Link>
          </p>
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
