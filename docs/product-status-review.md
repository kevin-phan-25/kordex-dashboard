# Public product status review

Reviewed 2026-12-24 against core public `main` at `0e2ec1c56ac74cfb045a0c33ab288835fb61ee6f`.

## Approved public statements

- Community's current release candidate is being prepared. The public core README does not assign a candidate number and says verified release artifacts will be linked after release verification.
- A bounded Debian 13 package, reboot, and recovery lab demonstration was documented on 2026-12-03. It is not workload-drain or zero-downtime evidence and does not accept an M3 qualification row.
- M3 is NOT COMPLETE: 0 of 22 canonical real-host rows are accepted, and all 22 remain NOT RUN. Host package/reboot execution remains disabled by default.
- GKE node-pool version upgrades are implemented but disabled by default and not production-qualified. Provider-upgrade qualification is pending until M3 evidence is accepted.
- GKE `ValidateOnly` and drain checks are a separate workflow; they do not perform a GKE node-pool version upgrade, host package update, or reboot.
- Enterprise remains early access and under development, not generally available.

## Public core evidence reviewed

- [`README.md`](https://github.com/kevin-phan-25/kordex/blob/0e2ec1c56ac74cfb045a0c33ab288835fb61ee6f/README.md): current release wording, bounded Debian demonstration, console/site separation, and capability boundaries.
- [`docs/public/product-status.json`](https://github.com/kevin-phan-25/kordex/blob/0e2ec1c56ac74cfb045a0c33ab288835fb61ee6f/docs/public/product-status.json): M3 status, default-off execution gates, and GKE qualification pending after M3. This manifest was last updated 2026-12-02, so it was checked against the later public evidence below.
- [`docs/KORDEX-UPGRADE-QUALIFICATION.md`](https://github.com/kevin-phan-25/kordex/blob/0e2ec1c56ac74cfb045a0c33ab288835fb61ee6f/docs/KORDEX-UPGRADE-QUALIFICATION.md): 2026-12-03 lab demonstration and explicit 0/22 M3 status.
- [`docs/production-upgrade-requirements.md`](https://github.com/kevin-phan-25/kordex/blob/0e2ec1c56ac74cfb045a0c33ab288835fb61ee6f/docs/production-upgrade-requirements.md): authoritative qualification and gate requirements.
- [`docs/gke-maintenance-validation.md`](https://github.com/kevin-phan-25/kordex/blob/0e2ec1c56ac74cfb045a0c33ab288835fb61ee6f/docs/gke-maintenance-validation.md): boundaries of the GKE safety-validation workflow.

Review these sources again before changing public release or qualification claims. Do not include owner-only evidence identifiers, candidate revisions, or nonpublic release details in website copy.
