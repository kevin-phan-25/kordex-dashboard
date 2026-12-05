"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Clock3,
  Database,
  Fingerprint,
  KeyRound,
  Layers3,
  LockKeyhole,
  Network,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";

const statusClass: Record<string, string> = {
  Ready: "green",
  Healthy: "green",
  Running: "blue",
  Pending: "amber",
  Unknown: "gray",
  Blocked: "red",
  "Needs review": "amber",
  Connected: "green",
  Stale: "amber",
};

export function StatusBadge({ children, tone }: { children: ReactNode; tone?: string }) {
  const value = String(children);
  return (
    <span className={`status-badge ${tone || statusClass[value] || "gray"}`}>
      <span className="status-badge-dot" />
      {children}
    </span>
  );
}

export function ProductScreenshotFrame() {
  return (
    <div
      className="product-frame"
      role="img"
      aria-label="Illustrative product interface with fictional sample infrastructure"
    >
      <div className="product-frame-top">
        <div className="frame-window-controls">
          <i />
          <i />
          <i />
        </div>
        <span>KORDEX SAMPLE / OVERVIEW</span>
        <span className="frame-secure">
          <LockKeyhole size={11} />
          ORGANIZATION SCOPED
        </span>
      </div>
      <div className="product-app">
        <aside className="product-sidebar">
          <div className="product-mini-brand">
            <span className="brand-mark mini">
              <span />
              <span />
              <span />
            </span>
            <b>KORDEX</b>
          </div>
          <div className="product-org">
            <span className="tiny-label">SAMPLE ORGANIZATION</span>
            <b>Example Infrastructure</b>
            <ChevronRight size={13} />
          </div>
          <div className="product-menu-label">WORKSPACE</div>
          <div className="product-menu-item current">
            <Layers3 size={15} />
            Overview
          </div>
          <div className="product-menu-item">
            <Network size={15} />
            Clusters
          </div>
          <div className="product-menu-item">
            <Server size={15} />
            Nodes
          </div>
          <div className="product-menu-item">
            <Boxes size={15} />
            Workloads
          </div>
          <div className="product-menu-item">
            <Workflow size={15} />
            Maintenance
          </div>
          <div className="sidebar-bottom">
            <span className="tiny-label">CONTROL PLANE</span>
            <StatusBadge tone="gray">Sample status</StatusBadge>
          </div>
        </aside>
        <div className="product-content">
          <div className="product-heading">
            <div>
              <span className="tiny-label">SAMPLE DATA · EXAMPLE ENVIRONMENT</span>
              <h3>Fleet overview</h3>
              <p>Operational context across your registered infrastructure.</p>
            </div>
            <button className="frame-filter">
              Last 24 hours <ChevronRight size={13} />
            </button>
          </div>
          <div className="product-metrics">
            <div>
              <span>Registered clusters</span>
              <strong>03</strong>
              <small>
                <span className="metric-arrow">↗</span> Inventory current
              </small>
            </div>
            <div>
              <span>Reporting nodes</span>
              <strong>12</strong>
              <small>Across 3 clusters</small>
            </div>
            <div>
              <span>Active campaigns</span>
              <strong>01</strong>
              <small>1 needs review</small>
            </div>
            <div>
              <span>Operations requiring attention</span>
              <strong className="metric-attention">02</strong>
              <small>Review recovery queue</small>
            </div>
          </div>
          <div className="product-lower">
            <section className="frame-table-panel">
              <div className="frame-panel-head">
                <div>
                  <b>Cluster inventory</b>
                  <span>Reported status and freshness</span>
                </div>
                <span className="frame-link">
                  View fleet <ArrowUpRight size={12} />
                </span>
              </div>
              <div className="frame-table">
                <div className="frame-row header">
                  <span>CLUSTER</span>
                  <span>PLATFORM</span>
                  <span>NODES</span>
                  <span>STATUS</span>
                </div>
                <div className="frame-row">
                  <b>example-east-01</b>
                  <span>Kubernetes 1.30</span>
                  <span>6</span>
                  <StatusBadge>Healthy</StatusBadge>
                </div>
                <div className="frame-row">
                  <b>example-west-02</b>
                  <span>Kubernetes 1.29</span>
                  <span>4</span>
                  <StatusBadge>Healthy</StatusBadge>
                </div>
                <div className="frame-row">
                  <b>example-stage-01</b>
                  <span>Reported · 2h ago</span>
                  <span>2</span>
                  <StatusBadge>Stale</StatusBadge>
                </div>
              </div>
            </section>
            <section className="frame-activity-panel">
              <div className="frame-panel-head">
                <div>
                  <b>Campaign activity</b>
                  <span>Most recent operational work</span>
                </div>
                <Workflow size={16} />
              </div>
              <div className="frame-campaign">
                <div className="campaign-mark">
                  <Workflow size={14} />
                </div>
                <div>
                  <b>Worker maintenance · east</b>
                  <span>example-east-01 · 2 targets</span>
                  <small>
                    <Clock3 size={11} />
                    Awaiting independent approval
                  </small>
                </div>
                <StatusBadge>Pending</StatusBadge>
              </div>
              <div className="frame-audit">
                <div className="audit-mark">
                  <Fingerprint size={13} />
                </div>
                <div>
                  <b>Approval recorded</b>
                  <span>Campaign plan reviewed</span>
                </div>
                <time>09:41</time>
              </div>
              <div className="frame-audit">
                <div className="audit-mark blue">
                  <Database size={13} />
                </div>
                <div>
                  <b>Inventory received</b>
                  <span>Agent report · example-west-02</span>
                </div>
                <time>09:18</time>
              </div>
            </section>
          </div>
          <div className="sample-caption">
            <CircleAlert size={12} />
            SAMPLE / ILLUSTRATIVE · Fictional data. Not connected to a live system.
          </div>
        </div>
      </div>
    </div>
  );
}

const architectureComponents = [
  {
    id: "console",
    title: "Kordex console",
    icon: Layers3,
    boundary: "User and browser boundary",
    description:
      "A server-rendered web dashboard uses OIDC authentication and organization-scoped API access. It holds no Kubernetes credentials; session tokens stay in an encrypted, HTTP-only cookie.",
    flow: "User session → same-origin dashboard API proxy",
    link: "/docs",
  },
  {
    id: "management",
    title: "Management plane",
    icon: Database,
    boundary: "Control plane and persistent state",
    description:
      "The API verifies user identity and organization membership. PostgreSQL stores inventory, campaigns, approvals, scheduler reservations, operation state, and audit records.",
    flow: "API ↔ PostgreSQL · scheduler coordinates durable work",
    link: "/platform/orchestration",
  },
  {
    id: "communication",
    title: "Communication layer",
    icon: Fingerprint,
    boundary: "Authenticated service-to-service requests",
    description:
      "Agents report outbound using enrolled Ed25519 request signatures over HTTPS. The hub delivers signed operations through a durable inbox; optional client-certificate relay modes have separate configuration and trust boundaries.",
    flow: "Agent → API reports · API → durable inbox → agent/operator",
    link: "/security",
  },
  {
    id: "execution",
    title: "Execution layer",
    icon: ShieldCheck,
    boundary: "Customer cluster and local policy",
    description:
      "The Kubernetes operator reconciles maintenance resources and owns the local disruption veto and recovery checks. Fixed Ansible execution paths and provider adapters are separately gated.",
    flow: "Operator → Kubernetes API · allowlisted execution paths",
    link: "/platform/execution-safety",
  },
  {
    id: "infrastructure",
    title: "Customer infrastructure",
    icon: Boxes,
    boundary: "Customer-controlled environment",
    description:
      "Kubernetes clusters and reported Linux nodes remain in customer-controlled environments. Compatibility discovery is advisory and does not establish upgrade qualification.",
    flow: "Inventory and operation evidence return through the agent",
    link: "/solutions/private-infrastructure",
  },
];

export function ArchitectureDiagram() {
  const [selected, setSelected] = useState(architectureComponents[1]);
  const SelectedIcon = selected.icon;
  return (
    <div className="architecture-widget">
      <div className="architecture-map" aria-label="Kordex system architecture components">
        <div className="arch-flow-row">
          {architectureComponents.slice(0, 2).map((node) => {
            const Icon = node.icon;
            return (
              <button
                key={node.id}
                onClick={() => setSelected(node)}
                aria-pressed={selected.id === node.id}
                className={`arch-node ${selected.id === node.id ? "selected" : ""}`}
              >
                <span className="arch-node-icon">
                  <Icon size={18} />
                </span>
                <span>
                  <b>{node.title}</b>
                  <small>
                    {node.id === "console"
                      ? "OIDC · org-scoped API"
                      : "API · scheduler · PostgreSQL"}
                  </small>
                </span>
              </button>
            );
          })}
        </div>
        <div className="arch-link-label">
          <span />
          Organization scoped requests
          <span />
        </div>
        <button
          onClick={() => setSelected(architectureComponents[2])}
          aria-pressed={selected.id === "communication"}
          className={`arch-node arch-wide ${selected.id === "communication" ? "selected" : ""}`}
        >
          <span className="arch-node-icon">
            <Fingerprint size={18} />
          </span>
          <span>
            <b>Authenticated communication</b>
            <small>
              Signed agent requests · durable operation delivery · distinct transport modes
            </small>
          </span>
          <ArrowRight size={17} className="arch-right" />
        </button>
        <div className="arch-split">
          <div>
            <ArrowDownRight size={16} />
            <span>Reported inventory / signed work</span>
          </div>
          <div>
            <ArrowDownRight size={16} />
            <span>Local reconciliation / policy checks</span>
          </div>
        </div>
        <div className="arch-flow-row lower">
          {architectureComponents.slice(3).map((node) => {
            const Icon = node.icon;
            return (
              <button
                key={node.id}
                onClick={() => setSelected(node)}
                aria-pressed={selected.id === node.id}
                className={`arch-node ${selected.id === node.id ? "selected" : ""}`}
              >
                <span className="arch-node-icon">
                  <Icon size={18} />
                </span>
                <span>
                  <b>{node.title}</b>
                  <small>
                    {node.id === "execution"
                      ? "Operator · reconciliation · safeguards"
                      : "Kubernetes · Linux · customer environment"}
                  </small>
                </span>
              </button>
            );
          })}
        </div>
        <div className="arch-note">
          <LockKeyhole size={14} />
          <span>
            Trust boundaries differ by request path. The dashboard, agent, and operator do not use
            one shared protocol.
          </span>
        </div>
      </div>
      <aside className="architecture-detail" aria-live="polite">
        <span className="detail-kicker">COMPONENT DETAIL</span>
        <div className="architecture-detail-icon">
          <SelectedIcon size={19} />
        </div>
        <h3>{selected.title}</h3>
        <span className="trust-boundary">
          <LockKeyhole size={12} />
          {selected.boundary}
        </span>
        <p>{selected.description}</p>
        <div className="arch-flow">
          <span>RESPONSIBILITY</span>
          <b>{selected.flow}</b>
        </div>
        <Link href={selected.link}>
          Read related details <ArrowUpRight size={13} />
        </Link>
      </aside>
    </div>
  );
}

const workflowSteps = [
  {
    title: "Discover",
    text: "Collect organization-scoped inventory and fresh agent-reported context.",
    detail:
      "Start from known organization, site, fleet, cluster, and node records. Keep last-seen context and unknown platform signals visible before selecting targets.",
    icon: Network,
  },
  {
    title: "Evaluate",
    text: "Check target identity, local policy, capabilities, and preflight conditions.",
    detail:
      "The preview binds policy identity and generation to each target. Missing or stale policy and capability evidence blocks admission.",
    icon: CircleCheck,
  },
  {
    title: "Plan & approve",
    text: "Review explicit targets and limits; a separate authorized actor approves.",
    detail:
      "A campaign shows its explicit target set and persisted concurrency limits. The API enforces role access and requires an independent approver.",
    icon: KeyRound,
  },
  {
    title: "Execute",
    text: "Deliver durable work while local controls retain the disruption veto.",
    detail:
      "The scheduler coordinates durable work. The local operator still checks disruption conditions and can stop unsafe execution.",
    icon: Workflow,
  },
  {
    title: "Verify & audit",
    text: "Follow checkpoints, outcomes, blockers, and recorded operational events.",
    detail:
      "Inspect operation phases, checkpoints, receipts, and recovery state. A blocked result remains visible until an operator resolves uncertainty.",
    icon: Check,
  },
];

export function WorkflowTimeline({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  return (
    <div className={`workflow-interactive ${compact ? "compact" : ""}`}>
      <div className={`workflow-timeline ${compact ? "compact" : ""}`}>
        {workflowSteps.map((step, i) => {
          const Icon = step.icon;
          return (
            <button
              type="button"
              aria-pressed={active === i}
              className={`workflow-step ${active === i ? "active" : ""}`}
              key={step.title}
              onClick={() => setActive(i)}
            >
              <span className="workflow-marker">
                <Icon size={17} />
              </span>
              <span className="workflow-step-content">
                <span className="workflow-number">0{i + 1} / 05</span>
                <span className="workflow-step-title">{step.title}</span>
                <span className="workflow-step-text">{step.text}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="workflow-detail-panel" aria-live="polite">
        <span>STAGE 0{active + 1} / 05</span>
        <b>{workflowSteps[active].title}</b>
        <p>{workflowSteps[active].detail}</p>
      </div>
    </div>
  );
}
