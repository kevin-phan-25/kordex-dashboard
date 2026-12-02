import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = async (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("all required product routes are represented in the App Router", async () => {
  const fixed = [
    "platform",
    "features",
    "integrations",
    "solutions",
    "architecture",
    "security",
    "docs",
    "roadmap",
    "about",
    "contact",
    "privacy",
    "terms",
    "product-tour",
    "editions",
  ];
  await source("src/app/page.tsx");
  await source("src/app/not-found.tsx");
  for (const route of fixed) await source(`src/app/${route}/page.tsx`);
  await source("src/app/platform/[slug]/page.tsx");
  await source("src/app/solutions/[slug]/page.tsx");
  const content = await source("src/lib/content.ts");
  for (const slug of [
    "fleet-management",
    "orchestration",
    "execution-safety",
    "recovery",
    "enterprise",
    "kubernetes",
    "linux",
    "private-infrastructure",
  ])
    assert.ok(content.includes(`slug: "${slug}"`), `${slug} content exists`);
});

test("feature and integration catalogs distinguish implementation from qualification", async () => {
  const catalog = await source("src/lib/product-catalog.ts");
  const features = await source("src/app/features/page.tsx");
  const integrations = await source("src/app/integrations/page.tsx");
  assert.match(catalog, /Kubernetes cluster inventory/);
  assert.match(catalog, /Debian 13 Trixie/);
  assert.match(catalog, /RHEL 9\.8 or later/);
  assert.match(catalog, /EKS · AKS/);
  assert.match(catalog, /Proxmox · VMware · bare metal/);
  assert.match(catalog, /"UNVERIFIED"/);
  assert.match(features, /backend and local operator remain authoritative/);
  assert.match(integrations, /No Kubernetes distribution is currently qualified/);
  assert.match(integrations, /0\/22 are accepted/);
});

test("edition messaging keeps safety shared and commercial features proposed", async () => {
  const editions = await source("src/app/editions/page.tsx");
  const home = await source("src/app/page.tsx");
  const all = `${editions}\n${home}`.replace(/\s+/g, " ");
  assert.match(all, /Community Edition/);
  assert.match(all, /Enterprise Edition/);
  assert.match(all, /INTENDED FREE/);
  assert.match(all, /COMMERCIAL DIRECTION/);
  assert.match(all, /Production safety is never a paid feature/);
  assert.match(all, /M3 remains NOT COMPLETE, with 0\/22/);
  assert.match(all, /No arbitrary node or cluster cap/);
  assert.match(all, /not finalized/);
});

test("demo labels isolate it from live infrastructure", async () => {
  const tour = await source("src/components/product-tour.tsx");
  assert.match(tour, /NOT CONNECTED TO LIVE INFRASTRUCTURE/);
  assert.match(tour, /local sample state/);
  assert.doesNotMatch(tour, /fetch\(/);
});

test("product maturity copy keeps upgrade paths unqualified", async () => {
  const overview = await source("src/app/page.tsx");
  const content = await source("src/lib/content.ts");
  assert.match(`${overview}\n${content}`, /not production-qualified/i);
  assert.match(content, /No host upgrade executor is production-qualified/);
});

test("qualification copy keeps real-host evidence and later milestones gated", async () => {
  const roadmap = await source("src/app/roadmap/page.tsx");
  const docs = await source("src/components/docs-browser.tsx");
  const platform = await source("src/app/platform/page.tsx");
  const about = await source("src/app/about/page.tsx");
  const content = await source("src/lib/content.ts");
  const all = `${roadmap}\n${docs}\n${platform}\n${about}\n${content}`;
  assert.match(all, /M3 is NOT COMPLETE/);
  assert.match(all, /0\/22/);
  assert.match(all, /Debian 13/);
  assert.match(all, /approved exact point release/);
  assert.match(all, /current handoff[^\n]*13\.8|current handoff: 13\.8/i);
  assert.match(all, /genuine RHEL 9\.8/);
  assert.match(all, /Ubuntu 24\.04 is supplemental only/);
  assert.match(
    all,
    /fixtures, simulators, and (Kubernetes )?envtest results do not count as real-host qualification/i,
  );
  assert.match(
    all,
    /M4, M5, and M6 remain gated until their required preceding milestones are accepted/,
  );
  assert.match(all, /not real-host qualification/i);
  for (const scenario of [
    "clean-upgrade",
    "cancel-during-executing",
    "cancel-during-reboot",
    "operator-restart-during-executing",
    "ssh-loss-during-apply",
    "partial-package-application",
    "reboot-never-returns",
    "ssh-loss-after-reboot-request",
    "wrong-machine-id",
    "node-replaced-during-recovery",
    "wrong-kernel-after-reboot",
  ]) {
    assert.ok(docs.includes(scenario), `${scenario} is listed in the M3 documentation`);
  }
});
