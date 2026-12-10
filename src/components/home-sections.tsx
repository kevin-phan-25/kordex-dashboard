import Link from "next/link";
import {
  Blocks,
  Fingerprint,
  Network,
  Server,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const principles: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Network, title: "Vendor-neutral core", detail: "Cloud, bare metal, or private DC." },
  { icon: ShieldCheck, title: "Local safety veto", detail: "The cluster operator decides." },
  { icon: Server, title: "Self-hosted hub", detail: "Outbound-only signed agents." },
  { icon: Fingerprint, title: "Auditable record", detail: "Signed approvals and outcomes." },
];

const productAreas: { icon: LucideIcon; title: string; detail: string; href: string }[] = [
  {
    icon: Network,
    title: "Clusters",
    detail: "Live inventory, heartbeat freshness, and compatibility hints across fleets.",
    href: "/platform/fleet-management",
  },
  {
    icon: Server,
    title: "Nodes",
    detail: "Node readiness, OS identity, and local capability signals before change.",
    href: "/platform/fleet-management",
  },
  {
    icon: Blocks,
    title: "Workloads",
    detail: "Pods, Events, metrics, bounded logs, and disruption blockers in context.",
    href: "/platform/execution-safety",
  },
  {
    icon: Workflow,
    title: "Maintenance",
    detail: "Signed campaigns, separate approvals, and tracked recovery checkpoints.",
    href: "/platform/orchestration",
  },
];

export function HomePrinciples() {
  return (
    <section className="home-principles" aria-label="Kordex design principles">
      <div className="shell home-principles-grid">
        {principles.map(({ icon: Icon, title, detail }) => (
          <div className="home-principle" key={title}>
            <span>
              <Icon size={17} aria-hidden="true" />
            </span>
            <div>
              <b>{title}</b>
              <small>{detail}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductAreas() {
  return (
    <section className="home-section product-areas" aria-labelledby="product-areas-title">
      <div className="shell">
        <div className="home-section-heading">
          <span className="section-kicker">ONE FLEET VIEW</span>
          <h2 id="product-areas-title">
            Clusters, nodes, workloads, and maintenance in one workflow.
          </h2>
        </div>
        <div className="product-areas-grid">
          {productAreas.map(({ icon: Icon, title, detail, href }) => (
            <Link className="product-area-card" href={href} key={title}>
              <span>
                <Icon size={19} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{detail}</p>
              <b>Explore {title.toLowerCase()}</b>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
