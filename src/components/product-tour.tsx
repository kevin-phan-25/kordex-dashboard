"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  ClipboardList,
  Clock3,
  Database,
  FileSearch,
  Fingerprint,
  Gauge,
  Layers3,
  LockKeyhole,
  Network,
  RotateCcw,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { StatusBadge } from "./visuals";

type View =
  | "Overview"
  | "Fleet inventory"
  | "Cluster details"
  | "Workload safety"
  | "Campaigns"
  | "Approval review"
  | "Execution timeline"
  | "Recovery & verification"
  | "Audit history";
const menu: { label: View; icon: typeof Layers3 }[] = [
  { label: "Overview", icon: Gauge },
  { label: "Fleet inventory", icon: Network },
  { label: "Cluster details", icon: Layers3 },
  { label: "Workload safety", icon: ShieldCheck },
  { label: "Campaigns", icon: Workflow },
  { label: "Approval review", icon: ClipboardList },
  { label: "Execution timeline", icon: Activity },
  { label: "Recovery & verification", icon: ShieldCheck },
  { label: "Audit history", icon: FileSearch },
];
const clusters = [
  {
    name: "example-east-01",
    version: "Kubernetes 1.30.4",
    nodes: 4,
    site: "East region",
    status: "Healthy",
  },
  {
    name: "example-west-02",
    version: "Kubernetes 1.29.8",
    nodes: 3,
    site: "West region",
    status: "Healthy",
  },
  {
    name: "example-stage-01",
    version: "Kubernetes 1.30.2",
    nodes: 2,
    site: "East region",
    status: "Stale",
  },
];
const nodes = [
  {
    name: "worker-01",
    cluster: "example-east-01",
    role: "Worker",
    os: "Ubuntu 24.04",
    lastSeen: "2 min ago",
    status: "Ready",
  },
  {
    name: "worker-02",
    cluster: "example-east-01",
    role: "Worker",
    os: "Ubuntu 24.04",
    lastSeen: "3 min ago",
    status: "Ready",
  },
  {
    name: "worker-03",
    cluster: "example-west-02",
    role: "Worker",
    os: "Ubuntu 22.04",
    lastSeen: "4 min ago",
    status: "Ready",
  },
  {
    name: "control-plane-01",
    cluster: "example-east-01",
    role: "Control plane",
    os: "Ubuntu 24.04",
    lastSeen: "2 min ago",
    status: "Ready",
  },
  {
    name: "worker-04",
    cluster: "example-stage-01",
    role: "Worker",
    os: "Ubuntu 22.04",
    lastSeen: "1 hr ago",
    status: "Stale",
  },
];
const campaignSteps = ["Preflight", "Approval", "Drain", "Recovery check", "Verify"];

function DemoMetric({
  label,
  value,
  meta,
  icon: Icon,
}: {
  label: string;
  value: string;
  meta: string;
  icon: typeof Layers3;
}) {
  return (
    <div className="demo-metric">
      <div className="demo-metric-head">
        <span>{label}</span>
        <Icon size={17} />
      </div>
      <strong>{value}</strong>
      <small>{meta}</small>
    </div>
  );
}
function DataTable({
  headings,
  rows,
  onRow,
}: {
  headings: string[];
  rows: string[][];
  onRow?: (row: string[]) => void;
}) {
  return (
    <div
      className="demo-table-wrap"
      role="region"
      aria-label={`${headings[0]} sample data table`}
      tabIndex={0}
    >
      <table className="demo-table">
        <thead>
          <tr>
            {headings.map((heading) => (
              <th key={heading} scope="col">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("-")}>
              {row.map((cell, i) => (
                <td key={`${row[0]}-${i}`}>
                  {onRow && i === 0 ? (
                    <button
                      className="demo-table-select"
                      type="button"
                      onClick={() => onRow(row)}
                      aria-label={`Open ${cell} details`}
                    >
                      {cell}
                    </button>
                  ) : cell === "Ready" ||
                    cell === "Healthy" ||
                    cell === "Stale" ||
                    cell === "Pending" ||
                    cell === "Running" ||
                    cell === "Verified" ||
                    cell === "Blocked" ? (
                    <StatusBadge>{cell}</StatusBadge>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProductTour() {
  const [view, setView] = useState<View>("Overview");
  const [phase, setPhase] = useState(0);
  const [selectedNode, setSelectedNode] = useState(nodes[1]);
  const [selectedCluster, setSelectedCluster] = useState(clusters[0]);
  const [blockerResolved, setBlockerResolved] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!mobileNav) return;
    const firstMenuButton = sidebarRef.current?.querySelector<HTMLButtonElement>("nav button");
    firstMenuButton?.focus();
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileNav(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileNav]);
  function advance() {
    setPhase((value) => Math.min(value + 1, campaignSteps.length - 1));
  }
  function reset() {
    setPhase(0);
    setBlockerResolved(false);
    setView("Overview");
  }
  function openNode(row: string[]) {
    const node = nodes.find((item) => item.name === row[0]);
    if (node) setSelectedNode(node);
    setView("Fleet inventory");
  }
  function openCluster(row: string[]) {
    const cluster = clusters.find((item) => item.name === row[0]);
    if (cluster) setSelectedCluster(cluster);
    setView("Cluster details");
  }
  const titles: Record<View, string> = {
    Overview: "Fleet overview",
    "Fleet inventory": "Fleet inventory",
    "Cluster details": selectedCluster.name,
    "Workload safety": "Workload safety observations",
    Campaigns: "Campaigns",
    "Approval review": "Approval review",
    "Execution timeline": "Execution timeline",
    "Recovery & verification": "Recovery & verification",
    "Audit history": "Audit history",
  };
  const campaignStatus =
    !blockerResolved && phase === 0
      ? "Blocked"
      : phase === 0
        ? "Pending"
        : phase >= 4
          ? "Verified"
          : phase === 1
            ? "Approved"
            : "Running";
  return (
    <div className="demo-product-shell">
      <div className="demo-legal-banner">
        <div>
          <CircleAlert size={16} aria-hidden="true" />
          <strong>SIMULATED PRODUCT TOUR</strong>
          <span className="demo-banner-divider">·</span>
          FICTIONAL SAMPLE DATA · NOT CONNECTED TO LIVE INFRASTRUCTURE
        </div>
        <button type="button" onClick={reset}>
          <RotateCcw size={13} />
          Reset simulation
        </button>
      </div>
      <div className="demo-app">
        <aside
          className={`demo-sidebar ${mobileNav ? "open" : ""}`}
          id="demo-navigation"
          aria-label="Product tour navigation"
          ref={sidebarRef}
        >
          <Link className="demo-brand" href="/">
            <span className="brand-mark mini">
              <span />
              <span />
              <span />
            </span>
            <b>KORDEX</b>
            <small>FLEET PLATFORM</small>
          </Link>
          <div className="demo-org-switch">
            <span>SAMPLE ORGANIZATION</span>
            <b>Example Infrastructure</b>
            <ChevronDown size={14} />
          </div>
          <span className="demo-nav-title">OPERATIONS</span>
          <nav aria-label="Tour sections">
            {menu.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className={view === label ? "active" : ""}
                type="button"
                aria-pressed={view === label}
                onClick={() => {
                  setView(label);
                  setMobileNav(false);
                  menuButtonRef.current?.focus();
                }}
              >
                <Icon size={16} />
                {label}
                {label === "Recovery & verification" && phase < 3 && (
                  <span className="demo-nav-count">—</span>
                )}
              </button>
            ))}
          </nav>
          <div className="demo-sidebar-foot">
            <div className="demo-org-avatar">AI</div>
            <div>
              <b>Demo operator</b>
              <span>Viewer · sample account</span>
            </div>
            <LockKeyhole size={14} />
          </div>
        </aside>
        {mobileNav && (
          <button
            type="button"
            aria-label="Close demo navigation"
            className="demo-nav-backdrop"
            onClick={() => {
              setMobileNav(false);
              menuButtonRef.current?.focus();
            }}
          />
        )}
        <main className="demo-main">
          <div className="demo-topbar">
            <button
              ref={menuButtonRef}
              type="button"
              aria-label="Open demo navigation"
              aria-expanded={mobileNav}
              aria-controls="demo-navigation"
              className="demo-mobile-menu"
              onClick={() => setMobileNav(!mobileNav)}
            >
              <ChevronDown size={16} />
            </button>
            <div className="demo-crumb">
              Example Infrastructure <ChevronRight size={13} />
              {titles[view]}
            </div>
            <div className="demo-top-actions">
              <span className="demo-readonly">
                <LockKeyhole size={12} />
                Read-only simulation
              </span>
              <div className="demo-user-avatar">AI</div>
            </div>
          </div>
          <div className="demo-page-heading">
            <div>
              <span className="demo-page-eyebrow">
                SAMPLE ENVIRONMENT <span>/</span> {view.toUpperCase()}
              </span>
              <h1>{titles[view]}</h1>
              <p>
                {view === "Overview"
                  ? "Sample story: a platform engineer reviews a worker drain on example-east-01, starting with a local disruption blocker."
                  : "Fictional infrastructure records for this isolated browser-only sample."}
              </p>
            </div>
            <button className="demo-time-filter">
              Last 24 hours <ChevronDown size={14} />
            </button>
          </div>
          <div className="demo-body">
            {view === "Overview" && (
              <>
                <div className="demo-metrics-grid">
                  <DemoMetric
                    label="Registered clusters"
                    value="3"
                    meta="Across 2 sites"
                    icon={Layers3}
                  />
                  <DemoMetric
                    label="Reporting nodes"
                    value="9"
                    meta="8 current · 1 stale"
                    icon={Server}
                  />
                  <DemoMetric
                    label="Active campaigns"
                    value="1"
                    meta="Approval pending"
                    icon={Workflow}
                  />
                  <DemoMetric
                    label="Needs attention"
                    value={phase >= 3 && phase < 4 ? "1" : "0"}
                    meta="Recovery queue"
                    icon={CircleAlert}
                  />
                </div>
                <div className="demo-overview-grid">
                  <section className="demo-panel">
                    <div className="demo-panel-heading">
                      <div>
                        <h2>Cluster inventory</h2>
                        <p>Current reported status and platform hints</p>
                      </div>
                      <button onClick={() => setView("Cluster details")}>
                        View clusters <ChevronRight size={13} />
                      </button>
                    </div>
                    <DataTable
                      headings={["CLUSTER", "KUBERNETES", "NODES", "SITE", "STATUS"]}
                      rows={clusters.map((cluster) => [
                        cluster.name,
                        cluster.version,
                        String(cluster.nodes),
                        cluster.site,
                        cluster.status,
                      ])}
                      onRow={openCluster}
                    />
                  </section>
                  <section className="demo-panel">
                    <div className="demo-panel-heading">
                      <div>
                        <h2>Campaign activity</h2>
                        <p>Latest orchestration workflow</p>
                      </div>
                      <Workflow size={17} />
                    </div>
                    <div className="demo-campaign-card">
                      <div className="demo-campaign-icon">
                        <Workflow size={15} />
                      </div>
                      <div>
                        <b>Worker maintenance · example-east-01</b>
                        <span>example-east-01 · 1 worker target</span>
                        <small>
                          <Clock3 size={12} />
                          {!blockerResolved && phase === 0
                            ? "PDB condition blocks the plan"
                            : phase === 0
                              ? "Awaiting independent approval"
                              : campaignSteps[Math.min(phase, 4)]}
                        </small>
                      </div>
                      <StatusBadge>{campaignStatus}</StatusBadge>
                    </div>
                    <button className="demo-full-button" onClick={() => setView("Campaigns")}>
                      Open campaign details <ArrowRight size={14} />
                    </button>
                    <div className="demo-inline-note">
                      <CircleAlert size={14} />
                      Simulation state only. No infrastructure action is sent.
                    </div>
                  </section>
                </div>
              </>
            )}
            {view === "Fleet inventory" && (
              <>
                <div className="demo-table-toolbar">
                  <div>
                    <b>Nodes</b>
                    <span>Showing 5 fictional sample nodes</span>
                  </div>
                  <span className="demo-filter-chip">
                    <Network size={13} />
                    All clusters <ChevronDown size={13} />
                  </span>
                </div>
                <section className="demo-panel">
                  <DataTable
                    headings={[
                      "NODE",
                      "CLUSTER",
                      "ROLE",
                      "OPERATING SYSTEM",
                      "LAST REPORT",
                      "STATUS",
                    ]}
                    rows={nodes.map((node) => [
                      node.name,
                      node.cluster,
                      node.role,
                      node.os,
                      node.lastSeen,
                      node.status,
                    ])}
                    onRow={openNode}
                  />
                </section>
                <div className="demo-selected-detail">
                  <div className="selected-icon">
                    <Server size={17} />
                  </div>
                  <div>
                    <span>SELECTED NODE</span>
                    <b>{selectedNode.name}</b>
                    <small>
                      {selectedNode.cluster} · {selectedNode.role} · {selectedNode.os}
                    </small>
                  </div>
                  <StatusBadge>{selectedNode.status}</StatusBadge>
                </div>
                <div className="demo-inline-note">
                  <CircleAlert size={14} />
                  OS and distribution values are fictional sample reports and do not establish
                  upgrade qualification.
                </div>
              </>
            )}
            {view === "Cluster details" && (
              <>
                <div className="demo-cluster-summary">
                  <div className="selected-icon large">
                    <Layers3 size={19} />
                  </div>
                  <div>
                    <span>CLUSTER ID · SAMPLE-K8S-00{clusters.indexOf(selectedCluster) + 1}</span>
                    <h2>{selectedCluster.name}</h2>
                    <p>
                      {selectedCluster.site} <span>·</span> {selectedCluster.version}
                    </p>
                  </div>
                  <StatusBadge>{selectedCluster.status}</StatusBadge>
                </div>
                <div className="demo-metrics-grid compact">
                  <DemoMetric
                    label="Reported nodes"
                    value={String(selectedCluster.nodes)}
                    meta="Inventory count"
                    icon={Server}
                  />
                  <DemoMetric
                    label="Agent heartbeat"
                    value={selectedCluster.status === "Stale" ? "1 hr" : "2 min"}
                    meta="Sample timestamp"
                    icon={Activity}
                  />
                  <DemoMetric
                    label="Local policy"
                    value="Reported"
                    meta="Not a qualification result"
                    icon={ShieldCheck}
                  />
                </div>
                <section className="demo-panel">
                  <div className="demo-panel-heading">
                    <div>
                      <h2>Node inventory</h2>
                      <p>Reported nodes for this cluster</p>
                    </div>
                  </div>
                  <DataTable
                    headings={["NODE", "ROLE", "OS REPORT", "LAST REPORT", "STATUS"]}
                    rows={nodes
                      .filter((node) => node.cluster === selectedCluster.name)
                      .map((node) => [node.name, node.role, node.os, node.lastSeen, node.status])}
                    onRow={openNode}
                  />
                </section>
              </>
            )}
            {view === "Workload safety" && (
              <>
                <section className="demo-panel">
                  <div className="demo-panel-heading">
                    <div>
                      <h2>Workload safety observations</h2>
                      <p>Fictional readiness and disruption-budget reports</p>
                    </div>
                    <ShieldCheck size={18} aria-hidden="true" />
                  </div>
                  <DataTable
                    headings={[
                      "WORKLOAD",
                      "NAMESPACE",
                      "READY",
                      "PDB ALLOWANCE",
                      "SAMPLE OBSERVATION",
                    ]}
                    rows={[
                      ["payments-api", "commerce", "4 / 4", "0 disruptions", "Blocked"],
                      ["catalog-api", "commerce", "3 / 3", "1 disruption", "Observed"],
                      ["metrics-agent", "platform", "2 / 2", "1 disruption", "Observed"],
                    ]}
                  />
                </section>
                <div className="demo-safety-blocker" role="note">
                  <div>
                    <CircleAlert size={17} aria-hidden="true" />
                    <b>Sample finding: payments-api allows zero disruptions.</b>
                  </div>
                  <p>
                    These fictional observations illustrate why a local operator can hold a
                    maintenance operation. The tour does not inspect a Kubernetes API.
                  </p>
                  <button
                    className="text-button"
                    type="button"
                    onClick={() => setView("Campaigns")}
                  >
                    View the related sample campaign
                  </button>
                </div>
              </>
            )}
            {view === "Campaigns" && (
              <>
                <div className="demo-campaign-header">
                  <div className="campaign-large-icon">
                    <Workflow size={19} />
                  </div>
                  <div>
                    <span>CAMPAIGN · SAMPLE-CAM-001</span>
                    <h2>Worker maintenance · example-east-01</h2>
                    <p>
                      Constrained drain and recovery illustration · {campaignStatus.toLowerCase()}
                    </p>
                  </div>
                  <StatusBadge>{campaignStatus}</StatusBadge>
                </div>
                <section className="demo-panel">
                  <div className="demo-panel-heading">
                    <div>
                      <h2>Campaign plan</h2>
                      <p>One explicit target and a sample maintenance sequence</p>
                    </div>
                    <span className="demo-pill">ILLUSTRATIVE</span>
                  </div>
                  <div className="campaign-targets">
                    <span>
                      <Network size={14} />
                      TARGET CLUSTER
                    </span>
                    <b>example-east-01</b>
                    <span>
                      <Server size={14} />
                      TARGET NODES
                    </span>
                    <b>worker-02</b>
                  </div>
                  <DemoTimeline phase={phase} />
                </section>
                {!blockerResolved ? (
                  <section className="demo-safety-blocker" aria-live="polite">
                    <div>
                      <CircleAlert size={17} />
                      <b>Local safety blocker · payments-api PDB allows 0 disruptions</b>
                    </div>
                    <p>
                      The local operator holds the sample operation. Approval cannot override this
                      condition.
                    </p>
                    <button
                      className="button button-secondary"
                      onClick={() => setBlockerResolved(true)}
                    >
                      Simulate resolving the blocker <ArrowRight size={14} />
                    </button>
                  </section>
                ) : (
                  <div className="demo-inline-note">
                    <Check size={14} /> Sample blocker marked resolved. A real operator would
                    re-check current cluster conditions.
                  </div>
                )}
                <div className="demo-inline-note prominent">
                  <CircleAlert size={15} />
                  This product tour only changes its local sample state. It does not connect to a
                  backend or execute infrastructure work.
                </div>
              </>
            )}
            {view === "Approval review" && (
              <>
                <section className="demo-panel approval-panel">
                  <div className="approval-icon">
                    <ClipboardList size={19} />
                  </div>
                  <span className="demo-panel-kicker">CAMPAIGN REVIEW · SIMULATED</span>
                  <h2>Independent approval checkpoint</h2>
                  <p>
                    In Kordex, approval is a distinct API-authorized action. This demo illustrates
                    the state transition only and does not record an approval.
                  </p>
                  <div className="approval-summary">
                    <div>
                      <span>Campaign</span>
                      <b>Worker drain · sample plan</b>
                    </div>
                    <div>
                      <span>Targets</span>
                      <b>worker-02 · example-east-01</b>
                    </div>
                    <div>
                      <span>Current state</span>
                      <StatusBadge>
                        {phase === 0 ? (blockerResolved ? "Pending" : "Blocked") : "Approved"}
                      </StatusBadge>
                    </div>
                    <div>
                      <span>Approver</span>
                      <b>
                        {phase === 0 ? "Awaiting a separate actor" : "Sample approver · simulated"}
                      </b>
                    </div>
                  </div>
                  {!blockerResolved && (
                    <div className="demo-safety-blocker compact" role="status">
                      <div>
                        <CircleAlert size={16} />
                        <b>Approval cannot clear the local PDB blocker.</b>
                      </div>
                      <button className="text-button" onClick={() => setView("Campaigns")}>
                        Review the safety blocker
                      </button>
                    </div>
                  )}
                  <button
                    className="button button-primary"
                    onClick={advance}
                    disabled={!blockerResolved || phase >= 1}
                  >
                    {phase >= 1 ? (
                      <>
                        <Check size={15} />
                        Approval simulated
                      </>
                    ) : !blockerResolved ? (
                      <>
                        Resolve the local blocker first <ArrowRight size={15} />
                      </>
                    ) : (
                      <>
                        Simulate independent approval <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                </section>
                <div className="demo-inline-note">
                  <LockKeyhole size={14} />A real deployment enforces actor separation and
                  organization roles at the management API.
                </div>
              </>
            )}
            {view === "Execution timeline" && (
              <>
                <section className="demo-panel">
                  <div className="demo-panel-heading">
                    <div>
                      <h2>Operation timeline</h2>
                      <p>Simulated progress for constrained worker drain and recovery</p>
                    </div>
                    <StatusBadge>{campaignStatus}</StatusBadge>
                  </div>
                  <DemoTimeline phase={phase} />
                  <div className="demo-operation-list">
                    {campaignSteps.map((step, index) => (
                      <div key={step}>
                        <span
                          className={`operation-step-icon ${index < phase ? "done" : index === phase ? "current" : ""}`}
                        >
                          {index < phase ? (
                            <Check size={13} />
                          ) : index === phase ? (
                            <Activity size={13} />
                          ) : (
                            <span>{index + 1}</span>
                          )}
                        </span>
                        <b>{step}</b>
                        <span>
                          {index < phase
                            ? "Completed · simulated"
                            : index === phase
                              ? "Current sample phase"
                              : "Not started"}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
                <div className="demo-step-control">
                  {phase < 1 ? (
                    <p>Approve the sample campaign before advancing the simulated execution.</p>
                  ) : (
                    <p>Advance the local simulation to the next workflow state.</p>
                  )}
                  <button
                    className="button button-primary"
                    disabled={!blockerResolved || phase === 0 || phase >= 4}
                    onClick={advance}
                  >
                    {!blockerResolved ? (
                      "Local safety blocker must be resolved"
                    ) : phase === 0 ? (
                      "Approval required in demo"
                    ) : phase >= 4 ? (
                      "Workflow complete"
                    ) : (
                      <>
                        Advance simulated step <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
            {view === "Recovery & verification" && (
              <>
                <section className="demo-panel recovery-panel">
                  <div
                    className={`recovery-state-icon ${phase >= 4 ? "complete" : phase >= 3 ? "attention" : "waiting"}`}
                  >
                    {phase >= 4 ? (
                      <CircleCheck size={20} />
                    ) : phase >= 3 ? (
                      <ShieldCheck size={20} />
                    ) : (
                      <Clock3 size={20} />
                    )}
                  </div>
                  <span className="demo-panel-kicker">
                    {phase >= 4
                      ? "SIMULATED VERIFICATION"
                      : phase >= 3
                        ? "SIMULATED RECOVERY CHECK"
                        : "NO RECOVERY EVENT IN SAMPLE"}
                  </span>
                  <h2>
                    {phase >= 4
                      ? "Sample workflow verified"
                      : phase >= 3
                        ? "Recovery checks in progress"
                        : "Nothing requires recovery"}
                  </h2>
                  <p>
                    {phase >= 4
                      ? "The demo reached its final sample state. This is not evidence from an actual node or operation."
                      : phase >= 3
                        ? "The simulation shows a recovery check. No node was drained, changed, or checked against a cluster."
                        : "Advance the campaign simulation to explore how a recovery and verification status is presented."}
                  </p>
                  <div className="recovery-checks">
                    <div>
                      <span className={phase >= 4 ? "check-ok" : ""}>
                        {phase >= 4 ? <Check size={13} /> : <Clock3 size={13} />}
                      </span>
                      <b>Node readiness report</b>
                      <small>
                        {phase >= 4 ? "Sample state: ready" : "Waiting for sample workflow"}
                      </small>
                    </div>
                    <div>
                      <span className={phase >= 4 ? "check-ok" : ""}>
                        {phase >= 4 ? <Check size={13} /> : <Clock3 size={13} />}
                      </span>
                      <b>Operation checkpoint</b>
                      <small>{phase >= 4 ? "Sample state: recorded" : "Not yet recorded"}</small>
                    </div>
                    <div>
                      <span className={phase >= 4 ? "check-ok" : ""}>
                        {phase >= 4 ? <Check size={13} /> : <Clock3 size={13} />}
                      </span>
                      <b>Human review</b>
                      <small>
                        {phase >= 4
                          ? "Required for real operations"
                          : "Remains an operator responsibility"}
                      </small>
                    </div>
                  </div>
                </section>
                <div className="demo-inline-note prominent">
                  <CircleAlert size={15} />A RecoveryRequired result in Kordex is a fenced
                  intervention state. It does not mean automatic rollback succeeded.
                </div>
              </>
            )}
            {view === "Audit history" && (
              <>
                <div className="demo-table-toolbar">
                  <div>
                    <b>Organization audit activity</b>
                    <span>Fictional events for this sample workflow</span>
                  </div>
                  <span className="demo-filter-chip">
                    <Database size={13} />
                    Recent activity
                  </span>
                </div>
                <section className="demo-panel">
                  <div className="demo-audit-list">
                    <AuditRow
                      icon={Fingerprint}
                      title="Campaign draft created"
                      text="Worker drain illustration · 1 explicit target"
                      time="09:14:22"
                    />
                    <AuditRow
                      icon={Network}
                      title="Inventory report received"
                      text="example-east-01 · agent heartbeat · sample event"
                      time="09:10:06"
                    />
                    {phase >= 1 && (
                      <AuditRow
                        icon={ClipboardList}
                        title="Approval state advanced"
                        text="Simulated locally · no approval request sent"
                        time="09:18:40"
                      />
                    )}
                    {blockerResolved && (
                      <AuditRow
                        icon={ShieldCheck}
                        title="Sample safety condition updated"
                        text="Simulated in this browser · not a cluster change"
                        time="09:17:10"
                      />
                    )}
                    {phase >= 2 && (
                      <AuditRow
                        icon={Workflow}
                        title="Execution step advanced"
                        text="Demo state only · no operation dispatched"
                        time="09:20:13"
                      />
                    )}
                    {phase >= 4 && (
                      <AuditRow
                        icon={CircleCheck}
                        title="Sample workflow completed"
                        text="Verification state simulated · not production evidence"
                        time="09:22:51"
                      />
                    )}
                  </div>
                </section>
                <div className="demo-inline-note">
                  <CircleAlert size={14} />
                  All audit entries in this tour are generated in the browser and are not persisted
                  records.
                </div>
              </>
            )}
          </div>
          <footer className="demo-footer">
            <span>
              Example Infrastructure <span>·</span> Demo organization
            </span>
            <span>
              <LockKeyhole size={12} />
              Isolated sample data · no live connection
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}

function DemoTimeline({ phase }: { phase: number }) {
  return (
    <div className="demo-timeline">
      {campaignSteps.map((step, index) => (
        <div
          key={step}
          className={`demo-timeline-step ${index < phase ? "complete" : index === phase ? "current" : ""}`}
        >
          <div className="demo-timeline-marker">
            {index < phase ? <Check size={12} /> : <span>{index + 1}</span>}
          </div>
          <div>
            <b>{step}</b>
            <small>{index < phase ? "Simulated" : index === phase ? "Current" : "Queued"}</small>
          </div>
          {index < campaignSteps.length - 1 && <span className="demo-timeline-connector" />}
        </div>
      ))}
    </div>
  );
}
function AuditRow({
  icon: Icon,
  title,
  text,
  time,
}: {
  icon: typeof Layers3;
  title: string;
  text: string;
  time: string;
}) {
  return (
    <div className="demo-audit-row">
      <span>
        <Icon size={15} />
      </span>
      <div>
        <b>{title}</b>
        <small>{text}</small>
      </div>
      <time>{time}</time>
    </div>
  );
}
