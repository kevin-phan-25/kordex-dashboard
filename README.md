# Kordex Fleet Platform website

The standalone enterprise website for Kordex Fleet Platform. This repository contains the public marketing site, product architecture and maturity content, searchable documentation summaries, and an isolated browser-only product tour. It does not contain the authenticated Kordex operations console and does not connect to live infrastructure.

## Product accuracy

The adjacent `kordex` repository was inspected read-only as the product source of truth. Current site copy reflects its implementation and qualification records:

- Fleet inventory, signed approval-driven campaigns, and constrained stateless-worker drain/recovery are implemented.
- Host package/reboot and GKE node-pool upgrade paths are opt-in, disabled by default, and not production-qualified.
- Agent requests use enrolled Ed25519 signatures over HTTPS. User OIDC identity and organization authorization are enforced by the management API. The Kubernetes operator retains local safety and recovery responsibilities.
- The product tour uses fictional sample records and local state only. It sends no requests to Kordex services.
- The contact form does not claim delivery unless a configured contact endpoint returns a successful response.

No customer metrics, testimonials, company details, or security certifications are claimed.

## Requirements

- Node.js 22.14 or newer
- npm 10 or newer

## Environment

Copy `.env.example` to `.env.local` and set only the values used by this deployment.

| Variable                       | Purpose                                                | Default                      |
| ------------------------------ | ------------------------------------------------------ | ---------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Canonical site origin, metadata, and sitemap           | `http://localhost:3000`      |
| `NEXT_PUBLIC_CONSOLE_URL`      | Existing console destination for the navigation action | `/product-tour` when unset   |
| `NEXT_PUBLIC_DOCS_URL`         | Optional documentation destination override            | This site's `/docs`          |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional JSON POST endpoint for contact inquiries      | Unset; messages are not sent |

The contact integration must accept JSON `{ "name", "email", "inquiry", "message" }` and return a 2xx status for success. Configure it only with a reviewed endpoint and update the privacy disclosure for its actual handling and retention. Do not add credentials, signing keys, OIDC secrets, enrollment tokens, or private certificates to public environment variables.

## Development

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`.

## Verification

```sh
npm test
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

`test:e2e` builds the site and runs Playwright against the production server on port 3100 in desktop, tablet, and mobile Chromium viewports. Playwright's Chromium browser must be installed once with `npx playwright install chromium`.

The E2E suite covers every requested public route, 404 handling, navigation, architecture selection, documentation search, the isolated product tour, contact submission behavior, canonical metadata and sitemap/robots endpoints, internal links, responsive horizontal overflow, and axe checks on key pages.

## Production build and deployment

```sh
npm ci
npm run build
npm run start -- --port 3000
```

Deploy as a Node.js Next.js application. Set `NEXT_PUBLIC_SITE_URL` to the real canonical HTTPS origin and set `NEXT_PUBLIC_CONSOLE_URL` only when an existing console URL is available. The safe unset fallback is `/product-tour`. A public contact destination is optional and must be configured before the form can deliver messages.

The website is statically rendered where possible. It has no database, authentication system, or backend service. No production deployment has been performed by this project.

## Architecture

- `src/app/` — public routes, metadata, sitemap, robots, and Open Graph image.
- `src/components/` — shared navigation, marketing patterns, architecture visualization, documentation browser, contact form, and sample product tour.
- `src/lib/content.ts` — structured platform, solution, capability, and maturity content.
- `src/app/globals.css` — design tokens, responsive layouts, and reduced-motion styling.
- `tests/` — Node content checks and Playwright end-to-end/accessibility checks.
- `docs/website-architecture.md` — route, component, and trust-boundary decisions.
- `docs/implementation-plan.md` — repository audit and completed project phases.

The interactive architecture map describes distinct console/API, agent, inbox, operator, and customer-environment boundaries. It does not claim one protocol for every connection.

## Limitations

- The dashboard-style marketing visual is an illustrative interface, not a captured production screenshot. The core dashboard has no supplied public screenshot asset or authenticated screenshot state.
- Documentation topics summarize verified repository docs and link to their source. This is not a replacement for version-specific deployment runbooks or the OpenAPI specification.
- The contact form has no delivery backend until `NEXT_PUBLIC_CONTACT_ENDPOINT` is configured.
- Hosting, TLS termination, ingress policy, contact endpoint privacy, and production deployment remain the deployer's responsibility.
- The public site does not change or integrate the existing core authentication middleware.
