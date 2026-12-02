# Public product status contract

The public site consumes a deliberately small, versioned JSON contract from the core repository. It is pinned to an immutable full Git commit and a document path approved by the product owner. The website does not scrape README files or arbitrary prose.

## Current state

The core repository has not yet published the public-safe versioned status document requested by the website workstream. `test-fixtures/public-status.v1.json` is only a consumer test fixture. Website pages do not import it, and the production build checks that no `src/` file references the fixture path. The build keeps an explicit guard for the currently verified M3 disclosure: M3 is NOT COMPLETE, 0/22 accepted, and 22 NOT RUN.

## Refresh and review

After the core team publishes the contract and its path is approved, fetch it at an exact core commit:

```sh
npm run status:refresh -- --commit=<full-40-character-core-sha> --path=<approved-docs-json-path>
```

The script fetches only the pinned raw GitHub path, validates the strict schema and matching provenance, requires `publicationState: "APPROVED"`, then writes `public-status.candidate.json` without overwriting an existing candidate. It never changes page content or promotes a candidate to the checked-in `public-status.approved.json` snapshot.

A reviewer must compare the candidate against the pinned core source, verify that the document is approved for public use, and make an explicit reviewed change to `public-status.approved.json` plus any corresponding website copy/catalog updates. The build then fails if its M3 claims contradict that approved snapshot. Changed claims never deploy automatically from a refresh.

The local build remains deterministic and offline: it uses the checked-in approved snapshot if one exists, otherwise it uses the fixed M3 disclosure guard and validates only the clearly labeled test fixture contract. The fixture is never presented as verified product status.

## Schema and provenance

`schema.v1.json` requires schema version and publication state; core repository URL, full source commit, source document, and generation timestamp; M3 status plus required, accepted, and not-run counts; and stable capability identifiers with explicit maturity classifications.

Unknown fields, duplicate capability identifiers, unsupported maturity values, contradictory completion counts, fixture relabeling, and unpinned provenance are rejected.
