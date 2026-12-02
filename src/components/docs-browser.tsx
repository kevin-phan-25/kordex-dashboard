"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Search,
  Shield,
  X,
} from "lucide-react";
import { PageHero } from "./marketing";

type Doc = {
  id: string;
  category: string;
  title: string;
  summary: string;
  sections: { title: string; body: string }[];
  source: string;
};

const docs: Doc[] = [
  {
    id: "what-is-kordex",
    category: "Getting started",
    title: "What is Kordex?",
    summary:
      "Infrastructure lifecycle coordination with centralized visibility and independent local safety.",
    source: "docs/product-vision.md",
    sections: [
      {
        title: "A coordinated operating model",
        body: "Kordex organizes infrastructure inventory, campaign planning, approval, controlled execution, and operational evidence through one management plane.",
      },
      {
        title: "Local execution remains authoritative",
        body: "The management plane coordinates work. The Kubernetes operator performs local safety checks and recovery reconciliation. Unknown evidence remains unknown.",
      },
      {
        title: "Public website and Operations Console",
        body: "This site presents public product information and a simulated product tour. The authenticated Operations Console is a separate frontend in the core repository. The public site does not connect to customer clusters or live Kordex APIs.",
      },
      {
        title: "Evaluate the simulated tour",
        body: "Open the product tour from navigation. Its Acme Infrastructure inventory, campaigns, approvals, blockers, and audit events are fictional browser state. Reset demo returns every view to its original sample state; no command or API request is sent.",
      },
      {
        title: "Current qualification",
        body: "Inventory, signed approval-driven campaigns, and constrained stateless-worker drain/recovery are implemented. M3 host qualification requires 11 real-host scenarios each on Debian 13 Trixie at an approved exact point release (current handoff: 13.8) and genuine RHEL 9.8+ at an approved exact image/minor; all 22 rows remain NOT RUN, 0/22 are accepted, and M3 is NOT COMPLETE. Ubuntu 24.04 is supplemental only, and GKE node-pool upgrade qualification is deferred until M3 evidence is accepted.",
      },
    ],
  },
  {
    id: "architecture",
    category: "Getting started",
    title: "Architecture overview",
    summary:
      "Understand the console, management plane, agent, operator, and their separate trust boundaries.",
    source: "docs/KORDEX-ENTERPRISE-ARCHITECTURE.md",
    sections: [
      {
        title: "Console and management API",
        body: "The Operations Console uses OIDC and organization-scoped access. It does not receive Kubernetes credentials. The API and scheduler use PostgreSQL for durable inventory, campaigns, reservations, and audit.",
      },
      {
        title: "Agent and operator",
        body: "The agent reports outbound using signed requests. The operator reconciles local maintenance resources and owns the disruption veto and recovery checks.",
      },
      {
        title: "Communication paths",
        body: "Agent reports, durable signed operation delivery, and local Kubernetes API access are distinct paths; they do not share one identical protocol.",
      },
    ],
  },
  {
    id: "core-concepts",
    category: "Getting started",
    title: "Core concepts",
    summary:
      "Organizations, fleets, sites, clusters, inventory freshness, campaigns, and operations.",
    source: "docs/campaigns.md",
    sections: [
      {
        title: "Inventory hierarchy",
        body: "Organization membership scopes access. Sites, fleets, clusters, and nodes provide context for inventory and target planning.",
      },
      {
        title: "Campaigns and operations",
        body: "A campaign contains a reviewed plan and target set. Scheduled work creates durable operations with phase and checkpoint history.",
      },
      {
        title: "Freshness and uncertainty",
        body: "Reports include timestamps and capability context. Stale or unknown evidence does not imply that a target can be safely changed.",
      },
    ],
  },
  {
    id: "installation-overview",
    category: "Getting started",
    title: "Installation overview",
    summary:
      "Choose a documented self-managed deployment path and review its required operational setup.",
    source: "docs/air-gapped-deployment.md",
    sections: [
      {
        title: "Self-managed packaging",
        body: "Helm and Kustomize deployment paths are available for the hub and spoke components. A trusted ingress, certificates, DNS, and deployment-specific settings remain operator responsibilities.",
      },
      {
        title: "Private and offline environments",
        body: "Offline image bundle and artifact tooling is documented. Customer-side connectivity, CNI enforcement, and disconnected upgrade cases still need site validation.",
      },
      {
        title: "Before deployment",
        body: "Review the deployment guide, required network paths, identity setup, backup and restore procedure, and the current qualification status.",
      },
    ],
  },
  {
    id: "deployment",
    category: "Management plane",
    title: "Management plane deployment",
    summary:
      "Deployment options, persistent services, and the boundaries of a self-hosted installation.",
    source: "docs/kustomize-hub.md",
    sections: [
      {
        title: "Control plane services",
        body: "The hub includes the API, scheduler, PostgreSQL-backed state, and Operations Console. Console and API deployment settings are documented in the repository deployment guides.",
      },
      {
        title: "Production configuration",
        body: "Production listeners require OIDC and verified database TLS. Ingress, request limits, external secret handling, and immutable retention need explicit operational configuration.",
      },
    ],
  },
  {
    id: "gated-control-plane-deployment",
    category: "Management plane",
    title: "Gated control-plane deployment",
    summary: "Understand the customer-operated deployment controller and its unverified status.",
    source: "docs/m3-control-plane-deployment.md",
    sections: [
      {
        title: "Fail-closed preflight",
        body: "The controller checks a customer-operated Kubernetes target, signed immutable release provenance, database backup and restore evidence, OIDC, TLS, permissions, and capacity before deployment. Deployment requires target-bound approval.",
      },
      {
        title: "Current evidence boundary",
        body: "The workflow has not been run against a customer target. No customer deployment, migration application, production authentication, or backup restore is claimed.",
      },
    ],
  },
  {
    id: "configuration",
    category: "Management plane",
    title: "Management plane configuration",
    summary:
      "Review deployment configuration sources without copying credentials into manifests or source control.",
    source: "deployments/helm/README.md",
    sections: [
      {
        title: "Configuration ownership",
        body: "Use the chart and Kustomize documentation for supported deployment values and overlays. Keep sensitive values in an external secret manager or an existing Secret.",
      },
      {
        title: "Avoid credential exposure",
        body: "Never place database passwords, signing keys, OIDC client secrets, certificates, or enrollment tokens in public site configuration or committed values files.",
      },
    ],
  },
  {
    id: "authentication",
    category: "Management plane",
    title: "Authentication and organizations",
    summary: "OIDC token contracts, organization membership, and role enforcement.",
    source: "docs/KORDEX-SECURITY-MODEL.md",
    sections: [
      {
        title: "OIDC authentication",
        body: "The default management bearer contract uses OIDC ID tokens. An RFC 9068 JWT access-token mode is also implemented when API and Operations Console are configured together.",
      },
      {
        title: "Organization authorization",
        body: "Viewer, operator, approver, and administrator permissions are enforced by the API. Membership and tenant scope are checked for organization requests.",
      },
      {
        title: "Provider qualification",
        body: "Contract tests do not claim provider-backed login, scope mapping, key rotation, or production identity-provider qualification.",
      },
    ],
  },
  {
    id: "organizations",
    category: "Management plane",
    title: "Organizations and membership",
    summary: "Tenant-scoped membership roles and the management API authorization boundary.",
    source: "docs/KORDEX-SECURITY-MODEL.md",
    sections: [
      {
        title: "Roles",
        body: "The product defines viewer, operator, approver, and administrator roles. Unknown roles fail closed.",
      },
      {
        title: "Tenant scope",
        body: "The API applies organization scope to protected reads and mutations. The UI is not the authorization boundary.",
      },
    ],
  },
  {
    id: "api-overview",
    category: "Management plane",
    title: "API overview",
    summary: "Use the versioned OpenAPI contract and existing API documentation for route details.",
    source: "api/openapi/v1.json",
    sections: [
      {
        title: "Contract source",
        body: "The versioned OpenAPI document is the authoritative API contract. This site summarizes behavior and does not replace its schemas.",
      },
      {
        title: "Authorization",
        body: "The API validates user credentials, organization membership, role requirements, and payloads independently of the Operations Console.",
      },
    ],
  },
  {
    id: "agent-install",
    category: "Agents",
    title: "Agent installation",
    summary: "Install agents through documented deployment charts and site-specific configuration.",
    source: "deployments/helm/README.md",
    sections: [
      {
        title: "Agent role",
        body: "The agent reports outbound identity, heartbeats, node inventory, and durable key/version state to the management API.",
      },
      {
        title: "Credentials",
        body: "Enrollment credentials are short-lived and returned once. Do not store them in Helm values or Git. Follow the deployment guide for secret delivery.",
      },
    ],
  },
  {
    id: "agent-enrollment",
    category: "Agents",
    title: "Agent enrollment and identity",
    summary: "Understand one-time enrollment and signed machine requests.",
    source: "docs/agent-protocol.md",
    sections: [
      {
        title: "Enrollment",
        body: "Cluster enrollment tokens expire after ten minutes and are returned once. Deliver them through an existing Kubernetes Secret.",
      },
      {
        title: "Signed requests",
        body: "Enrolled agent requests use Ed25519 signatures over HTTPS, separate from browser OIDC identity.",
      },
      {
        title: "Optional client certificate",
        body: "Some private relay deployments use a separately configured, fail-closed client certificate path. Review the exact relay and PKI requirements before enabling it.",
      },
    ],
  },
  {
    id: "agent-connectivity",
    category: "Agents",
    title: "Agent connectivity",
    summary: "Review outbound paths, durable delivery, and private connectivity limitations.",
    source: "docs/private-agent-relay-operations.md",
    sections: [
      {
        title: "Outbound communication",
        body: "Agents report to the API and retrieve durable signed work through documented paths. Network and relay deployment details depend on the selected environment.",
      },
      {
        title: "Private connectivity",
        body: "Private routes and restricted-egress manifests require site-specific DNS, address, CA, and network enforcement checks.",
      },
    ],
  },
  {
    id: "operator-install",
    category: "Kubernetes operator",
    title: "Operator installation",
    summary: "Deploy the in-cluster operator using the documented chart or manifests.",
    source: "operator/README.md",
    sections: [
      {
        title: "Operator responsibility",
        body: "The operator reconciles local maintenance resources, evaluates disruption safety, records checkpoints, and verifies recovery.",
      },
      {
        title: "Permissions",
        body: "The operator's effective RBAC is checked for required operations. A startup probe does not continuously monitor later RBAC changes.",
      },
    ],
  },
  {
    id: "maintenance-workflow",
    category: "Kubernetes operator",
    title: "Maintenance workflow and safety",
    summary: "Follow preflight, local safety, execution, and recovery boundaries.",
    source: "docs/maintenance-operator.md",
    sections: [
      {
        title: "Preflight",
        body: "Campaign preview and scheduler admission require fresh policy and capability information. Missing or stale prerequisites fail closed.",
      },
      {
        title: "Local checks",
        body: "The operator remains authoritative for local safety. It does not automatically uncordon or release an operation's reservation when recovery ownership cannot be verified.",
      },
      {
        title: "Qualification",
        body: "Kubernetes maintenance drills do not qualify host package updates, reboots, or provider upgrades.",
      },
    ],
  },
  {
    id: "fleet-inventory",
    category: "Operations",
    title: "Fleet inventory",
    summary: "Interpret node reports, timestamps, advisory hints, and bounded result pages.",
    source: "docs/gke-live-inventory.md",
    sections: [
      {
        title: "Inventory source",
        body: "Agent reports provide node identity and inventory context. Kubernetes platform hints are advisory and may be unknown or mixed.",
      },
      {
        title: "Page boundaries",
        body: "Inventory tables page at a maximum of 200 nodes per request. Summary totals are computed separately; a page count is not a fleet total.",
      },
    ],
  },
  {
    id: "campaigns",
    category: "Operations",
    title: "Campaign planning and approvals",
    summary: "Plan explicit targets, review policy bindings, and collect independent approval.",
    source: "docs/campaigns.md",
    sections: [
      {
        title: "Planning",
        body: "Planning can expand selected sites and fleets to explicit cluster IDs, display included clusters, and bind policy per cluster. Current campaign creation is limited to 500 clusters.",
      },
      {
        title: "Approval",
        body: "The approver must be a separate actor from the campaign creator, editor, and starter. The API enforces this requirement.",
      },
      {
        title: "Concurrency",
        body: "Campaign limits are persisted and shown in preview and start review. Server admission is authoritative.",
      },
    ],
  },
  {
    id: "execution",
    category: "Operations",
    title: "Execution and operation history",
    summary: "Inspect current phase, checkpoints, receipts, and safe terminal outcomes.",
    source: "docs/campaign-verification.md",
    sections: [
      {
        title: "Durable state",
        body: "Operation history contains durable phase and checkpoint context and can be inspected through the organization-scoped Operations Console.",
      },
      {
        title: "Blocked outcomes",
        body: "Blocked and recovery-required states preserve uncertainty and request intervention. They are not equivalent to automatic rollback or successful recovery.",
      },
    ],
  },
  {
    id: "audit",
    category: "Operations",
    title: "Audit records and export",
    summary: "Review audit events and understand export and integrity-check boundaries.",
    source: "docs/phase6-hardening.md",
    sections: [
      {
        title: "Audit records",
        body: "The management plane records authorized operational events and provides organization-scoped audit views.",
      },
      {
        title: "Export verification",
        body: "An export digest detects accidental changes. A digest alone is not a signature or independent immutable checkpoint; preserve a high-water event ID separately.",
      },
    ],
  },
  {
    id: "m3-host-qualification",
    category: "Operations",
    title: "M3 host upgrade qualification",
    summary:
      "Review the required Debian 13.8 and genuine RHEL 9.8+ scenario sets and their current evidence state.",
    source: "docs/production-upgrade-requirements.md",
    sections: [
      {
        title: "Required profiles",
        body: "M3 requires all 11 canonical cases on Debian 13 Trixie at an explicitly approved exact point release (the current handoff specifies 13.8) and genuine RHEL 9.8 or later at an approved exact image/minor. The exact guest and image identities are not recorded in the current qualification matrix. Ubuntu 24.04 is supplemental only and cannot substitute for either profile.",
      },
      {
        title: "Required scenario set",
        body: "clean-upgrade; cancel-during-executing; cancel-during-reboot; operator-restart-during-executing; ssh-loss-during-apply; partial-package-application; reboot-never-returns; ssh-loss-after-reboot-request; wrong-machine-id; node-replaced-during-recovery; wrong-kernel-after-reboot.",
      },
      {
        title: "Qualification state",
        body: "All 22 real-host rows remain NOT RUN, 0/22 are accepted, and M3 is NOT COMPLETE. The controller validates evidence inputs and emits the matrix but does not invoke hosts or accept caller-supplied results. Fixtures, simulators, and envtest results do not count as real-host qualification. M4, M5, and M6 remain gated until their required preceding milestones are accepted. Tooling implementation is not real-host qualification; execution gates remain off.",
      },
    ],
  },
  {
    id: "security-overview",
    category: "Security",
    title: "Security architecture",
    summary: "Review authentication, authorization, identity, and residual risks.",
    source: "docs/KORDEX-SECURITY-MODEL.md",
    sections: [
      {
        title: "Separate user and machine identity",
        body: "Browser users authenticate through the configured OIDC contract. Agents use enrolled Ed25519 identity. Local Kubernetes authorization remains independent.",
      },
      {
        title: "Credentials stay bounded",
        body: "Operations Console tokens are stored in encrypted HTTP-only sessions. The Console receives no Kubernetes credentials. Enrollment tokens expire and are returned once.",
      },
      {
        title: "Residual work",
        body: "Provider-backed identity review, key rotation, ingress-level controls, customer PKI, immutable retention, and live network-policy evidence remain deployment or qualification work.",
      },
    ],
  },
  {
    id: "customer-trust-state",
    category: "Security",
    title: "Customer trust-state integration",
    summary:
      "Understand Kordex's signed receipt contract and the missing customer service qualification.",
    source: "docs/m3-trust-state-adapter.md",
    sections: [
      {
        title: "Implemented client contract",
        body: "Kordex provides customer-rooted signed-receipt verification, a compare-and-swap client contract, root-signed backend configuration binding, and synthetic conformance tests.",
      },
      {
        title: "Customer implementation is absent",
        body: "No customer backend has been selected or independently verified, and a durable replay registry remains unimplemented as a customer service. Synthetic tests are not customer integration evidence.",
      },
    ],
  },
  {
    id: "network",
    category: "Security",
    title: "Network requirements",
    summary: "Map allowed communication paths and the site-specific validation still required.",
    source: "docs/private-management-connectivity-architecture.md",
    sections: [
      {
        title: "Distinct paths",
        body: "Browser-to-Operations-Console, Operations-Console-to-API, agent-to-management, operator-to-Kubernetes API, and optional relay paths have separate purposes.",
      },
      {
        title: "Deployment validation",
        body: "Restricted-egress manifest endpoint values are placeholders until replaced. DNS selectors, optional dependencies, CNI enforcement, and live customer routes need validation.",
      },
    ],
  },
  {
    id: "safety",
    category: "Security",
    title: "Operational safeguards",
    summary: "Understand independent approvals, local checks, disabled gates, and recovery fences.",
    source: "docs/failure-recovery.md",
    sections: [
      {
        title: "Independent safeguards",
        body: "Authorization and approval occur in the management plane; signed permits and local operator checks independently constrain execution.",
      },
      {
        title: "Recovery boundaries",
        body: "When reservation ownership or node state cannot be safely established, Kordex retains a fence and reports the blocker for human intervention.",
      },
    ],
  },
];

const categories = [
  "Getting started",
  "Management plane",
  "Agents",
  "Kubernetes operator",
  "Operations",
  "Security",
];
const sourceRoot = "https://github.com/kevin-phan-25/kordex/blob/main/";

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className="docs-code">
      <div>
        <span>REFERENCE</span>
        <button onClick={copy} aria-label="Copy reference path">
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function DocsBrowser() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(docs[0]);
  const matching = useMemo(
    () =>
      docs.filter((doc) =>
        `${doc.title} ${doc.category} ${doc.summary} ${doc.sections.map((section) => section.body).join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  );
  const activeIndex = docs.findIndex((doc) => doc.id === active.id);
  function choose(doc: Doc) {
    setActive(doc);
    document.getElementById("doc-content")?.scrollIntoView({ block: "start", behavior: "smooth" });
  }
  return (
    <>
      <PageHero
        eyebrow="DOCUMENTATION"
        title="Clear answers for the people who run infrastructure."
        description="Explore how Kordex works, what is implemented, and where qualification is still required."
      />
      <section className="shell docs-shell">
        <aside className="docs-sidebar">
          <div className="docs-search">
            <Search size={16} />
            <input
              aria-label="Search documentation"
              placeholder="Search documentation"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button aria-label="Clear search" onClick={() => setQuery("")}>
                <X size={14} />
              </button>
            )}
            <kbd>⌘ K</kbd>
          </div>
          {query ? (
            <div className="docs-results">
              <span className="docs-sidebar-label">{matching.length} SEARCH RESULTS</span>
              {matching.map((doc) => (
                <button
                  className={`docs-result ${active.id === doc.id ? "active" : ""}`}
                  key={doc.id}
                  onClick={() => choose(doc)}
                >
                  <FileText size={14} />
                  <span>
                    <b>{doc.title}</b>
                    <small>{doc.category}</small>
                  </span>
                </button>
              ))}
              {matching.length === 0 && (
                <p className="docs-no-results">
                  No matching topics. Try “campaign”, “agent”, or “security”.
                </p>
              )}
            </div>
          ) : (
            categories.map((category) => (
              <div className="docs-nav-category" key={category}>
                <span className="docs-sidebar-label">{category}</span>
                {docs
                  .filter((doc) => doc.category === category)
                  .map((doc) => (
                    <button
                      className={`docs-nav-link ${active.id === doc.id ? "active" : ""}`}
                      key={doc.id}
                      onClick={() => choose(doc)}
                    >
                      {doc.title}
                    </button>
                  ))}
              </div>
            ))
          )}
        </aside>
        <article className="docs-article" id="doc-content">
          <div className="breadcrumbs">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <Link href="/docs">Documentation</Link>
            <ChevronRight size={13} />
            <span>{active.category}</span>
          </div>
          <div className="docs-category">
            <BookOpen size={14} />
            {active.category}
          </div>
          <h1>{active.title}</h1>
          <p className="docs-summary">{active.summary}</p>
          <div className="docs-article-content">
            {active.sections.map((section, i) => (
              <section key={section.title} id={`section-${i}`}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>
          <CodeBlock code={active.source} />
          <a
            className="docs-source-link"
            href={`${sourceRoot}${active.source}`}
            target="_blank"
            rel="noreferrer"
          >
            Open source documentation <ExternalLink size={14} />
          </a>
          <div className="docs-next-prev">
            <button disabled={activeIndex <= 0} onClick={() => choose(docs[activeIndex - 1])}>
              <ArrowLeft size={14} />
              <span>
                <small>PREVIOUS</small>
                <b>{docs[Math.max(0, activeIndex - 1)].title}</b>
              </span>
            </button>
            <button
              disabled={activeIndex >= docs.length - 1}
              onClick={() => choose(docs[activeIndex + 1])}
            >
              <span>
                <small>NEXT</small>
                <b>{docs[Math.min(docs.length - 1, activeIndex + 1)].title}</b>
              </span>
              <ArrowRight size={14} />
            </button>
          </div>
        </article>
        <aside className="docs-toc">
          <span>ON THIS PAGE</span>
          <a href="#section-0">{active.sections[0]?.title}</a>
          {active.sections.slice(1).map((section, i) => (
            <a key={section.title} href={`#section-${i + 1}`}>
              {section.title}
            </a>
          ))}
          <div className="docs-help">
            <Shield size={15} />
            <b>Need implementation detail?</b>
            <p>Check the source document for exact behavior and version-specific details.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
