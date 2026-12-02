import { writeFile } from "node:fs/promises";
import { parsePublicStatusSnapshot } from "./public-status-consumer.mjs";

const args = Object.fromEntries(
  process.argv.slice(2).map((value) => {
    const match = value.match(/^--([^=]+)=(.*)$/);
    return match ? [match[1], match[2]] : [value.replace(/^--/, ""), true];
  }),
);
const commit = String(args.commit || "");
const documentPath = String(args.path || "");
if (!/^[a-f0-9]{40}$/.test(commit)) {
  throw new Error("Pass --commit=<full 40-character core Git SHA>.");
}
if (!/^docs\/[a-zA-Z0-9_./-]+\.json$/.test(documentPath) || documentPath.includes("..")) {
  throw new Error("Pass --path=<owner-approved JSON document path under docs/>.");
}
const url = `https://raw.githubusercontent.com/kevin-phan-25/kordex/${commit}/${documentPath}`;
const response = await fetch(url, { headers: { Accept: "application/json" } });
if (!response.ok) {
  throw new Error(`Pinned product-status document unavailable (${response.status}): ${url}`);
}
const source = await response.text();
if (source.length > 128_000) throw new Error("Product-status document exceeds 128 KB.");
const snapshot = parsePublicStatusSnapshot(JSON.parse(source));
if (snapshot.publicationState === "TEST_FIXTURE") {
  throw new Error("Refusing to refresh from a test fixture.");
}
if (
  snapshot.provenance.sourceCommit !== commit ||
  snapshot.provenance.sourceDocument !== documentPath
) {
  throw new Error("Document provenance does not match the pinned core commit and path.");
}
if (snapshot.publicationState !== "APPROVED") {
  throw new Error("Source is not marked APPROVED. No candidate was written.");
}
const output = new URL("../product-status/public-status.candidate.json", import.meta.url);
try {
  await writeFile(output, `${JSON.stringify(snapshot, null, 2)}\n`, { flag: "wx" });
} catch (error) {
  if (error && typeof error === "object" && "code" in error && error.code === "EEXIST") {
    throw new Error(
      "Candidate already exists. Review or remove it explicitly before another refresh.",
    );
  }
  throw error;
}
console.log(
  `Fetched and validated the approved document at ${url}. Candidate saved for review; no website snapshot or claims were promoted.`,
);
