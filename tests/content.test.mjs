import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = async (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("all required product routes are represented in the App Router", async () => {
  const fixed = [
    "platform",
    "solutions",
    "architecture",
    "security",
    "docs",
    "roadmap",
    "about",
    "contact",
    "privacy",
    "terms",
    "product-tour",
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

test("demo labels isolate it from live infrastructure", async () => {
  const tour = await source("src/components/product-tour.tsx");
  assert.match(tour, /NOT CONNECTED TO LIVE INFRASTRUCTURE/);
  assert.match(tour, /local sample state/);
  assert.doesNotMatch(tour, /fetch\(/);
});

test("product maturity copy keeps upgrade paths unqualified", async () => {
  const overview = await source("src/app/page.tsx");
  const content = await source("src/lib/content.ts");
  assert.match(`${overview}\n${content}`, /not production-qualified/i);
  assert.match(content, /No host upgrade executor is production-qualified/);
});
