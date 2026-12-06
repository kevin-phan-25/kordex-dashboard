import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, ShieldCheck } from "lucide-react";
import {
  BuyerOutcomes,
  Differentiators,
  HomePrinciples,
  InfrastructureRealities,
  OperatingModel,
  ToolEcosystem,
} from "@/components/home-sections";
import { SafetyDemo } from "@/components/safety-demo";
import { ProductScreenshotFrame } from "@/components/visuals";

const homeShareTitle = "Upgrade infrastructure. Not your risk. | Kordex";
const homeDescription =
  "Coordinate Kubernetes and Linux infrastructure maintenance across cloud, on-premises, and restricted environments—with independent local safety, controlled execution, and auditable recovery.";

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
            <i aria-hidden="true" /> INFRASTRUCTURE MAINTENANCE COORDINATION
          </span>
          <h1>
            Upgrade infrastructure.
            <br />
            <em>Not your risk.</em>
          </h1>
          <p>
            Coordinate Kubernetes and Linux infrastructure maintenance across cloud, on-premises,
            and restricted environments. Plan the change, enforce local safety, and verify the
            outcome.
          </p>
          <div className="home-hero-actions">
            <Link className="button button-primary" href="/product-tour">
              Explore Kordex <ArrowRight size={16} />
            </Link>
            <Link className="button button-secondary" href="/contact">
              Request an evaluation <ArrowUpRight size={15} />
            </Link>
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

      <OperatingModel />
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
            <b>Current status:</b> Fleet inventory, signed approval-driven campaigns, and
            constrained stateless-worker drain/recovery are implemented. Host package and provider
            upgrades remain opt-in and not production-qualified.
          </p>
          <Link href="/roadmap">
            View maturity <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <section className="home-editions">
        <div className="shell home-editions-inner">
          <div>
            <span className="section-kicker">PROPOSED EDITIONS</span>
            <h2>A shared safety standard across Community and Enterprise.</h2>
          </div>
          <p>
            Edition packaging, licensing, and pricing are not published. Essential local safeguards
            are not edition-gated.
          </p>
          <Link href="/editions">
            Explore the product direction <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <section className="home-final-cta">
        <div className="shell home-final-inner">
          <div>
            <span className="section-kicker">START WITH A REALISTIC VIEW</span>
            <h2>See how Kordex fits your maintenance workflow.</h2>
            <p>
              Explore the isolated product tour, review technical documentation, or discuss an
              evaluation.
            </p>
          </div>
          <div className="home-final-actions">
            <Link className="button button-primary" href="/product-tour">
              Explore the product tour <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="/contact">
              Request an evaluation <ArrowUpRight size={15} />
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
