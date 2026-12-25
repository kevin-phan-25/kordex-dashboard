import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { docs } from "../src/lib/docs.ts";
import { documentationState } from "../src/lib/docs-maturity.ts";
import {
  currentCoreDocumentationUrl,
  reviewedCoreDocumentationSources,
  reviewedCoreSource,
} from "../src/lib/product-evidence.ts";
import {
  ContactSubmissionError,
  contactEmail,
  createContactDraft,
  resolveContactDeliveryConfig,
  submitContactRequest,
} from "../src/lib/contact.ts";

const source = async (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("all required product routes are represented in the App Router", async () => {
  const fixed = [
    "platform",
    "solutions",
    "architecture",
    "security",
    "deploy",
    "how-it-works",
    "docs",
    "roadmap",
    "about",
    "contact",
    "privacy",
    "terms",
    "product-tour",
    "editions",
  ];
  await source("src/app/page.tsx");
  await source("src/app/not-found.tsx");
  for (const route of fixed) await source(`src/app/${route}/page.tsx`);
  await source("src/app/platform/[slug]/page.tsx");
  await source("src/app/solutions/[slug]/page.tsx");
  const content = await source("src/lib/content.ts");
  for (const slug of [
    "fleet-management",
    "orchestration",
    "execution-safety",
    "recovery",
    "enterprise",
    "kubernetes",
    "linux",
    "private-infrastructure",
  ])
    assert.ok(content.includes(`slug: "${slug}"`), `${slug} content exists`);
});

test("edition messaging keeps safety shared and the commercial model proposed", async () => {
  const editions = await source("src/app/editions/page.tsx");
  const home = await source("src/app/page.tsx");
  const all = `${editions}\n${home}`.replace(/\s+/g, " ");
  assert.match(all, /name: "Community"/);
  assert.match(all, /name: "Enterprise"/);
  assert.match(all, /PUBLIC COMMUNITY DEVELOPMENT/);
  assert.match(all, /PLANNED COMMERCIAL DIRECTION/);
  assert.match(all, /Production safety is never a paid feature/);
  assert.match(
    all,
    /No pricing, trial, software license, Community release, or orderable Enterprise package is published/,
  );
  assert.doesNotMatch(all, /INTENDED FREE|No arbitrary node or cluster cap/);
});

test("demo labels isolate it from live infrastructure", async () => {
  const tour = await source("src/components/product-tour.tsx");
  assert.match(tour, /NOT CONNECTED TO LIVE INFRASTRUCTURE/);
  assert.match(tour, /local sample state/);
  assert.match(tour, /payments-api PDB allows 0 disruptions/);
  assert.match(tour, /Simulate resolving the blocker/);
  assert.doesNotMatch(tour, /Reboot/);
  assert.doesNotMatch(tour, /fetch\(/);
});

test("homepage clearly states current capabilities, safe use, and release status", async () => {
  const overview = await source("src/app/page.tsx");
  const layout = await source("src/app/layout.tsx");
  const image = await source("src/app/opengraph-image.tsx");
  assert.match(overview, /Coordinate fleet maintenance\./);
  assert.match(overview, /Keep safety local\./);
  assert.match(overview, /Vendor-neutral Kubernetes fleet operations/);
  assert.match(overview, /Implemented capabilities/);
  assert.match(overview, /Fleet inventory/);
  assert.match(overview, /Workload visibility/);
  assert.match(overview, /Signed maintenance campaigns/);
  assert.match(overview, /Constrained worker drain and recovery/);
  assert.equal((overview.match(/Request Enterprise Evaluation/g) || []).length, 0);
  assert.match(overview, /release candidate is being prepared/);
  assert.match(overview, /No verified public download has\s+been published yet/);
  assert.match(overview, /not production-qualified/);
  assert.match(overview, /no generally available\s+commercial package/);
  assert.doesNotMatch(overview, /\bRC\d+\b/);
  assert.match(overview, /href="\/product-tour"/);
  assert.match(overview, /href="\/docs"/);
  assert.match(overview, /local safety/);
  assert.doesNotMatch(overview, /0\/22|22 required real-host|NOT RUN/);
  assert.doesNotMatch(overview, /lifecycle orchestration/i);
  assert.match(layout, /Upgrade infrastructure\. Not your risk\./);
  assert.match(image, /Upgrade infrastructure\./);
  assert.match(
    overview,
    /Product tour uses fictional sample data and does not connect to live infrastructure/,
  );
});

test("public qualification copy follows the reviewed core evidence snapshot", async () => {
  const review = await source("docs/product-status-review.md");
  const content = await source("src/lib/content.ts");
  const platform = await source("src/app/platform/page.tsx");
  const docs = await source("src/lib/docs.ts");
  assert.match(review, /against core public `main` at `0e2ec1c/);
  assert.match(review, /bounded Debian 13 package, reboot, and recovery lab demonstration/);
  assert.match(review, /M3 is NOT COMPLETE: 0 of 22 canonical real-host rows are accepted/);
  assert.match(review, /GKE node-pool version upgrades are implemented but disabled by default/);
  assert.match(content, /One disposable Debian 13 package, reboot, and recovery lab demonstration/);
  assert.match(content, /Implemented behind a disabled-by-default gate/);
  assert.match(platform, /Lab demonstrated · not qualified/i);
  assert.match(platform, /GKE qualification pending/i);
  assert.match(docs, /GKE ValidateOnly\/drain checks are separate/);
});

test("enterprise evaluation calls to action stay contextual", async () => {
  const layout = await source("src/components/site.tsx");
  const marketing = await source("src/components/marketing.tsx");
  const platform = await source("src/app/platform/page.tsx");
  const solutions = await source("src/app/solutions/page.tsx");
  const howItWorks = await source("src/app/how-it-works/page.tsx");
  const security = await source("src/app/security/page.tsx");
  const deploy = await source("src/app/deploy/page.tsx");
  const about = await source("src/app/about/page.tsx");
  const editions = await source("src/app/editions/page.tsx");
  const contact = await source("src/components/contact-form.tsx");
  const navigation = await source("src/components/site-navigation.tsx");
  assert.match(navigation, /label="Contact"/);
  assert.match(marketing, /export function CallToAction/);
  assert.match(platform, /<CallToAction/);
  assert.match(solutions, /<CallToAction/);
  for (const page of [howItWorks, security, deploy, about]) {
    assert.doesNotMatch(page, /<CallToAction/);
  }
  const detailPage = await source("src/components/commercial-presentation.tsx");
  assert.doesNotMatch(
    detailPage.slice(detailPage.indexOf("export function DetailPageContent")),
    /<CallToAction/,
  );
  const overview = await source("src/app/page.tsx");
  assert.equal((overview.match(/Request Enterprise Evaluation/g) || []).length, 0);
  assert.equal((editions.match(/Request Enterprise Evaluation/g) || []).length, 1);
  assert.match(layout, /href: "\/editions#enterprise", label: "Enterprise"/);
  for (const category of [
    "General inquiry",
    "Community feedback",
    "Technical questions",
    "Enterprise evaluation",
    "Partnership inquiry",
  ]) {
    assert.ok(contact.includes(`<option>${category}</option>`), `${category} is available`);
  }
});

test("KORDEX signature uses the official acronym and scoped capability language", async () => {
  const home = await source("src/app/page.tsx");
  const experience = await source("src/components/brand-experience.tsx");
  const sections = await source("src/components/home-sections.tsx");
  const about = await source("src/app/about/page.tsx");
  const all = `${home}\n${experience}\n${sections}\n${about}`;
  for (const word of [
    "Kubernetes",
    "Orchestrated",
    "Reliable",
    "Delegation",
    "Enforced",
    "eXecution",
  ]) {
    assert.ok(all.includes(word), `${word} appears in the brand acronym`);
  }
  assert.match(all, /Six letters\. One engineering philosophy\./);
  assert.match(
    all,
    /host package and provider upgrade paths remain opt-in and not production-qualified/i,
  );
  assert.doesNotMatch(all, /eXception/);
});

test("contact fallback remains public and honest without a provider endpoint", async () => {
  const email = await source("src/lib/contact.ts");
  const form = await source("src/components/contact-form.tsx");
  const contact = await source("src/app/contact/page.tsx");
  assert.match(email, /kordex\.fleet\.platform@gmail\.com/);
  assert.match(email, /credentials: "omit"/);
  assert.match(email, /redirect: "error"/);
  assert.match(form, /accepted your inquiry/);
  assert.match(form, /does not confirm email delivery or a reply/);
  assert.match(contact, /mailto:\$\{contactEmail\}/);
  assert.match(contact, /must send it from your email app/);
});

test("documentation topics have maturity metadata and reviewed core source references", () => {
  assert.equal(new Set(docs.map(({ id }) => id)).size, docs.length, "topic IDs are unique");
  assert.equal(
    new Set(reviewedCoreDocumentationSources).size,
    reviewedCoreDocumentationSources.length,
    "reviewed source paths are unique",
  );
  assert.match(reviewedCoreSource.revision, /^[a-f0-9]{40}$/);
  assert.equal(reviewedCoreSource.checkedOn, "2026-12-24");

  for (const doc of docs) {
    assert.ok(documentationState[doc.id], `${doc.id} has a maturity entry`);
    const maturity = documentationState[doc.id];
    assert.ok(maturity.label.trim(), `${doc.id} has a visible maturity label`);
    assert.ok(maturity.detail.trim(), `${doc.id} explains the maturity boundary`);
    assert.ok(
      ["implemented", "documented", "pending", "site-validation"].includes(maturity.state),
      `${doc.id} uses a recognized maturity state`,
    );
    assert.ok(
      reviewedCoreDocumentationSources.includes(doc.source),
      `${doc.id} source exists in the recorded core tree`,
    );
    assert.doesNotMatch(doc.source, /(^|\/)\.\.(\/|$)|[?#\s]/, `${doc.id} source path is safe`);

    const sourceUrl = new URL(currentCoreDocumentationUrl(doc.source));
    assert.equal(sourceUrl.origin, "https://github.com");
    assert.ok(
      sourceUrl.pathname.startsWith("/kevin-phan-25/kordex/blob/main/"),
      `${doc.id} links to the current core documentation path`,
    );
    assert.ok(decodeURIComponent(sourceUrl.pathname).endsWith(`/${doc.source}`));
  }
});

test("contact delivery config rejects unsafe public endpoints and prepares an explicit email draft", () => {
  assert.deepEqual(resolveContactDeliveryConfig(undefined), {
    mode: "email",
    reason: "unconfigured",
  });
  assert.deepEqual(resolveContactDeliveryConfig("http://contact.example.test/submit"), {
    mode: "email",
    reason: "invalid",
  });
  assert.deepEqual(resolveContactDeliveryConfig("https://user:token@example.test/submit"), {
    mode: "email",
    reason: "invalid",
  });
  assert.deepEqual(resolveContactDeliveryConfig("https://example.test/submit?token=hidden"), {
    mode: "email",
    reason: "invalid",
  });
  assert.deepEqual(resolveContactDeliveryConfig("https://example.test/submit#section"), {
    mode: "email",
    reason: "invalid",
  });
  assert.deepEqual(resolveContactDeliveryConfig("https://example.test/submit"), {
    mode: "service",
    endpoint: "https://example.test/submit",
  });

  const draft = createContactDraft(contactEmail, {
    name: "Sample Person",
    email: "sample@example.test",
    organization: "Example Org",
    role: "Security",
    infrastructureSize: "Not sure / prefer to discuss",
    environment: "Private network",
    inquiry: "Technical questions",
    message: "Question about signed campaigns & local vetoes",
  });
  assert.ok(draft.startsWith(`mailto:${contactEmail}?subject=`));
  assert.ok(draft.includes("sample%40example.test"));
  assert.ok(draft.includes("signed%20campaigns%20%26%20local%20vetoes"));
});

test("contact submission preserves safeguards and distinguishes HTTP errors from transport uncertainty", async () => {
  const fields = {
    name: "Sample Person",
    email: "sample@example.test",
    organization: "Example Org",
    role: "Security",
    infrastructureSize: "Not sure",
    environment: "Private network",
    inquiry: "Technical questions",
    message: "Question about the site.",
  };
  let capturedRequest;
  await submitContactRequest("https://contact.example.test/submit", fields, async (url, init) => {
    capturedRequest = { url, init };
    return new Response(null, { status: 202 });
  });
  assert.equal(capturedRequest.url, "https://contact.example.test/submit");
  assert.equal(capturedRequest.init.method, "POST");
  assert.equal(capturedRequest.init.credentials, "omit");
  assert.equal(capturedRequest.init.redirect, "error");
  assert.deepEqual(JSON.parse(capturedRequest.init.body), fields);

  await assert.rejects(
    submitContactRequest(
      "https://contact.example.test/submit",
      fields,
      async () => new Response(null, { status: 503 }),
    ),
    (error) => error instanceof ContactSubmissionError && error.kind === "http-error",
  );
  await assert.rejects(
    submitContactRequest("https://contact.example.test/submit", fields, async () => {
      throw new TypeError("Network request failed");
    }),
    (error) => error instanceof ContactSubmissionError && error.kind === "unknown",
  );
});

test("product maturity copy keeps upgrade paths unqualified", async () => {
  const overview = await source("src/app/page.tsx");
  const content = await source("src/lib/content.ts");
  assert.match(`${overview}\n${content}`, /not production-qualified/i);
  assert.match(content, /No host package or reboot executor is production-qualified/);
});

test("qualification copy keeps real-host evidence and later milestones gated", async () => {
  const roadmap = await source("src/app/roadmap/page.tsx");
  const docs = await source("src/lib/docs.ts");
  const platform = await source("src/app/platform/page.tsx");
  const about = await source("src/app/about/page.tsx");
  const content = await source("src/lib/content.ts");
  const all = `${roadmap}\n${docs}\n${platform}\n${about}\n${content}`;
  assert.match(all, /M3 is NOT COMPLETE/);
  assert.match(all, /0\/22/);
  assert.match(all, /Debian 13/);
  assert.match(all, /current stable point release/);
  assert.match(all, /genuine RHEL 9\.8/);
  assert.match(all, /Ubuntu is supplemental only/);
  assert.match(
    all,
    /fixtures, simulators, and (Kubernetes )?envtest results do not count as real-host qualification/i,
  );
  assert.match(
    all,
    /M4, M5, and M6 remain gated until their required preceding milestones are accepted/,
  );
  assert.match(all, /not real-host qualification/i);
  for (const scenario of [
    "clean-upgrade",
    "cancel-during-executing",
    "cancel-during-reboot",
    "operator-restart-during-executing",
    "ssh-loss-during-apply",
    "partial-package-application",
    "reboot-never-returns",
    "ssh-loss-after-reboot-request",
    "wrong-machine-id",
    "node-replaced-during-recovery",
    "wrong-kernel-after-reboot",
  ]) {
    assert.ok(docs.includes(scenario), `${scenario} is listed in the M3 documentation`);
  }
});

test("documentation maturity labels and static topic routes stay explicit", async () => {
  const maturity = await source("src/lib/docs-maturity.ts");
  const indexRoute = await source("src/app/docs/page.tsx");
  const topicRoute = await source("src/app/docs/[slug]/page.tsx");
  const navigation = await source("src/components/docs-navigation.tsx");
  assert.match(maturity, /Qualification pending · M3 not complete/);
  assert.match(maturity, /Implemented contracts · provider qualification pending/);
  assert.match(maturity, /customer target unverified/);
  assert.match(indexRoute, /DocsBrowser doc=\{docs\[0\]\}/);
  assert.match(topicRoute, /generateStaticParams/);
  assert.match(topicRoute, /dynamicParams = false/);
  assert.match(navigation, /aria-current=\{activeId === item\.id \? "page" : undefined\}/);
  assert.match(navigation, /handleKeydown/);
});

test("architecture summary distinguishes implemented boundaries and offline validation", async () => {
  const architecture = await source("src/app/architecture/page.tsx");
  const diagram = await source("src/components/visuals.tsx");
  const all = `${architecture}\n${diagram}`;
  assert.match(all, /signed operations through a durable inbox/);
  assert.match(all, /local disruption veto/);
  assert.match(all, /air-gapped environments/i);
  assert.match(all, /fully disconnected deployment/);
  assert.match(all, /qualification/i);
});
