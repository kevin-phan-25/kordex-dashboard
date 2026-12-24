import styles from "@/app/home-page.module.css";

export function HomeArchitectureDiagram() {
  return (
    <figure className={styles.architecture}>
      <figcaption className={styles.architectureCaption}>
        <span>Architecture at a glance</span>
        <span>Illustrative · no live connection</span>
      </figcaption>
      <div className={styles.architectureFlow}>
        <div className={styles.hubNode}>
          <span>Self-hosted hub</span>
          <strong>KORDEX</strong>
          <small>Fleet context and signed plan</small>
        </div>
        <div className={styles.requestConnector} aria-hidden="true">
          <span>Bounded request</span>
          <i />
        </div>
        <div className={styles.targetNodes}>
          <article>
            <span>CLUSTER A</span>
            <strong>Local operator</strong>
            <small>Checks readiness · may hold work</small>
          </article>
          <article>
            <span>CLUSTER B</span>
            <strong>Local operator</strong>
            <small>Checks readiness · may hold work</small>
          </article>
        </div>
      </div>
      <p className={styles.architectureReturn}>
        Status and recovery checks return to the hub for review.
      </p>
    </figure>
  );
}
