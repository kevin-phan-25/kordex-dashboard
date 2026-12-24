import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Database,
  Network,
  RotateCcw,
  ScrollText,
  Server,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { capabilityCards } from "@/lib/content";
import { ArchitectureDiagram } from "./visuals";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}

export function PageHero({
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
    <section className="page-hero shell">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{title}</h1>
      <p className="page-lede">{description}</p>
      {actions && <div className="hero-actions">{actions}</div>}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading ${align === "center" ? "center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function CallToAction({
  title,
  body,
  primaryHref = "/contact",
  primaryLabel = "Request Enterprise Evaluation",
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  body: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="cta-panel shell">
      <div className="cta-grid">
        <div>
          <Eyebrow>CONTINUE THE CONVERSATION</Eyebrow>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="cta-actions">
          <Link className="button button-primary" href={primaryHref}>
            {primaryLabel}
            <ArrowRight size={16} />
          </Link>
          {secondaryHref && secondaryLabel && (
            <Link className="button button-secondary" href={secondaryHref}>
              {secondaryLabel}
              <ArrowUpRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function CapabilityGrid() {
  return (
    <div className="capability-grid">
      {capabilityCards.map((card) => (
        <FeatureCard
          key={card.href}
          icon={null}
          title={card.title}
          text={card.text}
          href={card.href}
          iconName={card.icon}
        />
      ))}
    </div>
  );
}

export function FeatureCard({
  icon,
  title,
  text,
  href,
  iconName,
}: {
  icon: LucideIcon | null;
  title: string;
  text: string;
  href: string;
  iconName?: string;
}) {
  const icons: Record<string, LucideIcon> = {
    Network,
    Workflow,
    ShieldCheck,
    RotateCcw,
    ScrollText,
    Server,
    Activity,
    Database,
  };
  const Icon = icon ?? icons[iconName || ""];
  return (
    <Link href={href} className="feature-card">
      <div className="feature-icon" aria-hidden="true">
        {Icon ? <Icon size={19} /> : <span className="feature-icon-glyph">K</span>}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="feature-link">
        Explore capability <ArrowUpRight size={14} />
      </span>
    </Link>
  );
}

export function ArchitectureSection() {
  return (
    <section className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow="SYSTEM ARCHITECTURE"
          title="A centralized control plane. Distributed execution. Independent safety."
          description="Coordination, identity, and local enforcement have distinct responsibilities and trust boundaries."
        />
        <ArchitectureDiagram />
      </div>
    </section>
  );
}
