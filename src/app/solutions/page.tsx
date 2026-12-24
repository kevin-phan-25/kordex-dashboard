import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CallToAction } from "@/components/marketing";
import { CommercialPageHeader, QualificationNote } from "@/components/commercial-presentation";
import styles from "@/components/commercial-presentation.module.css";
import { solutionPages } from "@/lib/content";

export const metadata = {
  title: "Solutions",
  description:
    "Explore how KORDEX's vendor-neutral coordination layer fits Kubernetes operations, Linux infrastructure, distributed teams, and private environments.",
  alternates: { canonical: "/solutions" },
  openGraph: { url: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <CommercialPageHeader
        eyebrow="SOLUTIONS"
        title="Coordinate maintenance across teams and environments."
        description="KORDEX's vendor-neutral coordination layer brings fleet context, reviewed maintenance plans, and operation history together for platform, SRE, and infrastructure teams."
        actions={
          <>
            <Link className="button button-primary" href="/platform">
              Explore the platform <ArrowRight size={15} />
            </Link>
            <Link className="button button-secondary" href="/docs">
              Read documentation <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <section className={`shell ${styles.section}`} aria-labelledby="solution-contexts">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>OPERATING CONTEXTS</p>
            <h2 id="solution-contexts">Start with the environment and team you have.</h2>
          </div>
          <p>
            These pages describe intended operating contexts. Review each maturity note; they do not
            imply provider certification or production qualification.
          </p>
        </div>
        <div className={styles.solutionGrid}>
          {solutionPages.map((solution) => (
            <Link
              className={styles.solutionCard}
              href={`/solutions/${solution.slug}`}
              key={solution.slug}
            >
              <span className={styles.eyebrow}>{solution.eyebrow}</span>
              <h2>{solution.title}</h2>
              <p>{solution.description}</p>
              {solution.audience && <p className={styles.solutionAudience}>{solution.audience}</p>}
              {solution.status && <p className={styles.solutionMaturity}>{solution.status}</p>}
              <span className={styles.solutionCardLink}>
                Review this context <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className={`shell ${styles.section}`} aria-label="Evaluation boundaries">
        <QualificationNote label="EVALUATION NOTE">
          Deployment, qualification, and available operations depend on the documented product
          status. Contact the project to discuss whether your environment is a fit for evaluation.
        </QualificationNote>
      </section>

      <CallToAction
        title="Discuss an infrastructure use case."
        body="Share your deployment model and maintenance goals through the project contact path."
        secondaryHref="/roadmap"
        secondaryLabel="View roadmap"
      />
    </>
  );
}
