"use client";

import { useState, type FormEvent } from "react";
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
  PencilRuler,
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
  | "Campaign planning"
  | "Campaigns"
  | "Approval review"
  | "Execution timeline"
  | "Recovery & verification"
  | "Audit history"
  | "Safety scenarios";
const menu: { label: View; icon: typeof Layers3 }[] = [
  { label: "Overview", icon: Gauge },
  { label: "Fleet inventory", icon: Network },
  { label: "Cluster details", icon: Layers3 },
  { label: "Campaign planning", icon: PencilRuler },
  { label: "Campaigns", icon: Workflow },
  { label: "Approval review", icon: ClipboardList },
  { label: "Execution timeline", icon: Activity },
  { label: "Recovery & verification", icon: ShieldCheck },
  { label: "Audit history", icon: FileSearch },
  { label: "Safety scenarios", icon: CircleAlert },
];
const clusters = [
  {
    name: "production-east",
    version: "Kubernetes 1.30.4",
    nodes: 4,
    site: "East region",
    status: "Healthy",
  },
  {
    name: "production-west",
    version: "Kubernetes 1.29.8",
    nodes: 3,
    site: "West region",
    status: "Healthy",
  },
  {
    name: "staging-east",
    version: "Kubernetes 1.30.2",
    nodes: 2,
    site: "East region",
    status: "Stale",
  },
];
const nodes = [
  {
    name: "worker-01",
    cluster: "production-east",
    role: "Worker",
    os: "Ubuntu 24.04",
    lastSeen: "2 min ago",
    status: "Ready",
  },
  {
    name: "worker-02",
    cluster: "production-east",
    role: "Worker",
    os: "Ubuntu 24.04",
    lastSeen: "3 min ago",
    status: "Ready",
  },
  {
    name: "worker-03",
    cluster: "production-west",
    role: "Worker",
    os: "Ubuntu 22.04",
    lastSeen: "4 min ago",
    status: "Ready",
  },
  {
    name: "control-plane-01",
    cluster: "production-east",
    role: "Control plane",
    os: "Ubuntu 24.04",
    lastSeen: "2 min ago",
    status: "Ready",
  },
  {
    name: "worker-04",
    cluster: "staging-east",
    role: "Worker",
    os: "Ubuntu 22.04",
    lastSeen: "1 hr ago",
    status: "Stale",
  },
];
const campaignSteps = [
  "ValidateOnly preflight",
  "Independent approval",
  "Safe drain",
  "Maintenance",
  "Reboot",
  "Recovery verification",
];
const safetyScenarios = [
  {
    id: "healthy-target",
    title: "A healthy worker is eligible for review",
    classification: "IMPLEMENTED CONTROL",
    affected: "production-east · worker-01",
    outcome: "Preview permits review after target-local checks.",
    why: "The sample target is a worker with fresh inventory and no reported disruption blocker. A real operation still needs an authorized plan and approval.",
    operator: "Review the exact target snapshot and separate approval before scheduling work.",
    destination: "Campaign planning",
  },
  {
    id: "cluster-enrollment",
    title: "A new cluster enrollment needs identity review",
    classification: "ILLUSTRATIVE WORKFLOW",
    affected: "sample site · enrollment request",
    outcome:
      "Illustrative state: the cluster stays outside managed inventory until trust checks finish.",
    why: "Enrollment binds a managed identity to an organization. A request or matching display name alone must not establish trust.",
    operator:
      "Verify the expected organization, cluster identity, and enrollment authority through the documented enrollment process.",
    destination: "Safety scenarios",
  },
  {
    id: "degraded-inventory",
    title: "Inventory is stale before preflight",
    classification: "QUALIFICATION PENDING",
    affected: "staging-east · worker-04",
    outcome: "The sample preview stops because its inventory is old.",
    why: "A stale heartbeat cannot establish current node identity, workload placement, or readiness. The interface treats the state as unknown instead of assuming the host is safe.",
    operator: "Restore agent connectivity, wait for a fresh report, and create a new preview.",
    destination: "Fleet inventory",
  },
  {
    id: "window-expired",
    title: "Maintenance window expires before execution",
    classification: "QUALIFICATION PENDING",
    affected: "sample campaign · window end reached",
    outcome: "No new operation is admitted after the sample window expires.",
    why: "The campaign's approved time boundary no longer covers execution. The demo does not extend a window or reuse stale approval.",
    operator: "Select a new window and request review under the current policy.",
    destination: "Approval review",
  },
  {
    id: "host-identity",
    title: "Host identity changes during preflight",
    classification: "QUALIFICATION PENDING",
    affected: "production-west · worker-03",
    outcome: "The sample host identity does not match the approved target snapshot.",
    why: "A name match is not enough to authorize maintenance against a different machine. M3's wrong-machine-id real-host scenario remains NOT RUN.",
    operator:
      "Stop the campaign, investigate replacement or re-enrollment, then preview a new target.",
    destination: "Safety scenarios",
  },
  {
    id: "pdb-blocker",
    title: "A PodDisruptionBudget blocks the drain",
    classification: "IMPLEMENTED CONTROL",
    affected: "production-east · sample Stateful workload",
    outcome: "The target-local drain is blocked before disruption.",
    why: "The current worker drain path checks disruption allowance. A blocked or unknown safety result does not turn into permission to continue.",
    operator:
      "Review workload availability and the PDB with its service owner. Do not bypass the blocker.",
    destination: "Safety scenarios",
  },
  {
    id: "local-pv-blocker",
    title: "A node-local volume is attached to the target",
    classification: "IMPLEMENTED CONTROL",
    affected: "production-east · worker-02",
    outcome: "The sample drain is blocked because local data would be stranded.",
    why: "Kordex detects a target-local persistent volume dependency in the supported worker-drain path. This does not claim storage migration or automatic recovery.",
    operator:
      "Move or protect the data through its supported storage workflow before reconsidering maintenance.",
    destination: "Safety scenarios",
  },
  {
    id: "host-network",
    title: "A host-network workload is present",
    classification: "ILLUSTRATIVE WORKFLOW",
    affected: "sample cluster · target worker",
    outcome: "Illustrative blocker: the sample preview refuses to proceed.",
    why: "This scenario explains a workload constraint teams may need to review. The public demo does not claim the current core qualifies every host-network maintenance case.",
    operator: "Review the workload's network dependency and confirm the supported policy path.",
    destination: "Safety scenarios",
  },
  {
    id: "required-affinity",
    title: "Required affinity has no valid placement",
    classification: "ILLUSTRATIVE WORKFLOW",
    affected: "sample workload · required node affinity",
    outcome: "Illustrative blocker: no safe reschedule is shown.",
    why: "Required placement constraints can prevent a workload from moving. The demo makes the consequence visible without claiming a general placement solver is implemented.",
    operator: "Review the affinity rule and candidate capacity with the workload owner.",
    destination: "Safety scenarios",
  },
  {
    id: "no-destination",
    title: "No eligible destination remains",
    classification: "ILLUSTRATIVE WORKFLOW",
    affected: "sample cluster · remaining schedulable workers",
    outcome: "Illustrative blocker: the maintenance wave pauses.",
    why: "A maintenance plan should not remove more capacity than its reviewed constraints permit. This sample does not promise automated capacity forecasting.",
    operator: "Restore capacity or reduce the reviewed target set, then run a fresh preview.",
    destination: "Safety scenarios",
  },
  {
    id: "storage-safety",
    title: "Storage health cannot be established",
    classification: "ILLUSTRATIVE WORKFLOW",
    affected: "sample site · storage quorum observation",
    outcome: "Illustrative blocker: storage state is unknown, so maintenance pauses.",
    why: "Missing or unreachable storage evidence must not be presented as healthy. Current Rook/Ceph and etcd observations are read-only and do not qualify storage or control-plane maintenance.",
    operator:
      "Restore authoritative storage observations and use the storage platform's own recovery guidance.",
    destination: "Safety scenarios",
  },
  {
    id: "reservation-conflict",
    title: "Another operation owns the maintenance reservation",
    classification: "QUALIFICATION PENDING",
    affected: "production-east · campaign reservation",
    outcome: "The sample campaign waits instead of overlapping reserved work.",
    why: "The scheduler records maintenance reservations and concurrency. This demo shows a conflict state; it does not establish fleet-scale qualification.",
    operator:
      "Wait for the active operation to reach a safe terminal state, then request a new schedule.",
    destination: "Campaigns",
  },
  {
    id: "stale-package-plan",
    title: "The package plan is stale",
    classification: "QUALIFICATION PENDING",
    affected: "worker-01 · approved plan digest changed",
    outcome: "The sample operation is stopped before host execution.",
    why: "A plan that no longer matches the reviewed target cannot be silently reused. M3 host upgrade execution and its real-host evidence remain incomplete.",
    operator: "Generate and review a new plan, then obtain a new independent approval.",
    destination: "Safety scenarios",
  },
  {
    id: "execution-failure",
    title: "The executor reports a failure",
    classification: "QUALIFICATION PENDING",
    affected: "worker-03 · sample maintenance phase",
    outcome: "The campaign stops at the reported failed phase; later targets do not advance.",
    why: "The displayed diagnostic is fictional. The workflow keeps the operation state visible and does not label a failed host as recovered.",
    operator:
      "Preserve the operation evidence, inspect the host through approved access, and use the recovery procedure.",
    destination: "Execution timeline",
  },
  {
    id: "recovery-verification",
    title: "Recovery verification is incomplete",
    classification: "QUALIFICATION PENDING",
    affected: "worker-03 · readiness evidence missing",
    outcome: "The operation remains in a recovery-required state in this sample.",
    why: "An attempted reboot is not proof of readiness. This demo never claims automatic rollback or successful recovery without the expected evidence.",
    operator:
      "Keep the target fenced, gather fresh identity and readiness evidence, and escalate when required.",
    destination: "Recovery & verification",
  },
  {
    id: "enterprise-governance",
    title: "Organization policy and separation of duties",
    classification: "ILLUSTRATIVE WORKFLOW",
    affected: "sample organization · campaign approval",
    outcome: "Illustrative governance view: a different authorized reviewer is required.",
    why: "Enterprise governance may add delegated roles, policy inheritance, and staged approval. Those commercial capabilities are not represented as shipped here.",
    operator:
      "Confirm the effective organization policy and reviewer authority before any real operation.",
    destination: "Approval review",
  },
] as const;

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
    <div className="demo-table-wrap">
      <table className="demo-table">
        <thead>
          <tr>
            {headings.map((heading) => (
              <th key={heading}>{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.join("-")}
              onClick={() => onRow?.(row)}
              tabIndex={onRow ? 0 : undefined}
              onKeyDown={(event) => {
                if (onRow && (event.key === "Enter" || event.key === " ")) {
                  event.preventDefault();
                  onRow(row);
                }
              }}
            >
              {row.map((cell, i) => (
                <td key={`${row[0]}-${i}`}>
                  {cell === "Ready" ||
                  cell === "Healthy" ||
                  cell === "Stale" ||
                  cell === "Pending" ||
                  cell === "Running" ||
                  cell === "Verified" ? (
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
  const [scenarioId, setScenarioId] = useState<string>(safetyScenarios[0].id);
  const [campaignName, setCampaignName] = useState("Linux maintenance demonstration");
  const [campaignCluster, setCampaignCluster] = useState("production-east");
  const [campaignNode, setCampaignNode] = useState("worker-01");
  const [campaignOperation, setCampaignOperation] = useState("Linux package maintenance");
  const [campaignCreated, setCampaignCreated] = useState(false);
  const [selectedNode, setSelectedNode] = useState(nodes[0]);
  const [selectedCluster, setSelectedCluster] = useState(clusters[0]);
  const [mobileNav, setMobileNav] = useState(false);
  function advance() {
    setPhase((value) => Math.min(value + 1, campaignSteps.length - 1));
  }
  function reset() {
    setPhase(0);
    setScenarioId(safetyScenarios[0].id);
    setCampaignName("Linux maintenance demonstration");
    setCampaignCluster("production-east");
    setCampaignNode("worker-01");
    setCampaignOperation("Linux package maintenance");
    setCampaignCreated(false);
    setSelectedNode(nodes[0]);
    setSelectedCluster(clusters[0]);
    setMobileNav(false);
    setView("Overview");
  }
  function createSampleCampaign(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCampaignCreated(true);
    setPhase(0);
    setView("Campaigns");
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
    "Campaign planning": "Campaign planning",
    Campaigns: "Campaigns",
    "Approval review": "Approval review",
    "Execution timeline": "Execution timeline",
    "Recovery & verification": "Recovery & verification",
    "Audit history": "Audit history",
    "Safety scenarios": "Safety scenarios",
  };
  const activeScenario = safetyScenarios.find((scenario) => scenario.id === scenarioId)!;
  const campaignStatus =
    phase === 0 ? "Pending" : phase >= 5 ? "Verified" : phase === 1 ? "Approved" : "Running";
  return (
    <div className="demo-product-shell">
      <div className="demo-legal-banner">
        <div>
          <span className="demo-live-indicator" />
          DEMO ENVIRONMENT <span className="demo-banner-divider">/</span> SAMPLE DATA{" "}
          <span className="demo-banner-divider">/</span> NOT CONNECTED TO LIVE INFRASTRUCTURE
        </div>
        <button onClick={reset}>
          <RotateCcw size={13} />
          Reset demo
        </button>
      </div>
      <div className="demo-app">
        <aside className={`demo-sidebar ${mobileNav ? "open" : ""}`}>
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
            <span>ACTIVE ORGANIZATION</span>
            <b>Acme Infrastructure</b>
            <ChevronDown size={14} />
          </div>
          <span className="demo-nav-title">OPERATIONS</span>
          <nav aria-label="Demo navigation">
            {menu.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className={view === label ? "active" : ""}
                onClick={() => {
                  setView(label);
                  setMobileNav(false);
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
            aria-label="Close demo navigation"
            className="demo-nav-backdrop"
            onClick={() => setMobileNav(false)}
          />
        )}
        <main className="demo-main">
          <div className="demo-topbar">
            <button
              aria-label="Open demo navigation"
              className="demo-mobile-menu"
              onClick={() => setMobileNav(!mobileNav)}
            >
              <ChevronDown size={16} />
            </button>
            <div className="demo-crumb">
              Acme Infrastructure <ChevronRight size={13} />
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
                {view === "Safety scenarios"
                  ? "Explore why a sample maintenance operation proceeds, pauses, or needs operator review."
                  : "Infrastructure inventory and operational activity for Acme Infrastructure."}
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
                    value={phase >= 3 && phase < 5 ? "1" : "0"}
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
                        <b>Linux maintenance demonstration</b>
                        <span>production-east · 3 workers</span>
                        <small>
                          <Clock3 size={12} />
                          {phase === 0
                            ? "Awaiting independent approval"
                            : campaignSteps[Math.min(phase, 5)]}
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
            {view === "Campaigns" && (
              <>
                <div className="demo-campaign-header">
                  <div className="campaign-large-icon">
                    <Workflow size={19} />
                  </div>
                  <div>
                    <span>CAMPAIGN · {campaignCreated ? "SAMPLE-CAM-002" : "SAMPLE-CAM-001"}</span>
                    <h2>{campaignName}</h2>
                    <p>
                      {campaignOperation} · {campaignStatus.toLowerCase()}
                    </p>
                  </div>
                  <StatusBadge>{campaignStatus}</StatusBadge>
                </div>
                <section className="demo-panel">
                  <div className="demo-panel-heading">
                    <div>
                      <h2>Campaign plan</h2>
                      <p>Explicit targets and a sample maintenance sequence</p>
                    </div>
                    <span className="demo-pill">ILLUSTRATIVE</span>
                  </div>
                  <div className="campaign-targets">
                    <span>
                      <Network size={14} />
                      TARGET CLUSTER
                    </span>
                    <b>{campaignCluster}</b>
                    <span>
                      <Server size={14} />
                      TARGET NODES
                    </span>
                    <b>{campaignNode}</b>
                  </div>
                  <DemoTimeline phase={phase} />
                </section>
                <section className="demo-panel demo-policy-panel">
                  <div className="demo-panel-heading">
                    <div>
                      <h2>Resolved sample policy</h2>
                      <p>Illustrative result for this fictional target set</p>
                    </div>
                    <StatusBadge>Sample only</StatusBadge>
                  </div>
                  <div className="demo-policy-grid">
                    <div>
                      <span>POLICY</span>
                      <b>standard-worker-maintenance</b>
                      <small>Resolved from sample cluster labels</small>
                    </div>
                    <div>
                      <span>APPROVAL</span>
                      <b>Separate reviewer required</b>
                      <small>Shown as a workflow step, never auto-approved</small>
                    </div>
                    <div>
                      <span>WINDOW</span>
                      <b>Next sample window · 22:00–23:00 UTC</b>
                      <small>Fictional maintenance window</small>
                    </div>
                    <div>
                      <span>PREFLIGHT</span>
                      <b>Sample inventory and identity</b>
                      <small>Not an actual host qualification result</small>
                    </div>
                  </div>
                </section>
                <button
                  className="button button-secondary demo-scenario-link"
                  onClick={() => setView("Campaign planning")}
                >
                  {campaignCreated ? "Draft another sample campaign" : "Create a sample campaign"}
                  <ArrowRight size={14} />
                </button>
                <div className="demo-inline-note prominent">
                  <CircleAlert size={15} />
                  This product tour only changes its local sample state. It does not connect to a
                  backend or execute infrastructure work.
                </div>
              </>
            )}
            {view === "Campaign planning" && (
              <form className="demo-panel demo-campaign-form" onSubmit={createSampleCampaign}>
                <div className="demo-panel-heading">
                  <div>
                    <h2>Plan a maintenance campaign</h2>
                    <p>Guided sample workflow · all values stay in this browser session</p>
                  </div>
                  <StatusBadge>Simulation only</StatusBadge>
                </div>
                <label>
                  Campaign name
                  <input
                    required
                    value={campaignName}
                    maxLength={100}
                    onChange={(event) => setCampaignName(event.target.value)}
                  />
                </label>
                <div className="demo-form-grid">
                  <label>
                    Target cluster
                    <select
                      value={campaignCluster}
                      onChange={(event) => {
                        const nextCluster = event.target.value;
                        setCampaignCluster(nextCluster);
                        setCampaignNode(
                          nodes.find(
                            (node) => node.cluster === nextCluster && node.role === "Worker",
                          )?.name ?? "",
                        );
                      }}
                    >
                      {clusters.map((cluster) => (
                        <option key={cluster.name} value={cluster.name}>
                          {cluster.name} · {cluster.status}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Maintenance operation
                    <select
                      value={campaignOperation}
                      onChange={(event) => setCampaignOperation(event.target.value)}
                    >
                      <option>Linux package maintenance</option>
                      <option>Kubernetes worker maintenance</option>
                    </select>
                  </label>
                </div>
                <label>
                  Target worker
                  <select
                    value={campaignNode}
                    onChange={(event) => setCampaignNode(event.target.value)}
                    required
                  >
                    {nodes
                      .filter((node) => node.cluster === campaignCluster && node.role === "Worker")
                      .map((node) => (
                        <option key={node.name} value={node.name}>
                          {node.name} · {node.status} · {node.lastSeen}
                        </option>
                      ))}
                  </select>
                </label>
                <section
                  className="demo-policy-summary"
                  aria-label="Resolved sample policy and preflight"
                >
                  <h3>Resolved sample policy and preflight</h3>
                  <dl>
                    <div>
                      <dt>Policy</dt>
                      <dd>standard-worker-maintenance · resolved from sample cluster</dd>
                    </div>
                    <div>
                      <dt>Window</dt>
                      <dd>Next sample window · 22:00–23:00 UTC</dd>
                    </div>
                    <div>
                      <dt>Approval</dt>
                      <dd>Independent reviewer required before scheduling</dd>
                    </div>
                    <div>
                      <dt>Inventory</dt>
                      <dd>
                        {clusters.find((cluster) => cluster.name === campaignCluster)?.status ===
                        "Healthy"
                          ? "Current sample report · identity matches"
                          : "Stale sample report · blocked until refreshed"}
                      </dd>
                    </div>
                    <div>
                      <dt>Safety</dt>
                      <dd>
                        {campaignCluster === "staging-east"
                          ? "Blocked: inventory freshness is unknown"
                          : "Sample PDB and local-volume checks pass for this target"}
                      </dd>
                    </div>
                  </dl>
                </section>
                <p className="demo-inline-note">
                  <LockKeyhole size={14} /> Creating this sample changes only local demo state. It
                  cannot submit a live operation or approval.
                </p>
                <button
                  className="button button-primary"
                  type="submit"
                  disabled={
                    clusters.find((cluster) => cluster.name === campaignCluster)?.status !==
                    "Healthy"
                  }
                >
                  Create simulated campaign <ArrowRight size={14} />
                </button>
              </form>
            )}
            {view === "Safety scenarios" && (
              <>
                <div className="demo-scenario-layout">
                  <section
                    className="demo-panel demo-scenario-picker"
                    aria-label="Safety scenarios"
                  >
                    <div className="demo-panel-heading">
                      <div>
                        <h2>Choose a scenario</h2>
                        <p>Each choice changes local sample presentation only</p>
                      </div>
                      <CircleAlert size={17} />
                    </div>
                    <div className="demo-scenario-list">
                      {safetyScenarios.map((scenario) => (
                        <button
                          key={scenario.id}
                          className={scenarioId === scenario.id ? "active" : ""}
                          aria-pressed={scenarioId === scenario.id}
                          onClick={() => setScenarioId(scenario.id)}
                        >
                          <span>{scenario.title}</span>
                          <small>{scenario.classification}</small>
                        </button>
                      ))}
                    </div>
                  </section>
                  <section className="demo-panel demo-scenario-detail" aria-live="polite">
                    <span className="demo-panel-kicker">FICTIONAL SAFETY SCENARIO</span>
                    <h2>{activeScenario.title}</h2>
                    <StatusBadge
                      tone={
                        activeScenario.classification === "IMPLEMENTED CONTROL"
                          ? "green"
                          : activeScenario.classification === "QUALIFICATION PENDING"
                            ? "amber"
                            : "gray"
                      }
                    >
                      {activeScenario.classification}
                    </StatusBadge>
                    <div className="demo-scenario-result">
                      <CircleAlert size={17} />
                      <p>{activeScenario.outcome}</p>
                    </div>
                    <dl>
                      <div>
                        <dt>Affected target</dt>
                        <dd>{activeScenario.affected}</dd>
                      </div>
                      <div>
                        <dt>Why Kordex stops or waits</dt>
                        <dd>{activeScenario.why}</dd>
                      </div>
                      <div>
                        <dt>Operator next step</dt>
                        <dd>{activeScenario.operator}</dd>
                      </div>
                    </dl>
                    <div className="demo-inline-note">
                      <LockKeyhole size={14} /> This is synthetic data in browser memory. No API or
                      infrastructure command is called.
                    </div>
                    {activeScenario.destination !== "Safety scenarios" && (
                      <button
                        className="button button-secondary demo-scenario-link"
                        onClick={() => setView(activeScenario.destination as View)}
                      >
                        Open {activeScenario.destination} <ArrowRight size={14} />
                      </button>
                    )}
                  </section>
                </div>
                <div className="demo-inline-note prominent">
                  Implemented controls are distinguished from qualification-pending and illustrative
                  workflows. Product-tour results are never qualification evidence.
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
                      <b>Linux maintenance demonstration</b>
                    </div>
                    <div>
                      <span>Targets</span>
                      <b>3 worker nodes · production-east</b>
                    </div>
                    <div>
                      <span>Current state</span>
                      <StatusBadge>{phase === 0 ? "Pending" : "Approved"}</StatusBadge>
                    </div>
                    <div>
                      <span>Approver</span>
                      <b>
                        {phase === 0 ? "Awaiting a separate actor" : "Sample approver · simulated"}
                      </b>
                    </div>
                  </div>
                  <button className="button button-primary" onClick={advance} disabled={phase >= 1}>
                    {phase >= 1 ? (
                      <>
                        <Check size={15} />
                        Approval simulated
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
                      <p>Simulated progress for Linux maintenance demonstration</p>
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
                    disabled={phase === 0 || phase >= 5}
                    onClick={advance}
                  >
                    {phase === 0 ? (
                      "Approval required in demo"
                    ) : phase >= 5 ? (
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
                    className={`recovery-state-icon ${phase >= 5 ? "complete" : phase >= 3 ? "attention" : "waiting"}`}
                  >
                    {phase >= 5 ? (
                      <CircleCheck size={20} />
                    ) : phase >= 3 ? (
                      <ShieldCheck size={20} />
                    ) : (
                      <Clock3 size={20} />
                    )}
                  </div>
                  <span className="demo-panel-kicker">
                    {phase >= 5
                      ? "SIMULATED VERIFICATION"
                      : phase >= 3
                        ? "SIMULATED RECOVERY CHECK"
                        : "NO RECOVERY EVENT IN SAMPLE"}
                  </span>
                  <h2>
                    {phase >= 5
                      ? "Sample workflow verified"
                      : phase >= 3
                        ? "Recovery checks in progress"
                        : "Nothing requires recovery"}
                  </h2>
                  <p>
                    {phase >= 5
                      ? "The demo reached its final sample state. This is not evidence from an actual node or operation."
                      : phase >= 3
                        ? "The simulation shows a verification stage. No node was drained, rebooted, recovered, or checked against a cluster."
                        : "Advance the campaign simulation to explore how a recovery and verification status is presented."}
                  </p>
                  <div className="recovery-checks">
                    <div>
                      <span className={phase >= 5 ? "check-ok" : ""}>
                        {phase >= 5 ? <Check size={13} /> : <Clock3 size={13} />}
                      </span>
                      <b>Node readiness report</b>
                      <small>
                        {phase >= 5 ? "Sample state: ready" : "Waiting for sample workflow"}
                      </small>
                    </div>
                    <div>
                      <span className={phase >= 5 ? "check-ok" : ""}>
                        {phase >= 5 ? <Check size={13} /> : <Clock3 size={13} />}
                      </span>
                      <b>Operation checkpoint</b>
                      <small>{phase >= 5 ? "Sample state: recorded" : "Not yet recorded"}</small>
                    </div>
                    <div>
                      <span className={phase >= 5 ? "check-ok" : ""}>
                        {phase >= 5 ? <Check size={13} /> : <Clock3 size={13} />}
                      </span>
                      <b>Human review</b>
                      <small>
                        {phase >= 5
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
                      text="Linux maintenance demonstration · 3 explicit targets"
                      time="09:14:22"
                    />
                    <AuditRow
                      icon={Network}
                      title="Inventory report received"
                      text="production-east · agent heartbeat · sample event"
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
                    {phase >= 2 && (
                      <AuditRow
                        icon={Workflow}
                        title="Execution step advanced"
                        text="Demo state only · no operation dispatched"
                        time="09:20:13"
                      />
                    )}
                    {phase >= 5 && (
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
              Acme Infrastructure <span>·</span> Demo organization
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
