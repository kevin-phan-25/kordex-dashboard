import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/platform",
  "/features",
  "/integrations",
  "/editions",
  "/platform/fleet-management",
  "/platform/orchestration",
  "/platform/execution-safety",
  "/platform/recovery",
  "/solutions",
  "/solutions/enterprise",
  "/solutions/kubernetes",
  "/solutions/linux",
  "/solutions/private-infrastructure",
  "/architecture",
  "/security",
  "/docs",
  "/roadmap",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/product-tour",
];

test("all public routes render meaningful page content", async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main h1").first(), route).toBeVisible();
    await expect(page).toHaveTitle(/Kordex Fleet Platform/);
  }
});

test("unknown routes show a useful 404 page", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /outside the fleet map/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /return home/i })).toHaveAttribute("href", "/");
});

test("editions explain the shared safety rule and proposed commercial boundary", async ({
  page,
}) => {
  await page.goto("/editions");
  await expect(page.getByRole("heading", { name: "One core. Two editions." })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Production safety is never a paid feature." }),
  ).toBeVisible();
  await expect(
    page.getByText("No pricing, trial, or orderable Enterprise package is published."),
  ).toBeVisible();
  await expect(page.getByText(/M3 remains NOT COMPLETE, with 0\/22/)).toBeVisible();
});

test("feature catalog separates implemented operations from qualification", async ({ page }) => {
  await page.goto("/features");
  await expect(
    page.getByRole("heading", { name: "Coordinate change. Keep safety close." }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Operational core" })).toBeVisible();
  await expect(page.getByText("IN QUALIFICATION", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/backend and local operator remain authoritative/)).toBeVisible();
});

test("integration catalog labels all distribution support status honestly", async ({ page }) => {
  await page.goto("/integrations");
  await expect(
    page.getByRole("heading", { name: "Vendor-neutral by design. Evidence-led by default." }),
  ).toBeVisible();
  await expect(page.getByText("No Kubernetes distribution is currently qualified.")).toBeVisible();
  await expect(page.getByText("Debian 13 Trixie", { exact: true })).toBeVisible();
  await expect(page.getByText("RHEL 9.8 or later", { exact: true })).toBeVisible();
  await expect(page.getByText("0/22 are accepted", { exact: false })).toBeVisible();
});

test("desktop and mobile navigation expose working links", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name !== "desktop") {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Security" })
      .click();
    await expect(page).toHaveURL(/\/security$/);
  } else {
    await page.getByRole("button", { name: "Platform" }).click();
    await page.getByRole("menuitem", { name: /Fleet management/ }).click();
    await expect(page).toHaveURL(/\/platform\/fleet-management$/);
    await expect(page.locator("main h1")).toContainText("fleet");
  }
});

test("editions navigation opens the comparison on desktop and mobile", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "desktop") {
    await page.getByRole("button", { name: "Editions" }).click();
    await page.getByRole("menuitem", { name: "Compare editions" }).click();
  } else {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Compare editions" })
      .click();
  }
  await expect(page).toHaveURL(/\/editions$/);
  await expect(page.locator("main h1")).toContainText("One core. Two editions.");
});

test("architecture component selection updates its trust boundary details", async ({ page }) => {
  await page.goto("/architecture");
  await page.getByRole("button", { name: /Authenticated communication/ }).click();
  await expect(page.getByRole("heading", { name: "Communication layer" })).toBeVisible();
  await expect(page.getByText("Authenticated service-to-service requests")).toBeVisible();
});

test("documentation search and topic navigation work", async ({ page }) => {
  await page.goto("/docs");
  const search = page.getByRole("textbox", { name: "Search documentation" });
  await search.fill("campaign planning");
  await page.getByRole("button", { name: /Campaign planning and approvals/ }).click();
  await expect(page.locator(".docs-article h1")).toHaveText("Campaign planning and approvals");
  await expect(page.getByRole("link", { name: "Open source documentation" })).toHaveAttribute(
    "href",
    /docs\/campaigns\.md$/,
  );
});

test("product tour walks an isolated simulated campaign without network calls", async ({
  page,
}, testInfo) => {
  const externalRequests: string[] = [];
  page.on("request", (request) => {
    if (request.url().startsWith("http") && !request.url().includes("127.0.0.1:3111"))
      externalRequests.push(request.url());
  });
  await page.goto("/product-tour");
  await expect(page.getByText("NOT CONNECTED TO LIVE INFRASTRUCTURE")).toBeVisible();
  const goTo = async (label: string) => {
    if (testInfo.project.name === "mobile")
      await page.getByRole("button", { name: "Open demo navigation" }).click();
    await page.getByRole("button", { name: label, exact: true }).click();
  };
  await goTo("Campaigns");
  await goTo("Approval review");
  await page.getByRole("button", { name: /Simulate independent approval/ }).click();
  await goTo("Execution timeline");
  for (let i = 0; i < 4; i += 1)
    await page.getByRole("button", { name: /Advance simulated step/ }).click();
  await goTo("Recovery & verification");
  await expect(page.getByRole("heading", { name: "Sample workflow verified" })).toBeVisible();
  await goTo("Audit history");
  await expect(
    page.getByText("All audit entries in this tour are generated in the browser"),
  ).toBeVisible();
  expect(externalRequests).toEqual([]);
});

test("contact form reports that no submission occurred without an endpoint", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Name").fill("Sample User");
  await page.getByLabel("Work email").fill("sample@example.test");
  await page.getByLabel("What would you like to discuss?").selectOption("Technical evaluation");
  await page
    .getByLabel("Message")
    .fill("I would like to learn more about a Kordex technical evaluation.");
  await page.getByRole("button", { name: "Send inquiry" }).click();
  await expect(page.getByRole("status")).toContainText("Your message was not sent");
});

test("contact form requires valid fields before submission", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send inquiry" }).click();
  await expect(page.getByLabel("Name")).toBeFocused();
  await expect(page.getByLabel("Name")).toHaveAttribute("required", "");
  await page.getByLabel("Name").fill("Sample User");
  await page.getByLabel("Work email").fill("not-an-email");
  await expect
    .poll(() =>
      page
        .getByLabel("Work email")
        .evaluate((element) => (element as HTMLInputElement).validity.valid),
    )
    .toBe(false);
});

test("key public pages have no critical or serious axe violations", async ({ page }) => {
  for (const route of [
    "/",
    "/architecture",
    "/security",
    "/docs",
    "/contact",
    "/product-tour",
    "/editions",
    "/features",
    "/integrations",
  ]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const details = results.violations.flatMap((violation) =>
      violation.nodes.map((node) => ({
        id: violation.id,
        impact: violation.impact,
        target: node.target,
        summary: node.failureSummary,
      })),
    );
    expect(details, `${route} axe findings: ${JSON.stringify(details, null, 2)}`).toEqual([]);
  }
});

test("public pages do not overflow at the selected viewport", async ({ page }) => {
  for (const route of [
    "/",
    "/platform",
    "/architecture",
    "/security",
    "/docs",
    "/contact",
    "/product-tour",
    "/editions",
    "/features",
    "/integrations",
  ]) {
    await page.goto(route);
    const width = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    }));
    expect(width.scroll, `${route} horizontal overflow at ${width.viewport}px`).toBeLessThanOrEqual(
      width.viewport,
    );
  }
});

test("SEO endpoints and canonical metadata are present", async ({ page, request }) => {
  await page.goto("/platform/fleet-management");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/platform\/fleet-management$/,
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /inventory/i);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
});

test("internal links on public routes resolve successfully", async ({ page, request }) => {
  const broken: string[] = [];
  for (const route of routes) {
    await page.goto(route);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((anchors) => [
        ...new Set(
          anchors.map((anchor) => (anchor as HTMLAnchorElement).getAttribute("href") || ""),
        ),
      ]);
    for (const href of hrefs) {
      const path = href.split(/[?#]/, 1)[0];
      const response = await request.get(path);
      if (!response.ok()) broken.push(`${route} → ${href} (${response.status()})`);
    }
  }
  expect(broken).toEqual([]);
});
