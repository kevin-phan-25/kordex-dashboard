import { access, readFile, readdir } from "node:fs/promises";
import {
  parsePublicStatusSnapshot,
  validateCapabilityCatalog,
  validatePublicStatusCopy,
} from "./public-status-consumer.mjs";

const fixturePath = new URL(
  "../product-status/test-fixtures/public-status.v1.json",
  import.meta.url,
);
const fixture = parsePublicStatusSnapshot(JSON.parse(await readFile(fixturePath, "utf8")));
if (fixture.publicationState !== "TEST_FIXTURE") {
  throw new Error("The local contract fixture must remain explicitly marked TEST_FIXTURE.");
}

async function sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = new URL(entry.name, directory);
    if (entry.isDirectory())
      files.push(
        ...(await sourceFiles(
          path.href.endsWith("/") ? path : new URL(`${entry.name}/`, directory),
        )),
      );
    else if (/\.(?:tsx?|jsx?)$/.test(entry.name)) files.push(path);
  }
  return files;
}

const allSourceFiles = await sourceFiles(new URL("../src/", import.meta.url));
const sourceContent = [];
for (const file of allSourceFiles) {
  const content = await readFile(file, "utf8");
  if (content.includes("product-status/test-fixtures")) {
    throw new Error("TEST_FIXTURE data must not be imported or referenced by website source.");
  }
  sourceContent.push(content);
}

const publicCopy = sourceContent.join(" ").replaceAll(/\s+/g, " ");
const catalogSource = await readFile(
  new URL("../src/lib/product-catalog.ts", import.meta.url),
  "utf8",
);

const approvedPath = new URL("../product-status/public-status.approved.json", import.meta.url);
let approved;
try {
  await access(approvedPath);
  approved = parsePublicStatusSnapshot(JSON.parse(await readFile(approvedPath, "utf8")));
} catch (error) {
  if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
    approved = undefined;
  } else {
    throw error;
  }
}

if (approved) {
  if (approved.publicationState !== "APPROVED") {
    throw new Error("The checked-in public status snapshot must be marked APPROVED.");
  }
  validatePublicStatusCopy(publicCopy, approved.qualification.m3);
  validateCapabilityCatalog(approved.capabilities, catalogSource);
  const ageDays = Math.max(
    0,
    Math.floor((Date.now() - Date.parse(approved.provenance.generatedAt)) / 86_400_000),
  );
  console.log(
    `Public claims match approved core snapshot ${approved.provenance.sourceCommit}; snapshot age is ${ageDays} days.`,
  );
} else {
  // Until Codex publishes the contract, preserve the owner-specified verified M3 disclosure.
  validatePublicStatusCopy(publicCopy, {
    status: "NOT_COMPLETE",
    requiredScenarios: 22,
    acceptedScenarios: 0,
    notRunScenarios: 22,
  });
  validateCapabilityCatalog(fixture.capabilities, catalogSource);
  console.log(
    "No approved core snapshot is available; fixed M3 disclosure guard passed (NOT COMPLETE, 0/22, 22 NOT RUN).",
  );
}

console.log(
  `Status schema v${fixture.schemaVersion} contract fixture validated at pinned core commit ${fixture.provenance.sourceCommit}; fixture remains test-only.`,
);
