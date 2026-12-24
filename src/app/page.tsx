import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, ShieldCheck } from "lucide-react";
import { HomePrinciples, ProductAreas } from "@/components/home-sections";
import { SafetyDemo } from "@/components/safety-demo";
import { ProductScreenshotFrame } from "@/components/visuals";
import { SiteMediaSlot } from "@/components/site-media";
import { BrandFilmPlayer, KordexHubVisual, KordexSignature } from "@/components/brand-experience";
import { communityDiscussionsUrl, communityGettingStartedUrl } from "@/lib/site";
import { getPublishedMediaAsset } from "@/lib/studio/local-store";

const homeShareTitle = "KORDEX | Upgrade infrastructure. Not your risk.";
const homeDescription =
  "Kubernetes Orchestrated Reliable Delegation with Enforced eXecution. Coordinate Kubernetes maintenance with signed approvals, local operator safety vetoes, and verified recovery.";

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

export default function HomePage() {
  return (
    <>
      <section className="home-hero shell">
        <div className="home-hero-copy">
          <div className="home-hero-brand-lockup">
            <p className="home-hero-wordmark" aria-label="KORDEX">
              KORDE<span>X</span>
            </p>
            <p className="home-hero-full-acronym">
              Kubernetes Orchestrated Reliable Delegation with Enforced e
              <span className="brand-x">X</span>ecution
            </p>
          </div>
          <span className="home-hero-eyebrow">
            <i aria-hidden="true" /> VENDOR-NEUTRAL FLEET COORDINATION
          </span>
          <h1>
            Upgrade infrastructure.
            <br />
            <em>Not your risk.</em>
          </h1>
          <p>
            Coordinate Kubernetes maintenance from a self-hosted hub. Local operators enforce
            independent local safety and can veto unsafe work.
          </p>
          <div className="home-hero-actions">
            <Link className="button button-primary" href="/product-tour">
              Explore KORDEX <ArrowRight size={16} />
            </Link>
            <Link className="button button-secondary" href="/contact">
              Request Enterprise Evaluation <ArrowRight size={15} />
            </Link>
          </div>
          <div className="home-hero-secondary-links">
            <Link className="home-docs-link" href="/how-it-works">
              How it works <ArrowRight size={13} />
            </Link>
            <Link className="home-docs-link" href="/docs">
              <BookOpen size={15} /> Documentation <ArrowRight size={13} />
            </Link>
          </div>
        </div>
        <div className="home-hero-visual-stack">
          <KordexHubVisual />
          <SiteMediaSlot
            slot="homepage-hero"
            className="home-hero-owner-art"
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
      </section>

      <HomePrinciples />
      <KordexSignature />
      <ProductAreas />

      <section
        className="home-section home-console-preview"
        aria-labelledby="home-console-preview-title"
      >
        <div className="shell">
          <div className="home-section-heading">
            <span className="section-kicker">CONSOLE PREVIEW</span>
            <h2 id="home-console-preview-title">Review every campaign before it hits a node.</h2>
            <p>Cluster readiness, workload blockers, approvals, and recovery state in one place.</p>
          </div>
          <ProductScreenshotFrame />
        </div>
      </section>

      <SafetyDemo />

      <section className="brand-film-section" aria-labelledby="brand-film-title">
        <div className="shell brand-film-inner">
          <div className="brand-film-heading">
            <span className="section-kicker">KORDEX IN MOTION</span>
            <h2 id="brand-film-title">The meaning behind KORDEX.</h2>
            <p>A quick overview of centralized delegation and local enforcement.</p>
          </div>
          <BrandFilmPlayer />
        </div>
      </section>

      <section className="home-maturity">
        <div className="shell home-maturity-inner">
          <span>
            <ShieldCheck size={18} aria-hidden="true" />
          </span>
          <p>
            <b>Status:</b> Fleet inventory, workload visibility, signed campaigns, and constrained
            worker drain/recovery are implemented. Host package and GKE upgrade paths remain opt-in
            and not production-qualified.
          </p>
          <Link href="/roadmap">
            Roadmap <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <section className="home-editions">
        <div className="shell">
          <div className="home-editions-heading">
            <span className="section-kicker">EDITIONS</span>
            <h2>Self-hosted Community core. Proposed Enterprise direction.</h2>
            <p>Production safety stays shared across editions.</p>
          </div>
          <div className="home-edition-cards">
            <article id="community" className="home-edition-card community">
              <span>COMMUNITY · RELEASE CANDIDATE IN PREPARATION</span>
              <h3>Explore Community</h3>
              <p>
                Self-hosted fleet visibility, workload diagnostics, signed campaigns, and PDB-safe
                worker drains.
              </p>
              <small>
                The current release candidate is being prepared; no verified download is published
                yet.
              </small>
              <a href={communityGettingStartedUrl}>
                Early-adopter testing guide <ArrowUpRight size={15} />
              </a>
              <a href={communityDiscussionsUrl}>
                GitHub Discussions <ArrowUpRight size={15} />
              </a>
            </article>
            <article id="enterprise" className="home-edition-card enterprise">
              <span>ENTERPRISE · PLANNED DIRECTION</span>
              <h3>Enterprise direction</h3>
              <p>
                Delegated governance, multi-site administration, and advanced reporting for
                distributed organizations.
              </p>
              <small>In development — not a generally available commercial package.</small>
              <Link href="/editions#enterprise">
                View proposed edition <ArrowRight size={15} />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
