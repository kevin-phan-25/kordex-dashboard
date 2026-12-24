import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteMediaSlot } from "@/components/site-media";
import { HomeArchitectureDiagram } from "@/components/home-architecture";
import { communityDiscussionsUrl, communityGettingStartedUrl } from "@/lib/site";
import { getPublishedMediaAsset } from "@/lib/studio/local-store";
import styles from "./home-page.module.css";

const homeShareTitle = "KORDEX | Upgrade infrastructure. Not your risk.";
const homeDescription =
  "KORDEX coordinates Kubernetes maintenance across self-hosted fleets with shared inventory, workload visibility, signed campaigns, local operator safety checks, and recovery verification.";

export async function generateMetadata(): Promise<Metadata> {
  const social = await getPublishedMediaAsset("social-sharing");
  const shareImage = social ? `/api/media/${social.id}` : "/images/brand/kordex-social.webp";
  return {
    title: homeShareTitle,
    description: homeDescription,
    alternates: { canonical: "/" },
    openGraph: {
      url: "/",
      title: homeShareTitle,
      description: homeDescription,
      images: [
        {
          url: shareImage,
          width: social?.width ?? 1200,
          height: social?.height ?? 630,
          alt: social?.alt || "KORDEX — Upgrade infrastructure. Not your risk.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: homeShareTitle,
      description: homeDescription,
      images: [shareImage],
    },
  };
}

const capabilities = [
  "Fleet inventory",
  "Workload visibility",
  "Signed maintenance campaigns",
  "Constrained worker drain and recovery",
];

const maintenanceSteps = [
  {
    number: "01",
    title: "See fleet state",
    description: "Review cluster inventory, workload signals, and readiness before planning work.",
  },
  {
    number: "02",
    title: "Review a plan",
    description: "Scope a signed maintenance campaign and record approval before delegation.",
  },
  {
    number: "03",
    title: "Enforce locally",
    description: "The in-cluster operator rechecks live conditions and can hold unsafe work.",
  },
  {
    number: "04",
    title: "Verify recovery",
    description: "Review operation status and recovery checks before proceeding to more work.",
  },
];

export default function HomePage() {
  return (
    <div className={styles.homePage}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>
                <span aria-hidden="true" /> Vendor-neutral Kubernetes fleet operations
              </p>
              <h1 id="home-title">
                Coordinate fleet maintenance.
                <span> Keep safety local.</span>
              </h1>
              <p className={styles.intro}>
                KORDEX gives platform teams a self-hosted view of cluster inventory, workload
                readiness, and reviewed maintenance. Each cluster&apos;s local operator checks
                conditions and can hold unsafe work.
              </p>

              <div className={styles.capabilitySummary}>
                <h2>Implemented capabilities</h2>
                <ul aria-label="Implemented capabilities">
                  {capabilities.map((capability) => (
                    <li key={capability}>
                      <Check size={15} aria-hidden="true" /> {capability}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.actions}>
                <Link className="button button-primary" href="/product-tour">
                  Explore the product tour <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link className="button button-secondary" href="/docs">
                  Read the documentation <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <p className={styles.tourNote}>
                Product tour uses fictional sample data and does not connect to live infrastructure.
              </p>
            </div>

            <div className={styles.heroVisual}>
              <SiteMediaSlot
                slot="homepage-hero"
                className={styles.ownerArtwork}
                sizes="(max-width: 800px) 100vw, 50vw"
                fallback={<HomeArchitectureDiagram />}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.workflow} aria-labelledby="workflow-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>A bounded maintenance loop</p>
              <h2 id="workflow-title">One coordinated workflow. Safety stays with each cluster.</h2>
            </div>
            <p>
              For supported worker maintenance, the hub coordinates the plan while the in-cluster
              operator makes the final local safety decision.
            </p>
          </div>

          <ol className={styles.stepList}>
            {maintenanceSteps.map(({ number, title, description }) => (
              <li key={number}>
                <span className={styles.stepNumber}>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>

          <p className={styles.qualificationNote}>
            <strong>Qualification boundary:</strong> constrained stateless-worker drain and recovery
            are implemented. Host package and GKE node-pool upgrade paths remain opt-in, disabled by
            default, and not production-qualified.
          </p>
        </div>
      </section>

      <section className={styles.availability} aria-labelledby="availability-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>Product availability</p>
              <h2 id="availability-title">The implementation is ahead of the release.</h2>
            </div>
            <p>
              Capabilities, qualification, and distribution status are separate. Here is what is in
              preparation and what remains a proposed direction.
            </p>
          </div>

          <div className={styles.editionGrid}>
            <article className={styles.editionCard}>
              <p className={styles.statusLabel}>Community · release candidate in preparation</p>
              <h3>Community</h3>
              <p>
                The Community release candidate is being prepared. No verified public download has
                been published yet.
              </p>
              <div className={styles.editionLinks}>
                <a href={communityGettingStartedUrl}>
                  Early-adopter testing guide <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a href={communityDiscussionsUrl}>
                  Community discussions <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className={styles.editionCard}>
              <p className={styles.statusLabel}>Enterprise · development direction</p>
              <h3>Enterprise direction</h3>
              <p>
                Enterprise priorities are under development. There is no generally available
                commercial package, published pricing, or announced license terms.
              </p>
              <div className={styles.editionLinks}>
                <Link href="/editions">
                  See the proposed product model <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          <p className={styles.sharedSafety}>
            Production safety is shared across editions; local safety checks are not a paid feature.
          </p>
        </div>
      </section>
    </div>
  );
}
