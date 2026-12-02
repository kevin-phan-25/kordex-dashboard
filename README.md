# Kordex Fleet Platform — Public Website

This repository is the **Kordex Fleet Platform — Public Website**, not the authenticated Kordex Operations Console. The Operations Console frontend lives in `kordex/dashboard/` in the separate core repository. This website contains marketing, architecture, documentation, feature and integration catalogs, and an isolated simulated product tour. It does not call live infrastructure APIs.

## Product accuracy

The adjacent `kordex` repository was inspected read-only as the product source of truth. Current site copy reflects its implementation and qualification records:

- Fleet inventory, signed approval-driven campaigns, and constrained stateless-worker drain/recovery are implemented.
- M3 host upgrade qualification requires 11 scenarios each on Debian 13 Trixie at an explicitly approved exact point release (the current handoff specifies 13.8) and genuine RHEL 9.8 or later at an approved exact image/minor. No exact guest/image identities are recorded in the qualification matrix. All 22 real-host rows remain NOT RUN, 0/22 scenarios are accepted, and M3 is NOT COMPLETE. Execution gates remain off. Ubuntu 24.04 is supplemental only.
- The proposed product direction is a free, useful Community Edition and a commercial Enterprise Edition sharing one core. Production safety, trust, recovery, and emergency operations are never paid features. This website does not announce finalized software license terms, pricing, or available edition packages; Enterprise feature boundaries remain proposed.
- Fixtures, simulators, and Kubernetes envtest results do not count as real-host qualification. M4, M5, and M6 remain gated until their required preceding milestones are accepted.
- GKE node-pool upgrade qualification remains deferred until the Debian and RHEL M3 evidence is accepted; it is not production-qualified.
- A target-bound, fail-closed control-plane deployment workflow is implemented for a customer-operated Kubernetes environment, but it requires an immutable signed release and customer inputs and has not been run against a customer target.
- Kordex-side customer trust-state verification and compare-and-swap client tooling have synthetic conformance coverage. No customer backend or durable replay-registry service has been selected or independently verified.
- Private networking, customer PKI and network-policy enforcement, disconnected installation, offline dependency closure, and production deployment still require deployment-specific evidence.
- Agent requests use enrolled Ed25519 signatures over HTTPS. User OIDC identity and organization authorization are enforced by the management API. The Kubernetes operator retains local safety and recovery responsibilities.
- The product tour uses fictional sample records and local state only. Campaign planning, policy resolution, approval, blockers, execution states, recovery, and audit are simulated and send no requests to Kordex services.
- The homepage `View source` link points to the public Kordex repository; it does not claim an owner-approved open-source license.
- When no reviewed contact endpoint is configured, the website displays an informational state and collects no inquiry data.
- No public-safe versioned product-status document has been published by the core repository yet. The test fixture validates the consumer contract only and is not rendered as verified status.

No customer metrics, testimonials, company details, or security certifications are claimed.

## Requirements

- Node.js 22.14 or newer
- npm 10 or newer

## Environment

Copy `.env.example` to `.env.local` and set only the values used by this deployment.

| Variable                       | Purpose                                                | Default                       |
| ------------------------------ | ------------------------------------------------------ | ----------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Canonical site origin, metadata, and sitemap           | `http://localhost:3000`       |
| `NEXT_PUBLIC_PRODUCT_NAME`     | Public product name in metadata and social cards       | `Kordex Fleet Platform`       |
| `NEXT_PUBLIC_CONSOLE_URL`      | Existing console destination for the navigation action | `/product-tour` when unset    |
| `NEXT_PUBLIC_DOCS_URL`         | Optional documentation destination override            | This site's `/docs`           |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Reviewed JSON POST endpoint for contact inquiries      | Unset; collection is disabled |

The contact integration must accept JSON `{ "name", "email", "inquiry", "message" }` and return a 2xx status for success. Configure it only with a reviewed endpoint and update the privacy disclosure for its actual handling and retention. Do not add credentials, signing keys, OIDC secrets, enrollment tokens, or private certificates to public environment variables.

## Development

```sh
cd /home/cyanide/dev/github/kordex-dashboard
npm ci
npm run dev
```

Run the command from this standalone repository root, not from the Operations Console directory in the core repository. Open `http://localhost:3000` or `http://127.0.0.1:3000`. If that port is occupied, choose another explicitly:

```sh
npm run dev -- --port 3001
```

## Verification

```sh
npm test
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

`test:e2e` builds the site and runs Playwright against the production server on port 3111 in desktop, tablet, and mobile Chromium viewports. It uses a dedicated port and starts its own server so it cannot accidentally verify a different Kordex checkout. Playwright's Chromium browser must be installed once with `npx playwright install chromium`.

The E2E suite covers every requested public route, navigation, theme preference and persistence, architecture selection, documentation search, isolated product-tour scenarios, the disabled unconfigured contact state, SEO endpoints, internal links, responsive overflow, and axe checks in both themes.

The `status:validate` build step checks the versioned status-contract fixture, ensures fixture data is not imported by website code, and guards the currently verified M3 disclosure. When a reviewed `product-status/public-status.approved.json` snapshot exists, it also checks public M3 claims against its pinned provenance. To fetch a candidate from an approved core document, run `npm run status:refresh -- --commit=<full-core-sha> --path=<approved-docs-json-path>`. Refresh never changes published copy; candidate review and local snapshot changes are explicit.

### Recorded result for this branch — 2026-11-23

- `npm ci` completed; npm reported 0 vulnerabilities.
- `npm run format:check`, `npm run typecheck`, `npm run lint`, and `npm test` passed; the unit suite reported 4/4 passing.
- `npm run test:e2e` completed the production build and passed all 36 Playwright checks across desktop, tablet, and mobile.
- The browser suite verified routes, navigation, internal links, SEO endpoints, responsive overflow, documentation search, the isolated demo, and contact form behavior. Axe reported no critical or serious violations on the scanned key pages.
- The standalone development server was started on port 3001 while port 3000 remained occupied. All seven requested routes returned HTTP 200 with their updated content; browser checks on `localhost` and `127.0.0.1` found no console or page errors.
- `git diff --check` passed during the final audit.

These are local verification results, not a deployment or certification claim.

### Core status refresh verification — 2026-12-01

- `npm run format:check`, `npm run typecheck`, and `npm run lint` passed.
- `npm test` passed all 4 unit/content checks.
- `npm run test:e2e` completed the production build and passed all 36 Playwright checks across desktop, tablet, and mobile, including route, navigation, documentation search, isolated-demo, contact-form, responsive overflow, and axe checks.
- `git diff --check` passed. No dependencies were installed and no production deployment or real-host qualification was performed.

These local verification results do not change the M3 qualification status.

### WEB-001 verification — 2026-12-02

- `npm run format:check`, `npm run typecheck`, and `npm run lint` passed.
- `npm test` passed all 12 content, product-boundary, and status-contract checks.
- `npm audit` reported 0 vulnerabilities. The transitive `cross-spawn` advisory found during clean install was resolved in the lockfile; no direct dependency or package manifest change was needed.
- `npm run test:e2e` built the production application and passed all 48 Playwright checks across desktop, tablet, and mobile Chromium viewports. The checks include all public routes, new Features and Integrations pages, internal links, navigation, demo isolation, metadata, responsive overflow, and axe WCAG 2.0/2.1/2.2 A/AA scans on nine key pages. Axe found no violations in those scanned states.
- The E2E server uses port 3111 with reuse disabled. This avoids accidentally checking a stale server from the separate Operations Console checkout.
- Vercel completed the feature-branch preview deployment at `https://kordex-dashboard-git-dashboard-web-001-publ-5eb631-kphan25-6763.vercel.app/`. An anonymous HTTP request redirects to Vercel SSO, so the preview requires authorized Vercel access. No production deployment or real-host qualification was performed.

These checks establish frontend behavior for this branch only. They do not qualify infrastructure operations or change M3 status.

### WEB-002 product experience verification — 2026-12-02

- Added system/light/dark theme selection with local persistence and a pre-render bootstrap. System preference updates are followed without changing saved user selection.
- Expanded the existing product tour with local campaign planning, selected target and operation, resolved sample policy, independent approval, ValidateOnly preflight, a safe-drain timeline, recovery and reset. Sixteen selectable scenarios distinguish implemented controls, qualification-pending behaviors, and illustrative workflows. All records are fictional, and the tour sends no external requests.
- Contact collection is disabled and explanatory when no reviewed delivery endpoint is configured.
- `npm run format:check`, `npm run typecheck`, `npm run lint`, `npm test` (12/12), `npm run build`, `npm run test:e2e` (48/48), and `npm audit` (0 vulnerabilities) passed.
- Axe checks passed on nine key public pages in both themes at desktop, tablet, and mobile viewports. The bundle scan found no private-key headers, credential-bearing database URLs, OIDC client-secret names, cloud credential variables, or enrollment-token names in 15 client JavaScript assets.
- M3 remains NOT COMPLETE: 0/22 real-host scenarios accepted; all 22 remain NOT RUN. The fixture is test-only. No live infrastructure, contact destination, or core repository was changed.

## Public website roadmap status — 2026-12-02

- **WEB-001 — Public foundation:** Pages, navigation, product claims, accessibility, metadata, and responsive layout are implemented. The feature branch is already based on website `main`; owner review and pull-request integration are still pending.
- **WEB-002 — Simulated product tour:** Guided campaign drafting, policy resolution, independent approval, ValidateOnly preflight, operation phases, safety blockers, recovery, audit, and reset run entirely in local synthetic browser state.
- **WEB-003 — Operations Console:** The authenticated console belongs to `kordex/dashboard/` in the separate core repository. This public website does not duplicate its workflows or call live infrastructure APIs.
- **WEB-004 — Editions:** Community and Enterprise remain visible together. Enterprise capabilities and edition boundaries are proposed until AGY supplies an approved public-safe matrix and the owner approves publication.
- **WEB-005 — Documentation and integrations:** Searchable public documentation and capability catalogs are implemented. Version-specific installation commands remain linked to authoritative core documentation. The versioned status contract is pending publication by Codex.
- **WEB-006 — Frontend checks:** Formatting, TypeScript, lint, unit, production build, browser, responsive, accessibility, bundle-pattern, and dependency-audit checks pass for this branch. These results do not establish infrastructure qualification.

## Production build and deployment

```sh
npm ci
npm run build
npm run start -- --port 3000
```

Deploy as a Node.js Next.js application. The current production hostname is `https://kordex-dashboard.vercel.app/`; the production deployment and domain are not changed by this work. Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin and set `NEXT_PUBLIC_CONSOLE_URL` only when an existing console URL is available. The safe unset fallback is `/product-tour`. A public contact destination is optional and must be configured before the form can deliver messages.

The website is statically rendered where possible. It has no database, authentication system, or backend service. No Vercel project configuration or deployment credentials are stored in this repository. The WEB-001 feature-branch preview completed through the existing Git integration; it redirects anonymous requests to Vercel SSO.

## Architecture

- `src/app/` — public routes, metadata, sitemap, robots, and Open Graph image.
- `src/components/` — shared navigation, marketing patterns, architecture visualization, documentation browser, contact form, and sample product tour.
- `src/lib/content.ts` — structured platform, solution, capability, and maturity content.
- `src/lib/product-catalog.ts` — maintained feature and integration status catalog sourced from the core compatibility registry and implementation docs.
- `src/app/globals.css` — design tokens, responsive layouts, and reduced-motion styling.
- `tests/` — Node content checks and Playwright end-to-end/accessibility checks.
- `docs/website-architecture.md` — route, component, and trust-boundary decisions.
- `docs/implementation-plan.md` — repository audit and completed project phases.

The interactive architecture map describes distinct console/API, agent, inbox, operator, and customer-environment boundaries. It does not claim one protocol for every connection.

## Limitations

- The console-style marketing visual is illustrative, not a captured production screenshot. No public Operations Console screenshot asset was supplied.
- Documentation topics summarize verified repository docs and link to their source. This is not a replacement for version-specific deployment runbooks or the OpenAPI specification.
- The contact form has no delivery backend until `NEXT_PUBLIC_CONTACT_ENDPOINT` is configured.
- Hosting, TLS termination, ingress policy, contact endpoint privacy, and production deployment remain the deployer's responsibility.
- The public site does not change or integrate the existing core authentication middleware.
