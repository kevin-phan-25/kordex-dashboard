# Repository audit and implementation record

## Repository audit

The `kordex-dashboard` checkout was empty apart from Git metadata and had no existing routes, package configuration, deployment files, or components. Work began on `feat/kordex-enterprise-website`.

The sibling core `kordex` repository was present locally and used read-only. Its README and authoritative product docs confirm:

- Inventory, signed approval-driven campaigns, and constrained stateless-worker drain/recovery are implemented.
- Host package/reboot execution and GKE node-pool upgrades are opt-in, disabled by default, and not production-qualified.
- Agent machine identity uses enrolled Ed25519 signatures over HTTPS; browser OIDC identity is distinct.
- PostgreSQL owns inventory, plans, approvals, scheduling reservations, operations, and audit. The local Kubernetes operator owns disruption veto and recovery verification.
- Helm/Kustomize, private relay, restricted egress, and offline packaging paths exist but do not themselves prove a qualified customer deployment.
- No customer screenshots were present in core dashboard public assets; the website therefore labels its product interface as illustrative.

## Execution plan

1. Foundation — Next.js App Router, strict TypeScript, responsive design tokens, semantic structure, metadata, and reusable navigation/footer. **Complete.**
2. Public site — homepage, platform and solution pages, architecture, security, roadmap, documentation, company, contact, privacy, terms, and 404. **Complete.**
3. Product tour — sample-only fleet, node, cluster, campaign, approval, execution, recovery, and audit screens with local interactions. **Complete.**
4. Release readiness — environment documentation, SEO routes, browser tests, responsive checks, accessibility scans, and build/lint/type verification. **Complete.**

## Product-claim safeguards

The marketing product interface is marked illustrative and uses fictional data. The product tour states “DEMO ENVIRONMENT / SAMPLE DATA / NOT CONNECTED TO LIVE INFRASTRUCTURE.” The tour has no backend calls. Contact form feedback reflects HTTP submission outcome and explicitly reports no send when unconfigured. The public site does not add protected console routes or alter core auth.
