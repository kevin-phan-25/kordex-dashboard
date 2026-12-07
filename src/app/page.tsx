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
import { communityDiscussionsUrl, communityGettingStartedUrl, communityRepoUrl } from "@/lib/site";

const homeShareTitle = "Upgrade infrastructure. Not your risk. | Kordex";
const homeDescription =
  "Plan and coordinate Kubernetes fleet maintenance across self-managed, cloud, data center, and restricted environments—with independent local safety and auditable outcomes.";

export const metadata: Metadata = {
  title: homeShareTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: homeShareTitle,
    description: homeDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Kordex — Upgrade infrastructure. Not your risk.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeShareTitle,
    description: homeDescription,
    images: ["/opengraph-image"],
  },
};

export default function HomePage() {
  return (
    <>
      <section className="home-hero shell">
        <div className="home-hero-copy">
          <span className="home-hero-eyebrow">
            <i aria-hidden="true" /> VENDOR-NEUTRAL INFRASTRUCTURE LIFECYCLE COORDINATION
          </span>
          <h1>
            Upgrade infrastructure.
            <br />
            <em>Not your risk.</em>
          </h1>
          <p>
            Plan and coordinate Kubernetes and Linux maintenance across self-managed fleets, data
            centers, cloud, and restricted environments. Require approval, keep local safety in
            control, and inspect the outcome.
          </p>
          <div className="home-hero-actions">
            <a className="button button-primary" href={communityGettingStartedUrl}>
              Get Started with Community <ArrowRight size={16} />
            </a>
            <a className="button button-secondary" href={communityRepoUrl}>
              View on GitHub <ArrowUpRight size={15} />
            </a>
          </div>
          <Link className="home-docs-link" href="/docs">
            <BookOpen size={15} /> Read the documentation <ArrowRight size={13} />
          </Link>
        </div>
        <ProductScreenshotFrame />
      </section>

      <HomePrinciples />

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
      <OperatingModel />
      <ProductAreas />
      <Differentiators />
      <InfrastructureRealities />
      <SafetyDemo />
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
