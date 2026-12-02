export type CatalogStatus =
  "IMPLEMENTED" | "DEMONSTRATED" | "IN QUALIFICATION" | "UNVERIFIED" | "PLANNED" | "UNSUPPORTED";

export type CatalogEntry = {
  id?: string;
  name: string;
  status: CatalogStatus;
  detail: string;
};

export type CatalogGroup = {
  title: string;
  context: string;
  entries: CatalogEntry[];
};

export const featureGroups: CatalogGroup[] = [
  {
    title: "Operational core",
    context: "Implemented in the current platform",
    entries: [
      {
        id: "fleet.inventory",
        name: "Fleet inventory",
        status: "IMPLEMENTED",
        detail:
          "Organization-scoped clusters and nodes, agent heartbeats, identity hints, and freshness.",
      },
      {
        id: "campaign.approval",
        name: "Campaign planning and approvals",
        status: "IMPLEMENTED",
        detail:
          "Target snapshots, policy binding, independent approvals, maintenance windows, and scheduling.",
      },
      {
        name: "Constrained worker maintenance",
        status: "IMPLEMENTED",
        detail:
          "Stateless worker validation, drain, local policy checks, and recovery verification.",
      },
      {
        name: "Trust and audit",
        status: "IMPLEMENTED",
        detail:
          "Enrolled agent signatures, organization authorization, durable operation records, and audit history.",
      },
    ],
  },
  {
    title: "Safety and lifecycle",
    context: "Code exists; applicability remains bounded",
    entries: [
      {
        name: "Workload disruption and local volumes",
        status: "IMPLEMENTED",
        detail:
          "Worker drain checks include PDB and target-local volume blockers. Unknown evidence fails closed.",
      },
      {
        id: "linux.host-upgrade",
        name: "Linux package and reboot",
        status: "IN QUALIFICATION",
        detail:
          "Opt-in and disabled by default. Required Debian 13 and genuine RHEL 9.8+ real-host evidence is not accepted.",
      },
      {
        id: "kubernetes.gke-upgrade",
        name: "GKE node-pool update",
        status: "IN QUALIFICATION",
        detail:
          "A separately gated executor exists; it is unqualified and deferred behind M3 host evidence.",
      },
      {
        name: "Storage and quorum observations",
        status: "IN QUALIFICATION",
        detail:
          "Read-only Rook/Ceph and optional etcd checks do not enable storage or control-plane maintenance.",
      },
    ],
  },
  {
    title: "Expansion areas",
    context: "Not represented as available capabilities",
    entries: [
      {
        name: "Additional provider and OS lifecycle adapters",
        status: "PLANNED",
        detail:
          "New infrastructure targets require implementation, safety review, and their own qualification evidence.",
      },
      {
        name: "Enterprise fleet governance",
        status: "PLANNED",
        detail:
          "Commercial edition boundaries are proposed; multi-tenancy and advanced governance are not shipped here.",
      },
    ],
  },
];

export const integrationGroups: CatalogGroup[] = [
  {
    title: "Kubernetes",
    context:
      "Registry entries describe detection and qualification—not permission to run maintenance.",
    entries: [
      {
        name: "Kubernetes cluster inventory",
        status: "IMPLEMENTED",
        detail:
          "Registration and node inventory are available. Compatibility hints remain advisory.",
      },
      {
        name: "Upstream Kubernetes · K3s · RKE2 · kubeadm",
        status: "UNVERIFIED",
        detail:
          "Distribution, version, operating system, and architecture have no qualified matrix entry.",
      },
      {
        id: "kubernetes.gke-upgrade",
        name: "GKE",
        status: "IN QUALIFICATION",
        detail:
          "Node-pool update is opt-in and unqualified; provider identity hints do not establish support.",
      },
      {
        id: "kubernetes.eks-aks-upgrade",
        name: "EKS · AKS",
        status: "PLANNED",
        detail: "EKS and AKS node-group executors are not implemented.",
      },
      {
        name: "OpenShift · Talos · MicroK8s",
        status: "UNVERIFIED",
        detail: "Current inventory cannot qualify distribution-specific operation behavior.",
      },
    ],
  },
  {
    title: "Linux hosts",
    context:
      "Host package and reboot execution is opt-in, disabled by default, and not production-qualified.",
    entries: [
      {
        name: "Debian 13 Trixie",
        status: "IN QUALIFICATION",
        detail:
          "M3 requires eleven real-host scenarios at an owner-approved exact point release. 0/11 accepted.",
      },
      {
        name: "RHEL 9.8 or later",
        status: "IN QUALIFICATION",
        detail:
          "M3 requires eleven scenarios on a genuine, approved RHEL release and image. 0/11 accepted.",
      },
      {
        name: "Ubuntu 24.04",
        status: "UNVERIFIED",
        detail: "Supplemental coverage only; Ubuntu cannot replace Debian or RHEL M3 evidence.",
      },
      {
        name: "Rocky · AlmaLinux · Fedora · SUSE",
        status: "PLANNED",
        detail: "No distribution-specific production qualification is claimed.",
      },
    ],
  },
  {
    title: "Infrastructure and data services",
    context: "Current integrations are narrow observations, not broad lifecycle support.",
    entries: [
      {
        name: "Rook / Ceph and etcd",
        status: "IN QUALIFICATION",
        detail:
          "Read-only health or quorum evidence only. Storage and control-plane maintenance remain blocked or unsupported.",
      },
      {
        name: "Proxmox · VMware · bare metal",
        status: "PLANNED",
        detail:
          "Provider-specific lifecycle adapters and qualification evidence are not available.",
      },
    ],
  },
];
