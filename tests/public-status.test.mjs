import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  parsePublicStatusSnapshot,
  validateCapabilityCatalog,
  validatePublicStatusCopy,
} from "../scripts/public-status-consumer.mjs";

const fixture = JSON.parse(
  await readFile(
    new URL("../product-status/test-fixtures/public-status.v1.json", import.meta.url),
    "utf8",
  ),
);

test("accepts the explicitly test-only status fixture with pinned provenance", () => {
  const parsed = parsePublicStatusSnapshot(fixture);
  assert.equal(parsed.publicationState, "TEST_FIXTURE");
  assert.equal(parsed.provenance.sourceCommit.length, 40);
  assert.deepEqual(parsed.qualification.m3, {
    status: "NOT_COMPLETE",
    requiredScenarios: 22,
    acceptedScenarios: 0,
    notRunScenarios: 22,
  });
});

test("rejects incompatible schema versions and unexpected fields", () => {
  assert.throws(
    () => parsePublicStatusSnapshot({ ...fixture, schemaVersion: 2 }),
    /Unsupported public status schema/,
  );
  assert.throws(() => parsePublicStatusSnapshot({ ...fixture, claims: [] }), /unsupported fields/);
});

test("rejects fixture relabeling and malformed source provenance", () => {
  assert.throws(
    () => parsePublicStatusSnapshot({ ...fixture, publicationState: "APPROVED" }),
    /cannot be relabeled/,
  );
  assert.throws(
    () =>
      parsePublicStatusSnapshot({
        ...fixture,
        provenance: { ...fixture.provenance, sourceCommit: "main" },
      }),
    /full 40-character Git commit/,
  );
});

test("rejects contradictory M3 completion counts", () => {
  const contradictory = structuredClone(fixture);
  contradictory.qualification.m3.status = "COMPLETE";
  assert.throws(() => parsePublicStatusSnapshot(contradictory), /cannot be COMPLETE/);

  const overcount = structuredClone(fixture);
  overcount.qualification.m3.acceptedScenarios = 1;
  assert.throws(
    () => parsePublicStatusSnapshot(overcount),
    /cannot exceed the required count together/,
  );
});

test("fails public-copy checks when approved M3 status changes", () => {
  const approved = {
    status: "NOT_COMPLETE",
    requiredScenarios: 22,
    acceptedScenarios: 0,
    notRunScenarios: 22,
  };
  const copy = "M3 is NOT COMPLETE; 0/22 accepted. All 22 real-host rows remain NOT RUN.";
  assert.doesNotThrow(() => validatePublicStatusCopy(copy, approved));
  assert.throws(
    () => validatePublicStatusCopy(copy, { ...approved, acceptedScenarios: 1 }),
    /accepted-scenario count contradicts/,
  );
  assert.throws(
    () =>
      validatePublicStatusCopy(copy, {
        status: "COMPLETE",
        requiredScenarios: 22,
        acceptedScenarios: 22,
        notRunScenarios: 0,
      }),
    /still claims NOT COMPLETE/,
  );
});

test("binds approved capability maturity to the public catalog", async () => {
  const catalog = await readFile(new URL("../src/lib/product-catalog.ts", import.meta.url), "utf8");
  assert.doesNotThrow(() => validateCapabilityCatalog(fixture.capabilities, catalog));
  const staleCatalog = catalog.replace(
    'id: "linux.host-upgrade",\n        name: "Linux package and reboot",\n        status: "IN QUALIFICATION"',
    'id: "linux.host-upgrade",\n        name: "Linux package and reboot",\n        status: "IMPLEMENTED"',
  );
  assert.throws(
    () => validateCapabilityCatalog(fixture.capabilities, staleCatalog),
    /contradicts approved maturity/,
  );
});
