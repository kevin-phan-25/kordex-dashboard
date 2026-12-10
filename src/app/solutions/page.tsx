import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Cloud, Database, LockKeyhole } from "lucide-react";
import { CallToAction, PageHero, SectionHeading } from "@/components/marketing";
import { solutionPages } from "@/lib/content";

export const metadata = {
  title: "Solutions",
  description:
    "KORDEX for enterprise infrastructure, Kubernetes operations, Linux fleets, and private environments.",
  alternates: { canonical: "/solutions" },
  openGraph: { url: "/solutions" },
};
const solutionIcons = [Building2, Cloud, Database, LockKeyhole];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="SOLUTIONS"
        title="Operational discipline for the infrastructure you run."
        description="Coordinate maintenance across cloud, on-premises, and restricted environments—without giving up local safety."
      />
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="OPERATING ENVIRONMENTS"
            title="One workflow across teams and estates."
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
              Align platform engineers, SREs, and security reviewers around a single signed plan and
              auditable outcome.
            </p>
          </div>
          <Link className="button button-primary" href="/product-tour">
            Explore sample workflow
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
      <CallToAction
        title="Discuss your infrastructure use case."
        body="Share your deployment model and maintenance goals to plan an evaluation."
        secondaryHref="/roadmap"
        secondaryLabel="View roadmap"
      />
    </>
  );
}
