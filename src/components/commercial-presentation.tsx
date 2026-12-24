import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, CircleAlert } from "lucide-react";
import type { ReactNode } from "react";
import type { DetailPage } from "@/lib/content";
import styles from "./commercial-presentation.module.css";

export function CommercialPageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <header className={`${styles.pageHeader} shell`}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1>{title}</h1>
      <p className={styles.lede}>{description}</p>
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>
  );
}

export function PlatformArchitectureFigure() {
  return (
    <figure className={styles.architectureFigure} aria-labelledby="platform-architecture-title">
      <div className={styles.figureHeading}>
        <div>
          <p className={styles.eyebrow}>COORDINATION AND EXECUTION BOUNDARIES</p>
          <h2 id="platform-architecture-title">One plan. Local checks at each cluster.</h2>
        </div>
        <Link className="text-link" href="/architecture">
          Full architecture <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className={styles.architectureFlow}>
        <article className={styles.architectureNode}>
          <span className={styles.nodeIndex}>01</span>
          <h3>Platform team</h3>
          <p>Reviews explicit targets and independent approvals.</p>
        </article>
        <div className={styles.flowConnector} aria-hidden="true">
          <span>Reviewed intent</span>
          <ArrowRight size={17} />
        </div>
        <article className={`${styles.architectureNode} ${styles.hubNode}`}>
          <span className={styles.nodeIndex}>02</span>
          <h3>KORDEX hub</h3>
          <p>Coordinates signed campaigns and records operation status.</p>
        </article>
        <div className={styles.flowConnector} aria-hidden="true">
          <span>Bounded work</span>
          <ArrowRight size={17} />
        </div>
        <article className={styles.architectureNode}>
          <span className={styles.nodeIndex}>03</span>
          <h3>Cluster operator</h3>
          <p>Checks live local conditions and may hold unsafe work.</p>
        </article>
      </div>
      <figcaption>
        Illustrative architecture view, not a live system connection. Inventory and outcomes report
        back to the hub; KORDEX coordinates work while the operator keeps the local disruption veto.
      </figcaption>
    </figure>
  );
}

export function QualificationNote({
  label = "CURRENT MATURITY",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <aside className={styles.qualificationNote} aria-label={label}>
      <CircleAlert size={18} aria-hidden="true" />
      <div>
        <p className={styles.eyebrow}>{label}</p>
        <div>{children}</div>
      </div>
    </aside>
  );
}

export function DetailPageContent({ page }: { page: DetailPage }) {
  return (
    <>
      <CommercialPageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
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
      <section className={`shell ${styles.detailLayout}`}>
        <aside className={styles.detailSummary}>
          <p className={styles.eyebrow}>{page.audience ? "FOR" : "AT A GLANCE"}</p>
          <p className={styles.audience}>{page.audience || page.summary}</p>
          {page.audience && (
            <>
              <hr />
              <p className={styles.eyebrow}>OPERATING MODEL</p>
              <p>{page.summary}</p>
            </>
          )}
        </aside>
        <div className={styles.detailContent}>
          {page.status && (
            <QualificationNote label="CAPABILITY BOUNDARY">{page.status}</QualificationNote>
          )}
          <div className={styles.detailSections}>
            {page.sections.map((section, index) => (
              <article className={styles.detailSection} key={section.title}>
                <span className={styles.sectionIndex}>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                  {section.points && (
                    <ul className={styles.detailPoints}>
                      {section.points.map((point) => (
                        <li key={point}>
                          <Check size={15} aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
