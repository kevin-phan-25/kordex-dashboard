import { expect, test, type Page, type Route } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/platform",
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
  "/docs/architecture",
  "/docs/m3-host-qualification",
  "/roadmap",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/product-tour",
  "/deploy",
  "/how-it-works",
];

const contactEndpoint = "https://contact.example.test/submit";
const contactCorsHeaders = {
  "access-control-allow-origin": "http://127.0.0.1:3100",
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "accept,content-type",
};

async function mockContactEndpoint(page: Page, handlePost: (route: Route) => Promise<void>) {
  let postCount = 0;
  await page.route(contactEndpoint, async (route) => {
    if (route.request().method() === "OPTIONS") {
      await route.fulfill({ status: 204, headers: contactCorsHeaders });
      return;
    }
    postCount += 1;
    await handlePost(route);
  });
  return () => postCount;
}

async function fillContactInquiry(page: Page) {
  await page.getByLabel("Name").fill("Sample Person");
  await page.getByLabel("Work email").fill("sample@example.test");
  await page.getByLabel("Organization Optional").fill("Example Org");
  await page.getByLabel("Role Optional").selectOption({ label: "Security" });
  await page
    .getByLabel("Approximate infrastructure size Optional")
    .selectOption({ label: "Not sure / prefer to discuss" });
  await page
    .getByLabel("Deployment environment Optional")
    .selectOption({ label: "Restricted network" });
  await page.getByLabel("Inquiry category").selectOption("Technical questions");
  await page.getByLabel("Message Optional").fill("Question about local approval and safety.");
}

async function expectContactInquiryPreserved(page: Page) {
  await expect(page.getByLabel("Name")).toHaveValue("Sample Person");
  await expect(page.getByLabel("Work email")).toHaveValue("sample@example.test");
  await expect(page.getByLabel("Organization Optional")).toHaveValue("Example Org");
  await expect(page.getByLabel("Role Optional")).toHaveValue("Security");
  await expect(page.getByLabel("Approximate infrastructure size Optional")).toHaveValue(
    "Not sure / prefer to discuss",
  );
  await expect(page.getByLabel("Deployment environment Optional")).toHaveValue(
    "Restricted network",
  );
  await expect(page.getByLabel("Inquiry category")).toHaveValue("Technical questions");
  await expect(page.getByLabel("Message Optional")).toHaveValue(
    "Question about local approval and safety.",
  );
}

test("all public routes render meaningful page content", async ({ page }) => {
  test.setTimeout(120000);
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main h1").first(), route).toBeVisible();
    await expect(page).toHaveTitle(/KORDEX/i);
  }
});

test("Website Studio fails closed until owner authentication is configured", async ({ page }) => {
  const privatePages = [
    "/admin",
    "/admin/media",
    "/admin/media/new",
    "/admin/pages",
    "/admin/branding",
    "/admin/history",
    "/admin/settings",
    "/admin/preview",
  ];
  for (const route of privatePages) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page).toHaveURL(/\/admin\/sign-in$/);
    await expect(page.getByRole("heading", { name: "Kordex Website Studio" })).toBeVisible();
    await expect(page.getByText(/Owner sign-in is not configured/)).toBeVisible();
  }

  const mediaResponse = await page.request.get("/api/studio/media");
  expect(mediaResponse.status()).toBe(503);
  await expect(mediaResponse.json()).resolves.toMatchObject({
    error: "Website Studio owner authentication is not configured.",
  });
});

test("homepage explains KORDEX, available capabilities, and clear next steps", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Coordinate fleet maintenance. Keep safety local.",
  );
  await expect(page.getByText(/Vendor-neutral Kubernetes fleet operations/)).toBeVisible();
  await expect(page.getByText(/platform teams a self-hosted view/)).toBeVisible();

  const capabilityList = page.getByRole("list", { name: "Implemented capabilities" });
  for (const capability of [
    "Fleet inventory",
    "Workload visibility",
    "Signed maintenance campaigns",
    "Constrained worker drain and recovery",
  ]) {
    await expect(capabilityList).toContainText(capability);
  }

  await expect(page.getByRole("link", { name: "Explore the product tour" })).toHaveAttribute(
    "href",
    "/product-tour",
  );
  await expect(page.getByRole("link", { name: "Read the documentation" })).toHaveAttribute(
    "href",
    "/docs",
  );
  await expect(
    page.getByText(/fictional sample data and does not connect to live infrastructure/),
  ).toBeVisible();

  const architecture = page.getByRole("figure", { name: /Architecture at a glance/ });
  await expect(architecture).toBeVisible();
  await expect(architecture).toContainText("Local operator");
  await expect(architecture).toContainText("may hold work");
  await expect(architecture).toContainText("no live connection");

  await expect(page.getByRole("heading", { name: "Implemented capabilities" })).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "One coordinated workflow. Safety stays with each cluster.",
    }),
  ).toBeVisible();
  await expect(page.getByText(/not production-qualified/)).toBeVisible();
  await expect(page.getByText(/release candidate in preparation/)).toBeVisible();
  await expect(page.getByText(/No verified public download has been published yet/)).toBeVisible();
  await expect(page.getByText(/no generally available commercial package/)).toBeVisible();

  await page.goto("/about");
  await expect(page.locator(".about-kordex-wordmark")).toHaveText("KORDEX");
  await expect(
    page.getByRole("heading", {
      name: "Kubernetes Orchestrated Reliable Delegation with Enforced eXecution",
      exact: true,
    }),
  ).toBeVisible();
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
  await expect(
    page.getByRole("heading", {
      name: "Community development is public. Enterprise is in progress.",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Public repository · release candidate in preparation"),
  ).toBeVisible();
  await expect(
    page.getByText("Early access · in development · not generally available"),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Production safety is never a paid feature." }),
  ).toBeVisible();
  await expect(
    page.getByText(
      /No pricing, trial, software license, Community release, or orderable Enterprise package is published/,
    ),
  ).toBeVisible();
});

test("platform, solutions, and edition pages explain scope and maturity", async ({ page }) => {
  await page.goto("/platform");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Kubernetes fleets");
  await expect(page.getByText(/vendor-neutral coordination layer/i)).toBeVisible();
  await expect(
    page.getByRole("figure", { name: /One plan\. Local checks at each cluster/i }),
  ).toContainText("Illustrative architecture view, not a live system connection");
  await expect(
    page.getByRole("figure", { name: /One plan\. Local checks at each cluster/i }),
  ).toContainText("local disruption veto");
  await expect(
    page.getByRole("heading", { name: /implemented, demonstrated, and still pending/i }),
  ).toBeVisible();
  await expect(
    page.getByText(/M3 remains NOT COMPLETE, with 0\/22 real-host rows accepted/),
  ).toBeVisible();
  await expect(page.getByText(/GKE qualification pending/i)).toBeVisible();

  await page.goto("/solutions");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("teams and environments");
  await expect(
    page.getByRole("heading", { name: /Bring Linux hosts into the maintenance plan/i }),
  ).toBeVisible();
  await expect(page.locator('main a[href="/solutions/private-infrastructure"]')).toContainText(
    "site-specific network and disconnected qualification remain open",
  );
  await expect(
    page.getByText(/do not imply provider certification or production qualification/),
  ).toBeVisible();

  await page.goto("/solutions/kubernetes");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("local safety");
  await expect(
    page.getByText(/host and GKE upgrade paths remain opt-in and not production-qualified/i),
  ).toBeVisible();
});

test("desktop and mobile navigation expose working links", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name !== "desktop") {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(mobileNav).toBeVisible();
    await mobileNav.locator('[data-nav-group="Product"] summary').click();
    await mobileNav.getByRole("link", { name: "Platform overview" }).click();
    await expect(page).toHaveURL(/\/platform$/);
  } else {
    const mainNav = page.getByRole("navigation", { name: "Main navigation" });
    await mainNav.locator('[data-nav-group="Product"] summary').click();
    await mainNav.getByRole("link", { name: "Platform overview" }).click();
    await expect(page).toHaveURL(/\/platform$/);
    await expect(page.locator("main h1")).toContainText("Maintenance");
  }
});

test("navigation stays clear and reachable across desktop, tablet, and mobile widths", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.goto("/");
  const navigationGroups = ["Product", "Solutions", "Editions", "Resources"];
  const mobileGroupDestinations = [
    ["Product", ["Platform overview", "Fleet management", "Product tour"]],
    ["Solutions", ["Solutions overview", "Kubernetes operations"]],
    ["Editions", ["Edition overview", "Community", "Enterprise"]],
    ["Resources", ["Documentation", "Deployment", "Security", "Roadmap"]],
  ];

  for (const width of [
    1920, 1440, 1366, 1280, 1024, 1023, 980, 900, 800, 768, 767, 430, 390, 375,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    const desktop = page.getByRole("navigation", { name: "Main navigation" });
    const mobileToggle = page.locator('button[aria-controls="mobile-navigation"]');
    const layout = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: innerWidth,
      header: document.querySelector(".site-header")!.getBoundingClientRect(),
      main: document.querySelector("main")!.getBoundingClientRect(),
    }));
    expect(layout.document, `no horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      layout.viewport,
    );

    if (width >= 1024) {
      await expect(desktop, `desktop nav visible at ${width}px`).toBeVisible();
      await expect(mobileToggle, `hamburger omitted on desktop at ${width}px`).toBeHidden();
      await expect(desktop.locator("[data-nav-group]")).toHaveCount(4);
      for (const group of navigationGroups) {
        await expect(desktop.locator(`[data-nav-group="${group}"] summary`)).toBeVisible();
      }
      await expect(desktop.getByRole("link", { name: "About", exact: true })).toBeVisible();
      await expect(desktop.getByRole("link", { name: "Contact", exact: true })).toBeVisible();
      expect(layout.main.y).toBeGreaterThanOrEqual(layout.header.height - 1);
      expect(layout.header.height, `header stays compact at ${width}px`).toBeLessThanOrEqual(136);
      continue;
    }

    await expect(desktop, `desktop nav hidden at ${width}px`).toBeHidden();
    await expect(mobileToggle, `hamburger visible at ${width}px`).toBeVisible();
    await expect(page.locator("#mobile-navigation")).toBeHidden();
    await mobileToggle.click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(mobileNav).toBeVisible();
    for (const [group, links] of mobileGroupDestinations) {
      const detail = mobileNav.locator(`[data-nav-group="${group}"]`);
      await expect(
        detail.locator("summary"),
        `${group} group is available at ${width}px`,
      ).toBeVisible();
      await detail.locator("summary").click();
      for (const label of links) {
        await expect(
          detail.getByRole("link", { name: label, exact: true }),
          `${label} is available under ${group} at ${width}px`,
        ).toBeVisible();
      }
    }
    await expect(mobileNav.getByRole("link", { name: "About", exact: true })).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "Contact", exact: true })).toBeVisible();
    const menuBox = await mobileNav.boundingBox();
    expect(menuBox?.height).toBeGreaterThan(0);
    expect((menuBox?.x ?? 0) + (menuBox?.width ?? 0)).toBeLessThanOrEqual(width);
    const flow = await page.evaluate(() => ({
      headerBottom: document.querySelector(".site-header")!.getBoundingClientRect().bottom,
      mainTop: document.querySelector("main")!.getBoundingClientRect().top,
    }));
    expect(menuBox!.y, `mobile menu begins below the header at ${width}px`).toBeGreaterThanOrEqual(
      flow.headerBottom - 1,
    );
    expect(
      flow.mainTop,
      `mobile menu overlays without shifting the page at ${width}px`,
    ).toBeGreaterThanOrEqual(flow.headerBottom - 1);
    await mobileToggle.click();
    await expect(mobileNav).toBeHidden();
  }
});

test("desktop menu links navigate from their section at wide and compact widths", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop");
  test.setTimeout(120000);
  const destinations = [
    { group: "Product", label: "Platform overview", href: "/platform" },
    { group: "Solutions", label: "Solutions overview", href: "/solutions" },
    { group: "Product", label: "How it works", href: "/how-it-works" },
    { group: "Resources", label: "Security", href: "/security" },
    { group: "Resources", label: "Deployment", href: "/deploy" },
    { group: "Editions", label: "Edition overview", href: "/editions" },
    { group: "Resources", label: "Documentation", href: "/docs" },
  ];

  for (const width of [1440, 1280, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const destination of destinations) {
      await page.goto("/");
      const detail = page
        .getByRole("navigation", { name: "Main navigation" })
        .locator(`[data-nav-group="${destination.group}"]`);
      await detail.locator("summary").click();
      const link = detail.getByRole("link", { name: destination.label, exact: true });
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(
        new RegExp(destination.href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
      );
      await expect(page.locator("main h1").first()).toBeVisible();
    }
  }
});

test("desktop dropdowns close predictably and remain keyboard navigable", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const product = nav.locator('[data-nav-group="Product"]');
  const productSummary = product.locator("summary");
  const platformLink = product.getByRole("link", { name: "Platform overview" });

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("banner").getByRole("link", { name: "KORDEX home" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(productSummary).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(product).toHaveAttribute("open", "");
  await page.keyboard.press("Tab");
  await expect(platformLink).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(product).not.toHaveAttribute("open", "");
  await expect(productSummary).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(product).toHaveAttribute("open", "");
  await page.keyboard.press("Tab");
  await expect(platformLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/platform$/);

  await page.goto("/");
  const solutions = nav.locator('[data-nav-group="Solutions"]');
  await productSummary.click();
  await expect(product).toHaveAttribute("open", "");
  await solutions.locator("summary").click();
  await expect(solutions).toHaveAttribute("open", "");
  await expect(product).not.toHaveAttribute("open", "");

  await page.locator("main h1").click();
  await expect(solutions).not.toHaveAttribute("open", "");
});

test("editions navigation marks the page without guessing the active section fragment", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop");
  const editionsGroupSelector = '[data-nav-group="Editions"]';

  for (const route of ["/editions", "/editions#community", "/editions#enterprise"]) {
    await page.goto(route);
    const editions = page
      .getByRole("navigation", { name: "Main navigation" })
      .locator(editionsGroupSelector);
    await expect(editions.locator("summary")).toHaveClass(/groupActive/);
    if (!(await editions.evaluate((element) => (element as HTMLDetailsElement).open))) {
      await editions.locator("summary").click();
    }
    await expect(editions.getByRole("link", { name: "Edition overview" })).toBeVisible();
    await expect(editions.locator('a[aria-current="page"]')).toHaveCount(1);
    await expect(editions.getByRole("link", { name: "Edition overview" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(editions.getByRole("link", { name: "Community" })).not.toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(
      editions.getByRole("link", { name: "Enterprise", exact: true }),
    ).not.toHaveAttribute("aria-current", "page");
  }
});

test("mobile navigation groups expand, links close the menu, and history remains usable", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/security");
  const toggle = page.getByRole("button", { name: "Open navigation menu" });
  const toggleBounds = await toggle.boundingBox();
  expect(toggleBounds).not.toBeNull();
  await page.touchscreen.tap(
    (toggleBounds?.x ?? 0) + (toggleBounds?.width ?? 0) / 2,
    (toggleBounds?.y ?? 0) + (toggleBounds?.height ?? 0) / 2,
  );
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(nav).toBeVisible();

  const docsLink = nav.getByRole("link", { name: "Documentation" });
  await nav.locator('[data-nav-group="Resources"] summary').click();
  await expect(docsLink).toBeVisible();
  await docsLink.click();
  await expect(page).toHaveURL(/\/docs$/);
  await expect(nav).not.toBeVisible();
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await page.goBack();
  await expect(page).toHaveURL(/\/security$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/docs$/);

  await page.setViewportSize({ width: 390, height: 430 });
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const shortMenu = page.getByRole("navigation", { name: "Mobile navigation" });
  await shortMenu.locator(".mobile-nav-group").nth(0).locator("summary").click();
  const scrollMetrics = await shortMenu.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    bottom: element.getBoundingClientRect().bottom,
  }));
  expect(scrollMetrics.clientHeight).toBeLessThanOrEqual(430 - 72);
  expect(scrollMetrics.scrollHeight).toBeGreaterThan(scrollMetrics.clientHeight);
  expect(scrollMetrics.bottom).toBeLessThanOrEqual(430);
  await shortMenu.evaluate((element) => element.scrollTo(0, 0));
  const fleetManagement = shortMenu.getByRole("link", { name: "Fleet management" });
  await fleetManagement.scrollIntoViewIfNeeded();
  await expect(fleetManagement).toBeInViewport();
  await shortMenu.evaluate((element) => element.scrollTo(0, element.scrollHeight));
  const aboutLink = shortMenu.getByRole("link", { name: "About" });
  await aboutLink.scrollIntoViewIfNeeded();
  await expect(aboutLink).toBeInViewport();

  await page.locator('button[aria-controls="mobile-navigation"]').click();
  await expect(nav).toBeHidden();
  await page.locator('button[aria-controls="mobile-navigation"]').click();
  await expect(nav).toBeVisible();
  await page.mouse.click(4, 200);
  await expect(nav).toBeHidden();
});

test("native disclosures preserve desktop and mobile navigation without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto("/");
  const mobileNav = page.getByRole("navigation", {
    name: "Navigation links without JavaScript",
  });
  await expect(mobileNav).toBeVisible();
  const fallbackHrefs = await mobileNav
    .locator("a")
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).getAttribute("href")));
  for (const href of [
    "/platform",
    "/platform/fleet-management",
    "/platform/orchestration",
    "/platform/execution-safety",
    "/platform/recovery",
    "/solutions",
    "/solutions/enterprise",
    "/solutions/kubernetes",
    "/solutions/linux",
    "/solutions/private-infrastructure",
    "/editions#community",
    "/editions#enterprise",
    "/docs",
    "/deploy",
    "/security",
    "/roadmap",
    "/about",
    "/contact",
  ]) {
    expect(fallbackHrefs, `no-JavaScript navigation includes ${href}`).toContain(href);
  }
  await mobileNav.getByRole("link", { name: "Fleet management" }).click();
  await expect(page).toHaveURL(/\/platform\/fleet-management$/);
  await expect(page.locator("main h1")).toBeVisible();

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const desktopNav = page.getByRole("navigation", { name: "Main navigation" });
  await desktopNav.locator('[data-nav-group="Product"] summary').click();
  await desktopNav.getByRole("link", { name: "Platform overview" }).click();
  await expect(page).toHaveURL(/\/platform$/);
  await expect(page.locator("main h1")).toBeVisible();
  await context.close();
});

test("editions navigation opens the proposed product model on desktop and mobile", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "desktop") {
    const desktopNav = page.getByRole("navigation", { name: "Main navigation" });
    await desktopNav.locator('[data-nav-group="Editions"] summary').click();
    await desktopNav.getByRole("link", { name: "Edition overview" }).click();
  } else {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
    await mobileNav.locator('[data-nav-group="Editions"] summary').click();
    await mobileNav.getByRole("link", { name: "Edition overview" }).click();
  }
  await expect(page).toHaveURL(/\/editions$/);
  await expect(page.locator("main h1")).toContainText("Enterprise is in progress");
});

test("architecture component selection updates its trust boundary details", async ({ page }) => {
  await page.goto("/architecture");
  await page.getByRole("button", { name: /Authenticated communication/ }).click();
  await expect(page.getByRole("heading", { name: "Communication layer" })).toBeVisible();
  await expect(page.getByText("Authenticated service-to-service requests")).toBeVisible();
});

test("documentation search, deep links, maturity context, and source navigation work", async ({
  page,
}) => {
  await page.goto("/docs");
  const search = page.getByRole("searchbox", { name: "Search documentation topics" });
  await search.fill("campaign planning");
  const campaignTopic = page.getByRole("link", { name: /Campaign planning and approvals/ });
  await expect(campaignTopic).toHaveAttribute("href", "/docs/campaigns");
  await campaignTopic.click();
  await expect(page).toHaveURL(/\/docs\/campaigns$/);
  await expect(page.locator(".docs-article h1")).toHaveText("Campaign planning and approvals");
  await expect(page.getByText("Implemented campaign workflow")).toBeVisible();
  await expect(page.getByRole("link", { name: "Open authoritative core source" })).toHaveAttribute(
    "href",
    /docs\/campaigns\.md$/,
  );
  await page.goto("/docs/architecture#section-1");
  await expect(page.locator("#section-1")).toContainText("Agent and operator");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("searchbox", { name: "Search documentation topics" })).toBeFocused();
});

test("product tour walks an isolated simulated campaign without network calls", async ({
  page,
}, testInfo) => {
  test.setTimeout(90000);
  const externalRequests: string[] = [];
  page.on("request", (request) => {
    if (request.url().startsWith("http") && !request.url().includes("127.0.0.1:3100"))
      externalRequests.push(request.url());
  });
  await page.goto("/product-tour");
  await expect(
    page.getByText("FICTIONAL SAMPLE DATA · NOT CONNECTED TO LIVE INFRASTRUCTURE"),
  ).toBeVisible();
  if (testInfo.project.name === "mobile") {
    const menuButton = page.getByRole("button", { name: "Open demo navigation" });
    await menuButton.click();
    await expect(page.getByRole("button", { name: "Overview", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menuButton).toBeFocused();
  }
  const goTo = async (label: string) => {
    if (testInfo.project.name === "mobile")
      await page.getByRole("button", { name: "Open demo navigation" }).click();
    await page.getByRole("button", { name: label, exact: true }).click();
  };
  await goTo("Workload safety");
  await expect(page.locator(".demo-page-heading h1")).toHaveText("Workload safety observations");
  await expect(page.getByRole("table")).toContainText("payments-api");
  await expect(page.getByRole("table")).toContainText("0 disruptions");
  const workloadA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(workloadA11y.violations, "simulated workload safety view axe findings").toEqual([]);
  await goTo("Campaigns");
  await expect(page.getByText(/payments-api PDB allows 0 disruptions/)).toBeVisible();
  await page.getByRole("button", { name: /Simulate resolving the blocker/ }).click();
  await goTo("Approval review");
  await page.getByRole("button", { name: /Simulate independent approval/ }).click();
  await goTo("Execution timeline");
  for (let i = 0; i < 3; i += 1)
    await page.getByRole("button", { name: /Advance simulated step/ }).click();
  await goTo("Recovery & verification");
  await expect(page.getByRole("heading", { name: "Sample workflow verified" })).toBeVisible();
  await goTo("Audit history");
  await expect(
    page.getByText("All audit entries in this tour are generated in the browser"),
  ).toBeVisible();
  expect(externalRequests).toEqual([]);
});

test("contact page presents the configured delivery status, email fallback, and documentation", async ({
  page,
}) => {
  await page.goto("/contact");
  await expect(page.getByText(/No contact service is configured on this site/)).toBeVisible();
  await expect(page.getByRole("link", { name: "kordex.fleet.platform@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:kordex.fleet.platform@gmail.com",
  );
  await expect(page.getByRole("link", { name: "Explore documentation" })).toHaveAttribute(
    "href",
    "/docs",
  );
  await expect(page.getByRole("link", { name: "Privacy notice" })).toHaveAttribute(
    "href",
    "/privacy",
  );
});

test("contact form requires valid fields before submission", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Prepare email draft" }).click();
  await expect(page.getByLabel("Name")).toBeFocused();
  await expect(page.getByLabel("Name")).toHaveAttribute("required", "");
  for (const label of ["Work email", "Inquiry category"]) {
    await expect(page.getByLabel(label)).toHaveAttribute("required", "");
  }
  for (const label of [
    "Organization",
    "Role",
    "Approximate infrastructure size",
    "Deployment environment",
  ])
    await expect(page.getByLabel(new RegExp(label))).not.toHaveAttribute("required", "");
  await expect(page.getByLabel("Message Optional")).not.toHaveAttribute("required", "");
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

test("email fallback prepares a draft without claiming delivery or sending a request", async ({
  page,
}) => {
  const postRequests: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") postRequests.push(request.url());
  });
  await page.goto("/contact");
  await page.getByLabel("Name").fill("Sample Person");
  await page.getByLabel("Work email").fill("sample@example.test");
  await page.getByLabel("Inquiry category").selectOption("Technical questions");
  await page.getByLabel("Message Optional").fill("Question about local approval and safety.");
  await page.getByRole("button", { name: "Prepare email draft" }).click();

  await expect(page.getByRole("status")).toContainText("This website has not sent your inquiry");
  const preparedEmail = page.getByRole("link", { name: "Open prepared email" });
  await expect(preparedEmail).toHaveAttribute(
    "href",
    /^mailto:kordex\.fleet\.platform@gmail\.com\?/,
  );
  const href = await preparedEmail.getAttribute("href");
  expect(href).toContain("sample%40example.test");
  expect(href).toContain("Question%20about%20local%20approval%20and%20safety.");
  expect(postRequests).toEqual([]);
});

test("configured contact endpoint reports service acceptance without claiming email delivery", async ({
  page,
}) => {
  test.skip(
    process.env.CONTACT_SERVICE_E2E !== "1",
    "requires a build with the test contact endpoint configured",
  );
  let submittedBody: Record<string, string> | undefined;
  const postCount = await mockContactEndpoint(page, async (route) => {
    submittedBody = route.request().postDataJSON() as Record<string, string>;
    await route.fulfill({
      status: 202,
      headers: { ...contactCorsHeaders, "content-type": "application/json" },
      body: "{}",
    });
  });

  await page.goto("/contact");
  await expect(page.getByRole("button", { name: "Send inquiry" })).toBeVisible();
  await fillContactInquiry(page);
  await page.getByRole("button", { name: "Send inquiry" }).click();

  await expect(page.getByRole("status")).toContainText(
    "The configured contact service accepted your inquiry.",
  );
  await expect(page.getByRole("status")).toContainText(
    "does not confirm email delivery or a reply",
  );
  await expect(page.getByRole("link", { name: "Open prepared email" })).toHaveCount(0);
  await expect(page.getByLabel("Name")).toHaveValue("");
  expect(postCount()).toBe(1);
  expect(submittedBody).toMatchObject({
    name: "Sample Person",
    email: "sample@example.test",
    organization: "Example Org",
    inquiry: "Technical questions",
    message: "Question about local approval and safety.",
  });
});

test("configured contact endpoint HTTP errors preserve values and offer email without claiming rejection", async ({
  page,
}) => {
  test.skip(
    process.env.CONTACT_SERVICE_E2E !== "1",
    "requires a build with the test contact endpoint configured",
  );
  const postCount = await mockContactEndpoint(page, async (route) => {
    await route.fulfill({
      status: 503,
      headers: { ...contactCorsHeaders, "content-type": "application/json" },
      body: "{}",
    });
  });

  await page.goto("/contact");
  await fillContactInquiry(page);
  await page.getByRole("button", { name: "Send inquiry" }).click();

  const errorNotice = page.locator(".contact-form").getByRole("alert");
  await expect(errorNotice).toContainText(
    "returned an error response and did not confirm acceptance",
  );
  await expect(errorNotice).toContainText("Processing may have occurred");
  await expect(errorNotice).not.toContainText("did not accept your inquiry");
  await expectContactInquiryPreserved(page);
  const preparedEmail = page.getByRole("link", { name: "Open prepared email" });
  await expect(preparedEmail).toHaveAttribute(
    "href",
    /^mailto:kordex\.fleet\.platform@gmail\.com\?/,
  );
  await expect(preparedEmail).toHaveAttribute("href", /sample%40example\.test/);
  expect(postCount()).toBe(1);
});

test("configured contact endpoint network errors preserve values and report unknown outcome", async ({
  page,
}) => {
  test.skip(
    process.env.CONTACT_SERVICE_E2E !== "1",
    "requires a build with the test contact endpoint configured",
  );
  const postCount = await mockContactEndpoint(page, async (route) => {
    await route.abort("failed");
  });

  await page.goto("/contact");
  await fillContactInquiry(page);
  await page.getByRole("button", { name: "Send inquiry" }).click();

  const errorNotice = page.locator(".contact-form").getByRole("alert");
  await expect(errorNotice).toContainText(
    "could not determine whether the contact service accepted",
  );
  await expect(errorNotice).toContainText(
    "may have received the request before the connection failed",
  );
  await expect(errorNotice).not.toContainText("did not accept your inquiry");
  await expectContactInquiryPreserved(page);
  const preparedEmail = page.getByRole("link", { name: "Open prepared email" });
  await expect(preparedEmail).toHaveAttribute("href", /sample%40example\.test/);
  expect(postCount()).toBe(1);
});

test("security and deployment pages distinguish implemented controls from qualification", async ({
  page,
}) => {
  await page.goto("/security");
  await expect(page.getByRole("heading", { name: /controls you can inspect/i })).toBeVisible();
  await expect(page.getByText(/OIDC authorization code flow with PKCE/)).toBeVisible();
  await expect(page.getByText(/Agent identity is separate from a browser user/)).toBeVisible();
  await expect(page.getByText(/0 of 22 required rows are accepted/)).toBeVisible();
  await expect(page.getByText(/does not claim SOC 2, ISO 27001, FedRAMP, or FIPS/)).toBeVisible();
  await expect(page.getByRole("link", { name: "0e2ec1c56ac7" })).toHaveAttribute(
    "href",
    "https://github.com/kevin-phan-25/kordex/commit/0e2ec1c56ac74cfb045a0c33ab288835fb61ee6f",
  );
  await expect(page.locator(".source-revision-note")).toContainText(
    /core documentation links below follow the current main branch and may change/,
  );
  await expect(
    page.locator(".source-revision-note code").filter({ hasText: "main" }),
  ).toBeVisible();

  await page.goto("/deploy");
  await expect(
    page.getByRole("heading", { name: /choose where the coordination plane runs/i }),
  ).toBeVisible();
  await expect(page.getByText(/A disconnected cluster cannot report live state/)).toBeVisible();
  await expect(
    page.getByText(/GKE node-pool upgrade path remains disabled and unqualified/),
  ).toBeVisible();
  await expect(page.getByText(/EKS and AKS node-pool upgrades are unsupported/)).toBeVisible();
  await expect(page.getByRole("link", { name: /View qualification status/ })).toHaveAttribute(
    "href",
    "/roadmap",
  );
});

test("privacy and terms pages use navigable, scoped legal presentation", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
  await expect(page.locator("#contact-data")).toContainText(/does not send it/i);
  await expect(page.locator("#website-studio")).toContainText(/owner-only Website Studio/);
  await expect(page.locator("#hosting")).toContainText(/does not implement analytics/);
  await expect(page.locator("#contact-data")).toContainText(/does not set a retention period/);

  await page.goto("/terms");
  await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
  await expect(page.locator("#product-terms")).toContainText(/does not grant a product license/);
  await expect(page.locator("#product-terms")).toContainText(/No trial or Enterprise purchase/);
  await expect(page.locator("#sample-tour")).toContainText(/fictional/);
});

test("homepage share metadata matches the new positioning", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("KORDEX | Upgrade infrastructure. Not your risk.");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /coordinates Kubernetes maintenance across self-hosted fleets/,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "KORDEX | Upgrade infrastructure. Not your risk.",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /images\/brand\/kordex-social\.webp/,
  );
});

test("release and qualification labels match reviewed public core evidence", async ({ page }) => {
  await page.goto("/");
  const community = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: "Community", exact: true }) });
  await expect(community).toContainText("release candidate in preparation");
  await expect(community).toContainText("No verified public download has been published yet");
  await expect(community).not.toContainText(/\bRC\d+\b/);
  await expect(
    page.getByText(/Host package and GKE node-pool upgrade paths remain opt-in/i),
  ).toBeVisible();

  await page.goto("/roadmap");
  const labDemo = page
    .locator(".maturity-group")
    .filter({ hasText: "Linux host package & reboot (M3)" });
  await expect(labDemo.getByRole("heading", { name: "LAB DEMONSTRATED" })).toBeVisible();
  await expect(labDemo).toContainText("2026-12-03");
  await expect(labDemo).toContainText("0/22 accepted");
  await expect(labDemo).toContainText("NOT COMPLETE");

  const gke = page.locator(".maturity-group").filter({ hasText: "GKE node-pool upgrades" });
  await expect(gke.getByRole("heading", { name: "QUALIFICATION PENDING" })).toBeVisible();
  await expect(gke).toContainText("disabled-by-default gate");
  await expect(gke).toContainText("pending until Debian 13 and genuine RHEL 9.8+");
  await expect(gke).toContainText(
    "ValidateOnly/drain checks do not perform a node-pool version upgrade",
  );
  await expect(gke.locator(".maturity-state")).toHaveCSS("color", "rgb(216, 182, 83)");
});

test("key public pages have no critical or serious axe violations", async ({ page }) => {
  test.setTimeout(90000);
  for (const route of [
    "/",
    "/platform",
    "/platform/fleet-management",
    "/solutions",
    "/solutions/kubernetes",
    "/how-it-works",
    "/deploy",
    "/architecture",
    "/security",
    "/docs",
    "/docs/architecture",
    "/docs/m3-host-qualification",
    "/contact",
    "/privacy",
    "/terms",
    "/product-tour",
    "/editions",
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
  test.setTimeout(90000);
  for (const route of [
    "/",
    "/how-it-works",
    "/deploy",
    "/platform",
    "/platform/fleet-management",
    "/solutions",
    "/solutions/private-infrastructure",
    "/architecture",
    "/security",
    "/privacy",
    "/terms",
    "/docs",
    "/contact",
    "/product-tour",
    "/editions",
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

test("homepage fits 1440, laptop, tablet, 390px, and narrow 375px viewports", async ({ page }) => {
  test.setTimeout(60000);
  for (const width of [1440, 1280, 768, 390, 375]) {
    await page.setViewportSize({ width, height: width < 600 ? 812 : 900 });
    await page.goto("/");
    const layout = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(layout.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      layout.viewport,
    );
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore the product tour" })).toHaveAttribute(
      "href",
      "/product-tour",
    );
    await expect(page.getByRole("link", { name: "Read the documentation" })).toHaveAttribute(
      "href",
      "/docs",
    );
    await expect(page.getByRole("link", { name: "Request Enterprise Evaluation" })).toHaveCount(0);
    if (width >= 1024) {
      const mainNav = page.getByRole("navigation", { name: "Main navigation" });
      await expect(mainNav.getByRole("link", { name: "Contact" })).toBeVisible();
      await expect(mainNav.locator('[data-nav-group="Product"] summary')).toBeVisible();
    } else {
      await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
    }
    await expect(
      page.getByRole("link", { name: "See the proposed product model" }),
    ).toHaveAttribute("href", "/editions");
    await expect(page.getByRole("figure", { name: /Architecture at a glance/ })).toBeVisible();
  }
});

test("Enterprise evaluation links appear in the header and approved page contexts", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Request Enterprise Evaluation" })).toHaveCount(0);
  await expect(
    page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Contact" }),
  ).toBeVisible();
  await expect(page.locator(".site-footer").getByRole("heading")).toHaveText([
    "Product",
    "Solutions",
    "Resources",
    "Project",
  ]);
  await expect(
    page.locator(".site-footer").getByRole("link", { name: "Enterprise", exact: true }),
  ).toHaveAttribute("href", "/editions#enterprise");

  for (const route of routes.filter(
    (path) => !["/", "/platform", "/solutions", "/editions", "/contact"].includes(path),
  )) {
    await page.goto(route);
    await expect(page.locator(".cta-panel")).toHaveCount(0);
  }

  for (const route of ["/platform", "/solutions"]) {
    await page.goto(route);
    await expect(page.locator(".cta-panel")).toHaveCount(1);
    await expect(
      page.locator(".cta-panel").getByRole("link", { name: "Request Enterprise Evaluation" }),
    ).toHaveAttribute("href", "/contact");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(
    page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Contact" }),
  ).toBeVisible();

  await page.goto("/editions");
  const enterprise = page.locator("#enterprise");
  await expect(
    enterprise.getByRole("link", { name: "Request Enterprise Evaluation" }),
  ).toHaveAttribute("href", "/contact");
  await expect(
    page.locator("#community").getByRole("link", { name: "Browse Community repository" }),
  ).toHaveAttribute("href", "https://github.com/kevin-phan-25/kordex");

  await page.goto("/contact");
  const category = page.getByLabel("Inquiry category");
  await expect(category.locator("option")).toHaveText([
    "Select a topic",
    "General inquiry",
    "Community feedback",
    "Technical questions",
    "Enterprise evaluation",
    "Partnership inquiry",
  ]);
});

test("mobile navigation Escape restores focus to its trigger", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "desktop");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
  await page.setViewportSize({ width: 1023, height: 844 });
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).not.toBeVisible();
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeFocused();
});

test("SEO endpoints and canonical metadata are present", async ({ page, request }) => {
  await page.goto("/platform/fleet-management");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/platform\/fleet-management$/,
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /inventory/i);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("/docs/architecture");
});

test("footer keeps secondary pages and policy routes discoverable", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator(".site-footer");
  await expect(footer.getByRole("heading")).toHaveText([
    "Product",
    "Solutions",
    "Resources",
    "Project",
  ]);
  for (const [label, href] of [
    ["Architecture", "/architecture"],
    ["Roadmap", "/roadmap"],
    ["Product Tour", "/product-tour"],
    ["About", "/about"],
    ["Contact", "/contact"],
    ["Security", "/security"],
    ["Privacy", "/privacy"],
    ["Terms", "/terms"],
    ["Deploy", "/deploy"],
    ["Documentation", "/docs"],
    ["Enterprise", "/editions#enterprise"],
  ]) {
    await expect(footer.getByRole("link", { name: label, exact: true })).toHaveAttribute(
      "href",
      href,
    );
  }
  await expect(footer.getByRole("link", { name: /Request|Evaluation/i })).toHaveCount(0);
});

test("internal links on public routes resolve successfully", async ({ page, request }) => {
  test.setTimeout(90000);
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
    const routeResults = await Promise.all(
      hrefs.map(async (href) => {
        const path = href.split(/[?#]/, 1)[0];
        const response = await request.get(path);
        return response.ok() ? null : `${route} → ${href} (${response.status()})`;
      }),
    );
    broken.push(...routeResults.filter((result): result is string => result !== null));
  }
  expect(broken).toEqual([]);
});
