# Repository audit and implementation record

## Repository audit

The `kordex-dashboard` checkout was empty apart from Git metadata and had no existing routes, package configuration, deployment files, or components. Work began on `feat/kordex-enterprise-website`.

The sibling core `kordex` repository was present locally and used read-only. Its README and authoritative product docs confirm:

- Inventory, signed approval-driven campaigns, and constrained stateless-worker drain/recovery are implemented.
- Host package/reboot execution and GKE node-pool upgrades are opt-in, disabled by default, and not production-qualified.
- Agent machine identity uses enrolled Ed25519 signatures over HTTPS; browser OIDC identity is distinct.
- PostgreSQL owns inventory, plans, approvals, scheduling reservations, operations, and audit. The local Kubernetes operator owns disruption veto and recovery verification.
- Helm/Kustomize, private relay, restricted egress, and offline packaging paths exist but do not themselves prove a qualified customer deployment.
- No customer screenshots were present in Operations Console public assets; the website therefore labels its product interface as illustrative.

## Execution plan

1. Foundation — Next.js App Router, strict TypeScript, responsive design tokens, semantic structure, metadata, and reusable navigation/footer. **Complete.**
2. Public site — homepage, platform and solution pages, architecture, security, roadmap, documentation, company, contact, privacy, terms, and 404. **Complete.**
3. Product tour — sample-only fleet, node, cluster, campaign, approval, execution, recovery, and audit screens with local interactions. **Complete.**
4. Release readiness — environment documentation, SEO routes, browser tests, responsive checks, accessibility scans, and build/lint/type verification. **Complete.**

## Product-claim safeguards

The marketing product interface is marked illustrative and uses fictional data. The product tour states “DEMO ENVIRONMENT / SAMPLE DATA / NOT CONNECTED TO LIVE INFRASTRUCTURE.” The tour has no backend calls. Contact form feedback reflects HTTP submission outcome and explicitly reports no send when unconfigured. The public site does not add protected console routes or alter core auth.

## Core status refresh — 2026-11-23

The adjacent `kordex` repository was reviewed again in read-only mode. The current M3 qualification requirements supersede older Ubuntu-focused roadmap copy: all eleven real-host scenarios are required on Debian 13 Trixie and all eleven on genuine RHEL 9.8 or later. All 22 canonical rows remain NOT RUN; 0/22 scenarios are accepted, M3 is NOT COMPLETE, and host/provider execution gates remain off. Ubuntu 24.04 is supplemental only; GKE node-pool upgrade qualification is deferred until M3 evidence is accepted.

The core now includes an evidence-manifest qualification controller that emits the rows as NOT RUN; customer-rooted trust-state verifier/client tooling with synthetic conformance tests; and a fail-closed, target-bound control-plane deployment workflow. These are implementation increments, not real-host qualification: no customer trust backend or durable replay-registry service is verified, and no customer control-plane deployment or real-host matrix has been run. The public website copy was refreshed to reflect these boundaries without changing the core repository.

Fixtures, simulators, and Kubernetes envtest results do not count as real-host qualification. M4, M5, and M6 remain gated until their required preceding milestones are accepted.

## Recorded verification — 2026-11-23

- `npm ci` completed with 0 reported vulnerabilities.
- Formatting, TypeScript, and ESLint checks passed.
- Unit tests passed: 4/4.
- `npm run test:e2e` built the production site and passed all 36 Playwright checks across desktop, tablet, and mobile. Axe scans reported no critical or serious violations on the key pages tested.
- The standalone dev server returned HTTP 200 with updated content on the seven requested routes at port 3001; localhost and loopback browser checks had no console or page errors.
- `git diff --check` passed in the final audit.

These local checks do not represent a production deployment, real-host qualification, or certification.

## Core source refresh — 2026-12-01

The public GitHub repository and adjacent local core checkout were reviewed as read-only references. The current core README and production-upgrade requirements agree with the feature boundaries described above: inventory, signed approval-driven campaigns, and constrained stateless-worker drain/recovery are implemented; host package/reboot and GKE node-pool upgrade paths are opt-in, disabled by default, and not production-qualified. Provider-upgrade qualification follows M3.

The current qualification controller reports 22 canonical rows: 11 scenarios for Debian 13 and 11 for genuine RHEL 9.8 or later. All 22 execution and final row states are NOT RUN, with no accepted reviewer decisions. The platform handoff specifies Debian 13.8 but requires the exact guest release and image identity to be bound and independently verified; the current matrix records neither exact OS releases nor selected images. RHEL also requires an approved exact image/minor. M3 therefore remains NOT COMPLETE, with 0/22 scenarios accepted. Ubuntu 24.04 is supplemental only. Fixtures, simulators, and envtest do not count as real-host qualification. M4, M5, and M6 remain gated behind their preceding acceptance requirements.

The docs browser now exposes the canonical scenario IDs and qualification identity requirements. Qualification labels on the homepage state NOT RUN to match the controller. No core files, cloud resources, hosts, or qualification evidence were modified or created.

## Community and Enterprise website direction — 2026-12-01

Added a public Editions page and homepage summary describing the proposed free Community Edition and commercial Enterprise Edition around one shared Kordex core. Production safety, trust, recovery, and emergency controls are presented as shared product policy, never as paid capabilities. The Enterprise list is explicitly proposed, not shipped. The site does not publish license terms, pricing, trials, packages, or entitlements. Current core implementation and M3 qualification state remain separately identified; M3 is NOT COMPLETE with 0/22 accepted real-host scenarios. This is website/product positioning only: it does not implement edition selection, licensing, entitlement checks, or change the core repository.

## WEB-001 public experience — 2026-12-02

Expanded the public site with `/features` and `/integrations`, backed by a typed catalog whose implementation, qualification, unverified, and planned labels are derived from the core compatibility registry and current implementation documents. Updated the homepage to the owner-provided “Maintain any infrastructure. With confidence.” positioning, clarified that the public GitHub source link does not imply an approved open-source license, and made the product name configurable for metadata and social cards. Added bounded read-only API requests for future operational UI work in `docs/api-requests-for-codex.md`; no backend routes or operational functions were added.

Preserved the public-only standalone app boundary and did not modify the authenticated Operations Console in the core repository. The Playwright production server now uses its own port 3111 and does not reuse an already-running server, preventing tests from silently validating the Operations Console or a stale build. Browser, accessibility, responsive, and route evidence is recorded in the README after the final verification run.

## WEB-002 guided product tour — 2026-12-02

Expanded the existing local-only product tour instead of replacing it. Visitors can draft a synthetic campaign by selecting its name, cluster, target worker, and operation; inspect a resolved sample policy and preflight; follow independent approval and a ValidateOnly-to-recovery timeline; review selectable safety scenarios; and reset all sample state. Scenario labels separate implemented controls from qualification-pending and illustrative workflows. The campaign planner blocks a stale sample cluster and all interactions stay in browser memory. Browser tests confirm the tour makes no external requests.

Added explicit visual labels and explanatory steps for enrollment identity, maintenance-window expiry, host mismatch, PDB/local-volume blockers, host-network and placement illustrations, storage uncertainty, reservation conflict, stale package plan, execution failure, recovery verification, and proposed enterprise governance. These simulated outcomes are not qualification evidence.

## WEB-001/WEB-002 themes and product-status contract — 2026-12-02

Added system/light/dark themes with pre-hydration preference application, local persistence, accessible selection, semantic tokens, reduced-motion compatibility, and contrast adjustments verified by axe in both palettes. Added a versioned public status schema and pinned refresh command that writes a candidate only; no source status document from Codex is currently published. A reviewed local snapshot is therefore not present. Builds validate the clearly labeled test fixture contract, keep the M3 NOT COMPLETE / 0 of 22 accepted / 22 NOT RUN guard, reject fixture data in rendered source, and compare public capability catalog maturity with the approved snapshot when one is explicitly checked in.

The WEB-001 branch is already based directly on the standalone website `main`, preserving commits `82f4214` and `b2c53e9`; no merge conflict or merge commit was needed. An actual GitHub pull request and owner-approved merge are still pending. Vercel preview deployments are branch-triggered and require Vercel SSO; production was not changed.
