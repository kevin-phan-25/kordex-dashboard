import ts from "typescript";

export const publicStatusSchemaVersion = 1;
const coreRepository = "https://github.com/kevin-phan-25/kordex";
const maturities = new Set([
  "IMPLEMENTED",
  "DEMONSTRATED",
  "QUALIFICATION_PENDING",
  "PLANNED",
  "UNSUPPORTED",
]);

function record(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function exactKeys(value, expected, label) {
  const actual = Object.keys(value).sort();
  const allowed = [...expected].sort();
  if (actual.length !== allowed.length || actual.some((key, i) => key !== allowed[i])) {
    throw new Error(`${label} has missing or unsupported fields.`);
  }
}

export function parsePublicStatusSnapshot(input) {
  if (!record(input)) throw new Error("Public status must be a JSON object.");
  exactKeys(
    input,
    ["schemaVersion", "publicationState", "provenance", "qualification", "capabilities"],
    "Snapshot",
  );
  if (input.schemaVersion !== publicStatusSchemaVersion)
    throw new Error(`Unsupported public status schema version: ${String(input.schemaVersion)}.`);
  if (!["TEST_FIXTURE", "PENDING_REVIEW", "APPROVED"].includes(input.publicationState))
    throw new Error("publicationState must be TEST_FIXTURE, PENDING_REVIEW, or APPROVED.");
  if (!record(input.provenance)) throw new Error("provenance is required.");
  exactKeys(
    input.provenance,
    ["repository", "sourceCommit", "sourceDocument", "generatedAt"],
    "provenance",
  );
  const provenance = input.provenance;
  if (provenance.repository !== coreRepository)
    throw new Error("provenance.repository must identify the Kordex core repository.");
  if (
    typeof provenance.sourceCommit !== "string" ||
    !/^[a-f0-9]{40}$/.test(provenance.sourceCommit)
  )
    throw new Error("provenance.sourceCommit must be a full 40-character Git commit.");
  if (typeof provenance.sourceDocument !== "string" || provenance.sourceDocument.length === 0)
    throw new Error("provenance.sourceDocument is required.");
  if (
    typeof provenance.generatedAt !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(
      provenance.generatedAt,
    ) ||
    Number.isNaN(Date.parse(provenance.generatedAt))
  )
    throw new Error("provenance.generatedAt must be an ISO-compatible timestamp.");
  if (input.publicationState === "TEST_FIXTURE" && provenance.sourceDocument !== "TEST_FIXTURE")
    throw new Error("Test fixtures must identify their sourceDocument as TEST_FIXTURE.");
  if (input.publicationState !== "TEST_FIXTURE" && provenance.sourceDocument === "TEST_FIXTURE")
    throw new Error("A test fixture cannot be relabeled as a publishable snapshot.");

  if (!record(input.qualification)) throw new Error("qualification is required.");
  exactKeys(input.qualification, ["m3"], "qualification");
  const m3 = input.qualification.m3;
  if (!record(m3)) throw new Error("qualification.m3 is required.");
  exactKeys(
    m3,
    ["status", "requiredScenarios", "acceptedScenarios", "notRunScenarios"],
    "qualification.m3",
  );
  if (!["NOT_COMPLETE", "COMPLETE"].includes(m3.status))
    throw new Error("qualification.m3.status is invalid.");
  for (const field of ["requiredScenarios", "acceptedScenarios", "notRunScenarios"]) {
    if (!Number.isInteger(m3[field]) || m3[field] < 0)
      throw new Error(`qualification.m3.${field} must be a non-negative integer.`);
  }
  if (m3.acceptedScenarios > m3.requiredScenarios || m3.notRunScenarios > m3.requiredScenarios)
    throw new Error("M3 accepted and not-run scenarios cannot exceed the required count.");
  if (m3.requiredScenarios !== 22)
    throw new Error(
      "M3 scope is fixed at 22 scenarios; a scope reduction needs a different approved contract.",
    );
  if (m3.acceptedScenarios + m3.notRunScenarios > m3.requiredScenarios)
    throw new Error("M3 accepted and not-run scenarios cannot exceed the required count together.");
  const allAccepted = m3.acceptedScenarios === m3.requiredScenarios && m3.notRunScenarios === 0;
  if (m3.status === "COMPLETE" && !allAccepted)
    throw new Error("M3 cannot be COMPLETE until every required scenario is accepted.");
  if (m3.status !== "COMPLETE" && allAccepted)
    throw new Error("M3 cannot remain incomplete after every required scenario is accepted.");

  if (!Array.isArray(input.capabilities)) throw new Error("capabilities must be an array.");
  const ids = new Set();
  for (const capability of input.capabilities) {
    if (!record(capability)) throw new Error("Each capability must be an object.");
    exactKeys(capability, ["id", "maturity"], "capability");
    if (typeof capability.id !== "string" || capability.id.length === 0)
      throw new Error("Each capability requires a stable id.");
    if (ids.has(capability.id)) throw new Error(`Duplicate capability id: ${capability.id}.`);
    ids.add(capability.id);
    if (!maturities.has(capability.maturity))
      throw new Error(`Invalid maturity for capability ${capability.id}.`);
  }
  return input;
}

export function validatePublicStatusCopy(publicCopy, m3) {
  const normalized = publicCopy.replaceAll(/\s+/g, " ");
  if (m3.status !== "COMPLETE" && !/M3 (?:is|remains) NOT COMPLETE/.test(normalized)) {
    throw new Error("Public M3 copy contradicts the approved source status.");
  }
  if (m3.status === "COMPLETE" && /M3 (?:is|remains) NOT COMPLETE/.test(normalized)) {
    throw new Error("Public M3 copy still claims NOT COMPLETE after the approved source changed.");
  }
  if (!normalized.includes(`${m3.acceptedScenarios}/${m3.requiredScenarios}`)) {
    throw new Error("Public accepted-scenario count contradicts the approved source status.");
  }
  if (m3.notRunScenarios === m3.requiredScenarios) {
    const wording = new RegExp(
      `All ${m3.requiredScenarios}(?: (?:real-)?host)?(?: rows)? remain NOT RUN`,
      "i",
    );
    if (!wording.test(normalized)) {
      throw new Error("Public M3 not-run count contradicts the approved source status.");
    }
  }
}

export function validateCapabilityCatalog(capabilities, catalogSource) {
  const expectedStatus = {
    IMPLEMENTED: "IMPLEMENTED",
    DEMONSTRATED: "DEMONSTRATED",
    QUALIFICATION_PENDING: "IN QUALIFICATION",
    PLANNED: "PLANNED",
    UNSUPPORTED: "UNSUPPORTED",
  };
  const source = ts.createSourceFile(
    "product-catalog.ts",
    catalogSource,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const entries = new Map();
  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const properties = new Map();
      for (const property of node.properties) {
        if (!ts.isPropertyAssignment(property)) continue;
        const name =
          ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)
            ? property.name.text
            : undefined;
        if (name && ts.isStringLiteral(property.initializer)) {
          properties.set(name, property.initializer.text);
        }
      }
      const id = properties.get("id");
      const status = properties.get("status");
      if (typeof id === "string" && typeof status === "string") {
        entries.set(id, [...(entries.get(id) ?? []), status]);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);

  for (const capability of capabilities) {
    const statuses = entries.get(capability.id);
    if (!statuses?.length) {
      throw new Error(`Public capability ${capability.id} has no website catalog binding.`);
    }
    const expected = expectedStatus[capability.maturity];
    if (!expected) throw new Error(`No website status mapping exists for ${capability.maturity}.`);
    if (statuses.some((status) => status !== expected)) {
      throw new Error(
        `Website catalog status for ${capability.id} contradicts approved maturity ${capability.maturity}.`,
      );
    }
  }
}
