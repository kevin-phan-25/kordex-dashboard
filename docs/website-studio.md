# Kordex Website Studio

Website Studio manages public marketing-site images. It does not connect to Kordex operations APIs.

## Run locally

1. Install the repository dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and fill in the Website Studio owner settings below.
3. Start the site with `npm run dev`.
4. Open `http://localhost:3000/admin/sign-in` and sign in using the allowlisted GitHub account.

Media and its JSON metadata are kept in `.website-studio/` under the repository root. This directory is ignored by Git and survives development-server restarts. Local storage is disabled when `NODE_ENV=production` or `VERCEL` is set.

## Owner authentication

Create a GitHub OAuth App. Use these callback URLs for separate local and production OAuth Apps:

- Local: `http://localhost:3000/api/auth/callback/github`
- Production: `https://kordex-dashboard.vercel.app/api/auth/callback/github`

Set these server-only variables in `.env.local` for local use, and in the hosting provider's server environment for an explicitly authorized production rollout:

- `AUTH_SECRET`: generate with `npx auth secret`; keep the value private.
- `AUTH_GITHUB_ID`: GitHub OAuth client ID.
- `AUTH_GITHUB_SECRET`: GitHub OAuth client secret.
- `STUDIO_OWNER_GITHUB_LOGIN`: the one GitHub login permitted to access the Studio.

Auth.js rejects other GitHub accounts during sign-in. Pages and mutations also compare the authenticated session identity to the owner allowlist on the server. Missing authentication settings leave Studio closed. Never prefix these values with `NEXT_PUBLIC_` or commit real credentials.

## Upload and image use

Open **Media library → Upload images**. Drag files into the upload target or choose multiple files. Accepted formats are PNG, JPEG, WebP, and AVIF. Defaults are 10 MB, 30 megapixels, and 12,000 pixels per edge. `STUDIO_MAX_UPLOAD_MB` accepts 1–25, `STUDIO_MAX_IMAGE_PIXELS` accepts 1–50 million, and `STUDIO_MAX_IMAGE_EDGE` accepts 1,000–16,000; invalid values use defaults. SVG and other file types are rejected. Uploads are content-inspected, stored under generated identifiers, and optimized into metadata-stripped WebP previews and thumbnails. Originals remain in private local storage; preview endpoints require owner authorization until publication.

Add useful alternative text and select a category and image kind. For actual product screenshots, remove credentials, API keys, internal IP addresses, customer identifiers, and sensitive infrastructure information before uploading. The “actual product screenshot” kind is an owner-supplied label, not an independent authenticity check.

To replace homepage artwork, upload the image, open **Image placements**, select it for **Homepage hero artwork**, and save the draft assignment. Preview the change before publishing it to the local development site. The Studio does not overwrite the uploaded original.

The repository currently includes an owner-provided `public/videos/brand/KORDEX-intro.webm`. The source video is preserved unchanged. The homepage uses a full-frame optimized poster derived from it at `public/images/brand/kordex-hero-video-poster.webp` (1280×720, about 72 KB); share metadata uses `public/images/brand/kordex-social.webp` (1200×630, about 60 KB), and a README-ready banner is at `public/images/brand/kordex-github.webp` (1280×720, about 72 KB). The requested `kordex-hero-original.png` was not present in the supplied assets. Add that exact file if it should replace the current video-derived poster. The derivatives are separate files and do not overwrite the owner's original.

To add the GitHub banner to the Community repository README later, use `![KORDEX — Upgrade infrastructure. Not your risk.](https://kordex-dashboard.vercel.app/images/brand/kordex-github.webp)`. This task does not modify that repository.

## Preview, publish, and rollback

Open **Preview changes** to view a private desktop or mobile placement preview. This is an isolated preview with sample copy, not a rendered copy of the full public page. Draft images are not served from public media routes.

Choose **Publish to local preview** and confirm to update the local site's published placement configuration. The action revalidates affected local routes; it does not push a Git branch or deploy production. The publication history records the owner, time, location, previous and new image references. **Restore previous image** confirms and restores the previous valid reference; previous media assets stay protected while history refers to them.

If an image is missing, the public page returns to its existing component fallback. Replace or clear the placement, publish that local change, and review history. Images used by a draft, published placement, or rollback record cannot be deleted.

## Storage and production limitation

The current implementation provides durable local-development storage only. Vercel runtime storage is ephemeral and is intentionally disabled by this Studio. No production media provider, credentials, bucket, repository write token, or publication workflow is configured in this repository. Consequently, production upload, placement publication, and rollback return an unavailable response rather than pretending to persist.

Before enabling production media management, the owner must approve a durable storage provider and a private draft/publish design. GitHub branch storage in this public marketing repository would expose draft files, so it is not enabled. No paid storage was provisioned. Do not add provider credentials until the provider and publication workflow are selected and authorized.

For a production GitHub OAuth rollout, set the four server-side authentication variables above in Vercel and register the production callback URL. This project has not been deployed with Studio enabled. A public deployment still requires separate owner authorization.
