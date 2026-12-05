# Website architecture

## Repository boundary

This repository owns the public Kordex Fleet Platform site and its sample tour. The core `kordex` product repository was inspected read-only for factual claims and was not modified. The site does not proxy to, authenticate against, or call the product API.

## Application shape

The site uses the Next.js App Router, React Server Components for static marketing and reference pages, TypeScript, and a small number of client components for navigation, architecture selection, documentation search, form submission, and the sample tour. CSS tokens and component classes live in `src/app/globals.css`; Lucide React supplies consistent icons. No animation or UI framework dependency is required.

| Route group                                | Implementation                                                               |
| ------------------------------------------ | ---------------------------------------------------------------------------- |
| `/`                                        | Marketing homepage with an illustrative product view                         |
| `/platform`, `/platform/[slug]`            | Overview and four structured capability pages                                |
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

The editions page presents Community/Enterprise as a proposed commercial architecture, not shipped builds or license enforcement. Safety, trust, recovery, and emergency operations are stated as shared product policy. Enterprise-only items are explicitly proposed; software licensing terms, prices, packages, and feature entitlements are not announced.

The architecture content describes:

- Browser dashboard access through configured OIDC and organization-scoped API authorization.
- PostgreSQL-backed inventory, campaign, scheduler, operation, and audit state.
- Enrolled agent Ed25519 signatures over HTTPS and durable signed operation delivery.
- Local operator checks and Kubernetes API reconciliation.
- Customer-controlled infrastructure boundaries.

The product tour contains no `fetch` or API client. It uses fictional organization, cluster, node, campaign, approval, operation, recovery, and audit values held in React state. Advancing the tour never records a real approval or sends an operation.

## Contact delivery

When `NEXT_PUBLIC_CONTACT_ENDPOINT` is configured, the browser posts a JSON object with the documented fields and reports success only for a successful HTTP response. If no endpoint is configured but `NEXT_PUBLIC_CONTACT_EMAIL` is, submit opens a prepared message in the visitor's email application and asks them to send it. If neither destination is configured, the form clearly reports that the message was not sent. The endpoint's service, privacy, validation, and retention behavior must be reviewed and documented by the deployer.

## Rendering, SEO, and accessibility

Marketing routes are statically rendered. Page metadata and canonical paths are route-specific; `robots.txt`, `sitemap.xml`, the SVG favicon, and a generated Open Graph image are provided. Navigation is keyboard-operable, status includes text as well as color, reduced-motion preferences are honored, and product tables can scroll on small viewports.

Playwright uses Chromium desktop and mobile projects. Axe scans key public pages for WCAG 2.0/2.1/2.2 A/AA violations. The audit is evidence for the tested states, not a certification or substitute for assistive-technology review.
