import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, ShieldCheck } from "lucide-react";
import {
  AudienceStrip,
  BuyerOutcomes,
  Differentiators,
  HomePrinciples,
  InfrastructureRealities,
  OperatingModel,
  ProductAreas,
  ToolEcosystem,
} from "@/components/home-sections";
import { SafetyDemo } from "@/components/safety-demo";
import { ProductScreenshotFrame } from "@/components/visuals";
import { SiteMediaSlot } from "@/components/site-media";
import { BrandFilmPlayer, KordexHubVisual, KordexSignature } from "@/components/brand-experience";
import { communityDiscussionsUrl, communityGettingStartedUrl, communityRepoUrl } from "@/lib/site";
import { getPublishedMediaAsset } from "@/lib/studio/local-store";

const homeShareTitle = "KORDEX | Upgrade infrastructure. Not your risk.";
const homeDescription =
  "Kubernetes Orchestrated Reliable Delegation with Enforced eXecution. Coordinate supported Kubernetes maintenance with signed authorization, independent local safety, and verified outcomes.";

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
            <i aria-hidden="true" /> VENDOR-NEUTRAL INFRASTRUCTURE COORDINATION
          </span>
          <h1>
            Upgrade infrastructure.
            <br />
            <em>Not your risk.</em>
          </h1>
          <p>
            Vendor-neutral lifecycle coordination for supported Kubernetes environments and Linux
            hosts, whether virtualized or bare metal, across data centers, cloud, and restricted
            networks. Plan each change, require approval, and let local safeguards decide whether
            work can proceed.
          </p>
          <div className="home-hero-actions">
            <Link className="button button-primary" href="/editions#community">
              Explore Community <ArrowRight size={16} />
            </Link>
            <Link className="button button-secondary" href="/contact">
              Request Enterprise Evaluation <ArrowRight size={15} />
            </Link>
          </div>
          <div className="home-hero-secondary-links">
            <Link className="home-docs-link" href="/how-it-works">
              Discover How KORDEX Works <ArrowRight size={13} />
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

      <KordexSignature />
      <HomePrinciples />
      <section className="brand-film-section" aria-labelledby="brand-film-title">
        <div className="shell brand-film-inner">
          <div className="brand-film-heading">
            <span className="section-kicker">THE STORY IN SIX LETTERS</span>
            <h2 id="brand-film-title">Discover the meaning behind KORDEX.</h2>
            <p>Watch the owner-provided introduction with playback and sound under your control.</p>
          </div>
          <BrandFilmPlayer />
        </div>
      </section>
      <SafetyDemo />

      <section className="home-credibility" aria-label="Current product status">
        <div className="shell home-credibility-inner">
          <div>
            <span className="status-led green" /> Self-managed hub path documented
          </div>
          <div>
            <span className="status-led cyan" /> Local operator retains safety authority
          </div>
          <div>
            <span className="status-led amber" /> Qualification in progress
          </div>
        </div>
      </section>

      <AudienceStrip />
      <section
        className="home-section home-console-preview"
        aria-labelledby="home-console-preview-title"
      >
        <div className="shell">
          <div className="home-section-heading">
            <span className="section-kicker">ILLUSTRATIVE PRODUCT PREVIEW</span>
            <h2 id="home-console-preview-title">Review the campaign before work reaches a node.</h2>
            <p>
              Sample fleet context brings readiness, workload blockers, approvals, and recovery
              status into one maintenance review. The preview is not connected to live
              infrastructure.
            </p>
          </div>
          <ProductScreenshotFrame />
        </div>
      </section>
      <OperatingModel />
      <SiteMediaSlot slot="homepage-architecture" className="shell site-media-secondary" />
      <ProductAreas />
      <Differentiators />
      <InfrastructureRealities />
      <ToolEcosystem />
      <BuyerOutcomes />

      <section className="home-maturity">
        <div className="shell home-maturity-inner">
          <span>
            <ShieldCheck size={18} aria-hidden="true" />
          </span>
          <p>
            <b>Current status:</b> Fleet inventory, signed campaigns, and constrained drain/recovery
            are implemented. Host package and GKE upgrade paths remain opt-in and not
            production-qualified.
          </p>
          <Link href="/roadmap">
            View maturity <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <section className="home-editions">
        <div className="shell">
          <div className="home-editions-heading">
            <span className="section-kicker">COMMUNITY AND ENTERPRISE</span>
            <h2>A useful public foundation. A proposed enterprise direction.</h2>
            <p>
              Safety stays shared across future editions. Commercial packaging and licensing are not
              published.
            </p>
          </div>
          <div className="home-edition-cards">
            <article id="community" className="home-edition-card community">
              <span>COMMUNITY · RELEASE CANDIDATE PREPARATION</span>
              <h3>Get Started with Community</h3>
              <p>
                Review the early-adopter path, current source, and supported capability boundaries.
              </p>
              <small>RC2 artifacts are not available to download yet.</small>
              <a href={communityGettingStartedUrl}>
                Read the Community testing guide <ArrowUpRight size={15} />
              </a>
              <a href={communityDiscussionsUrl}>
                Join GitHub Discussions <ArrowUpRight size={15} />
              </a>
            </article>
            <article id="enterprise" className="home-edition-card enterprise">
              <span>ENTERPRISE · PLANNED DIRECTION</span>
              <h3>Discuss an evaluation</h3>
              <p>
                Share governance and deployment requirements with the team. Enterprise is not a
                generally available commercial package.
              </p>
              <small>
                Identity, delegated governance, and reporting remain under development or
                acceptance.
              </small>
              <Link href="/contact">
                Request evaluation <ArrowRight size={15} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="home-final-cta">
        <div className="shell home-final-inner">
          <div>
            <span className="section-kicker">START WITH COMMUNITY</span>
            <h2>Explore the Community release candidate.</h2>
            <p>
              Read the tester guide, explore the public repository, or request an Enterprise
              evaluation.
            </p>
          </div>
          <div className="home-final-actions">
            <a className="button button-primary" href={communityGettingStartedUrl}>
              Get Started with Community <ArrowRight size={15} />
            </a>
            <a className="button button-secondary" href={communityRepoUrl}>
              View on GitHub <ArrowUpRight size={15} />
            </a>
            <Link className="home-docs-link" href="/contact">
              Request Enterprise evaluation <ArrowRight size={13} />
            </Link>
            <Link className="home-docs-link" href="/docs">
              Read the documentation <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
