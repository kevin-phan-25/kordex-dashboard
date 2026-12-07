import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Cloud, Database, LockKeyhole } from "lucide-react";
import { CallToAction, PageHero, SectionHeading } from "@/components/marketing";
import { solutionPages } from "@/lib/content";

export const metadata = {
  title: "Solutions",
  description:
    "Explore Kordex for enterprise infrastructure, Kubernetes operations, Linux fleets, and private environments.",
  alternates: { canonical: "/solutions" },
  openGraph: { url: "/solutions" },
};
const solutionIcons = [Building2, Cloud, Database, LockKeyhole];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="SOLUTIONS"
        title="Bring operational discipline to the infrastructure you run."
        description="Kordex helps platform and infrastructure teams coordinate change across complex environments, with current capabilities and qualification boundaries in view."
      />
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="BUILT AROUND REAL OPERATING CONTEXT"
            title="A shared workflow for different infrastructure teams."
            description="Start from your operating environment and review the implementation boundaries before planning an evaluation."
          />
          <div className="solution-grid">
            {solutionPages.map((solution, index) => {
              const Icon = solutionIcons[index];
              return (
                <Link
                  className="solution-card"
                  href={`/solutions/${solution.slug}`}
                  key={solution.slug}
                >
                  <span className="solution-icon">
                    <Icon size={19} />
                  </span>
                  <span className="solution-eyebrow">{solution.eyebrow}</span>
                  <h2>{solution.title}</h2>
                  <p>{solution.description}</p>
                  <span className="feature-link">
                    Explore solution <ArrowUpRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="solution-callout">
        <div className="shell">
          <div>
            <span className="overline">FOR INFRASTRUCTURE LEADERS</span>
            <h2>One operational language across teams.</h2>
            <p>
              Connect platform engineers, SREs, infrastructure operators, and security reviewers
              around a visible plan and an auditable outcome.
            </p>
          </div>
          <Link className="button button-primary" href="/product-tour">
            Explore sample workflow
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
      <CallToAction
        title="Discuss a relevant infrastructure use case."
        body="Bring the deployment context and maintenance workflow you want to evaluate. Current support and qualification boundaries remain part of that conversation."
        secondaryHref="/roadmap"
        secondaryLabel="Review current maturity"
      />
    </>
  );
}
