# Website architecture

## Repository boundary

This repository owns the public Kordex Fleet Platform site and its sample tour. The core `kordex` product repository was inspected read-only for factual claims and was not modified. The site does not proxy to, authenticate against, or call the product API.

## Application shape

The site uses the Next.js App Router, React Server Components for static marketing and reference pages, TypeScript, and a small number of client components for navigation, architecture selection, documentation search, form submission, and the sample tour. CSS tokens and component classes live in `src/app/globals.css`; Lucide React supplies consistent icons. No animation or UI framework dependency is required.

| Route group                                | Implementation                                                               |
| ------------------------------------------ | ---------------------------------------------------------------------------- |
| `/`                                        | Marketing homepage with an illustrative product view                         |
| `/platform`, `/platform/[slug]`            | Overview and four structured capability pages                                |
| `/features`                                | Feature catalog grouped by implementation and qualification status           |
| `/integrations`                            | Provider, Kubernetes, Linux, and storage integration catalog                 |
| `/editions`                                | Proposed free Community and commercial Enterprise product boundaries         |
| `/solutions`, `/solutions/[slug]`          | Solutions overview and four audience/environment pages                       |
| `/architecture`, `/security`, `/roadmap`   | Technical and product-maturity reference pages                               |
| `/docs`                                    | Searchable documentation summaries with category navigation and source links |
| `/product-tour`                            | Browser-only fictional demo state machine                                    |
| `/about`, `/contact`, `/privacy`, `/terms` | Company vision, honest contact integration, and site-scope disclosures       |

## Reusable components

`site.tsx` owns global navigation and footer. `marketing.tsx` supplies page heroes, section headings, capability cards, content rendering, and CTA patterns. `visuals.tsx` contains the conceptual product interface, interactive architecture map, status badges, and selectable workflow timeline. The docs browser, contact form, and demo remain isolated client components because they need local interaction.

## Product data and trust boundaries

Platform claims in `src/lib/content.ts`, security content, and roadmap items were checked against the core repository README, enterprise architecture, security model, implementation roadmap, and production upgrade requirements. Status labels intentionally distinguish implemented code from qualification evidence.

Feature and integration claims are grouped in `src/lib/product-catalog.ts` and rendered by `CapabilityCatalog`. The catalog is descriptive only: registry presence does not qualify a target or authorize an operation. The current core compatibility record lists all Kubernetes distribution rows as Unverified. Debian/RHEL host and GKE provider-upgrade paths remain opt-in, disabled by default, and unqualified.

The editions page presents Community/Enterprise as a proposed commercial architecture, not shipped builds or license enforcement. Safety, trust, recovery, and emergency operations are stated as shared product policy. Enterprise-only items are explicitly proposed; software licensing terms, prices, packages, and feature entitlements are not announced.

The architecture content describes:

- Authenticated Operations Console access through configured OIDC and organization-scoped API authorization.
- PostgreSQL-backed inventory, campaign, scheduler, operation, and audit state.
- Enrolled agent Ed25519 signatures over HTTPS and durable signed operation delivery.
- Local operator checks and Kubernetes API reconciliation.
- Customer-controlled infrastructure boundaries.

The homepage source link goes to the public core repository. Public source availability is not presented as an open-source license grant.

This repository is the Kordex Fleet Platform — Public Website, not the authenticated Kordex Operations Console. The Operations Console remains in the core repository and is not moved, proxied, or reimplemented here. WEB-001 adds public pages only; it preserves the Operations Console `/api/auth/callback` and OIDC deployment boundary by not changing that application.

`src/lib/product-catalog.ts` is the public-safe feature and integration catalog. It distinguishes implemented code from qualification, unverified distribution identity, and planned work. No target is shown as production-qualified without evidence.

## Public status synchronization

`product-status/schema.v1.json` defines the versioned public-safe product-status contract. A refresh pins a full core Git commit and approved document path; validation checks schema and provenance before writing a candidate. Candidate data is never rendered or promoted automatically. A reviewer must explicitly update `product-status/public-status.approved.json` and reconcile website copy. The build fails on M3 claim mismatches when an approved snapshot exists. Until the core publishes this contract, the fixture is test-only and the deterministic build guards the verified M3 state: NOT COMPLETE, 0/22 accepted, and 22 NOT RUN. Workflow details are in `product-status/README.md`.

The theme selector supports system preference, light, and dark. An early page bootstrap applies the saved preference to avoid a theme flash or hydration mismatch; the selection stays in browser storage. Both palettes use semantic CSS tokens and honor reduced motion.

## Deployment boundary

The public production URL returned HTTP 200 during the WEB-001 audit. The website repository contains no tracked `vercel.json`, `.vercel` project link, Vercel CLI configuration, or deployment credential. The WEB-001 feature-branch preview completed through the existing Git integration. Anonymous HTTP access redirects to Vercel SSO, so the preview requires authorized Vercel access; production aliases and DNS are not changed.

The product tour contains no `fetch` or API client. It uses fictional organization, cluster, node, campaign, approval, operation, recovery, and audit values held in React state. Campaign planning, policy resolution, approval, blocking scenarios, execution, and recovery are simulated locally. Advancing the tour never records a real approval or sends an operation; reset restores the original sample state.

## Contact delivery

When `NEXT_PUBLIC_CONTACT_ENDPOINT` is unset, submit produces an explicit “not sent” state. When configured, the browser posts a JSON object with the documented fields and reports success only for a successful HTTP response. The endpoint's service, privacy, validation, and retention behavior must be reviewed and documented by the deployer.

## Rendering, SEO, and accessibility

Marketing routes are statically rendered. Page metadata and canonical paths are route-specific; `robots.txt`, `sitemap.xml`, the SVG favicon, and a generated Open Graph image are provided. Navigation is keyboard-operable, status includes text as well as color, reduced-motion preferences are honored, and product tables can scroll on small viewports.

Playwright uses Chromium desktop and mobile projects. Axe scans key public pages for WCAG 2.0/2.1/2.2 A/AA violations. The audit is evidence for the tested states, not a certification or substitute for assistive-technology review.
