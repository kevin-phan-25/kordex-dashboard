import { expect, test } from "@playwright/test";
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
  "/roadmap",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/product-tour",
  "/deploy",
  "/how-it-works",
];

test("all public routes render meaningful page content", async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main h1").first(), route).toBeVisible();
    await expect(page).toHaveTitle(/Kordex/);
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
  await expect(
    page.getByRole("heading", { name: /shared operational core.*proposed Enterprise direction/i }),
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

test("desktop and mobile navigation expose working links", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(mobileNav).toBeVisible();
    await mobileNav.getByRole("link", { name: "Platform", exact: true }).click();
    await expect(page).toHaveURL(/\/platform$/);
  } else {
    await expect(
      page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name: "Platform", exact: true }),
    ).toBeVisible();
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Platform", exact: true })
      .click();
    await expect(page).toHaveURL(/\/platform$/);
    await expect(page.locator("main h1")).toContainText("maintenance");
  }
});

test("desktop navigation stays available above 767px and mobile navigation starts below it", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.goto("/");
  const desktopDestinations = [
    ["Platform", "/platform"],
    ["Solutions", "/solutions"],
    ["How it works", "/how-it-works"],
    ["Security", "/security"],
    ["Deploy", "/deploy"],
    ["Editions", "/editions"],
    ["Documentation", "/docs"],
  ];
  const mobileDestinations = [
    ["Home", "/"],
    ["Platform", "/platform"],
    ["Solutions", "/solutions"],
    ["How it works", "/how-it-works"],
    ["Architecture", "/architecture"],
    ["Security", "/security"],
    ["Deploy", "/deploy"],
    ["Editions", "/editions"],
    ["Product Tour", "/product-tour"],
    ["Documentation", "/docs"],
    ["Roadmap", "/roadmap"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];

  for (const width of [
    1920, 1440, 1366, 1280, 1024, 1023, 980, 900, 800, 768, 767, 430, 390, 375,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    const desktop = page.locator(".desktop-nav");
    const mobileToggle = page.locator(".mobile-menu-toggle");
    const layout = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: innerWidth,
      header: document.querySelector(".site-header")!.getBoundingClientRect(),
      main: document.querySelector("main")!.getBoundingClientRect(),
    }));
    expect(layout.document, `no horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      layout.viewport,
    );

    if (width >= 768) {
      await expect(desktop, `desktop nav visible at ${width}px`).toBeVisible();
      await expect(mobileToggle, `hamburger hidden at ${width}px`).toBeHidden();
      await expect(page.locator("#mobile-navigation")).toBeHidden();
      await expect(desktop.locator("details, summary")).toHaveCount(0);
      await expect(page.locator(".nav-dropdown, .nav-menu")).toHaveCount(0);
      const desktopLinks = await desktop.locator("a").evaluateAll((links) =>
        links.map((element) => {
          const link = element as HTMLAnchorElement;
          const rect = link.getBoundingClientRect();
          const hit = document.elementFromPoint(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
          );
          return {
            label: link.textContent?.trim(),
            href: link.getAttribute("href"),
            width: rect.width,
            height: rect.height,
            visible: getComputedStyle(link).visibility === "visible",
            reachable: hit === link || link.contains(hit),
          };
        }),
      );
      expect(desktopLinks).toHaveLength(desktopDestinations.length);
      for (const [index, [label, href]] of desktopDestinations.entries()) {
        const link = desktopLinks[index];
        expect(link, `${label} has a rendered link at ${width}px`).toMatchObject({
          label,
          href,
          visible: true,
          reachable: true,
        });
        expect(link.width, `${label} has a clickable box at ${width}px`).toBeGreaterThan(0);
        expect(link.height, `${label} has a clickable box at ${width}px`).toBeGreaterThan(0);
      }
      await expect(page.locator(".nav-actions a", { hasText: "Request evaluation" })).toBeVisible();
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
    for (const [label, href] of mobileDestinations) {
      const link = mobileNav.locator(`a[href="${href}"]`).first();
      await expect(link, `${label} is visible in the mobile menu at ${width}px`).toBeVisible();
    }
    const menuBox = await mobileNav.boundingBox();
    expect(menuBox?.height).toBeGreaterThan(0);
    expect((menuBox?.x ?? 0) + (menuBox?.width ?? 0)).toBeLessThanOrEqual(width);
    const flow = await page.evaluate(() => ({
      headerBottom: document.querySelector(".site-header")!.getBoundingClientRect().bottom,
      mainTop: document.querySelector("main")!.getBoundingClientRect().top,
    }));
    expect(flow.mainTop, `mobile menu stays in flow at ${width}px`).toBeGreaterThanOrEqual(
      flow.headerBottom - 1,
    );
    await mobileToggle.click();
    await expect(mobileNav).toBeHidden();
  }
});

test("every desktop link navigates directly at wide and compact widths", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop");
  test.setTimeout(120000);
  const destinations = [
    { label: "Platform", href: "/platform" },
    { label: "Solutions", href: "/solutions" },
    { label: "How it works", href: "/how-it-works" },
    { label: "Security", href: "/security" },
    { label: "Deploy", href: "/deploy" },
    { label: "Editions", href: "/editions" },
    { label: "Documentation", href: "/docs" },
  ];

  for (const width of [1440, 1024, 768]) {
    await page.setViewportSize({ width, height: 900 });
    for (const destination of destinations) {
      await page.goto("/");
      const link = page.locator(`.desktop-nav a[href="${destination.href}"]`);
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(
        new RegExp(destination.href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
      );
      await expect(page.locator("main h1").first()).toBeVisible();
    }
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

  await page.locator(".mobile-menu-toggle").click();
  await expect(nav).toBeHidden();
  await page.locator(".mobile-menu-toggle").click();
  await expect(nav).toBeVisible();
  await page.locator("main").click({ position: { x: 16, y: 16 } });
  await expect(nav).toBeHidden();
});

test("native disclosures preserve desktop and mobile navigation without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/");
  const mobileNav = page.getByRole("navigation", {
    name: "Navigation links without JavaScript",
  });
  await expect(mobileNav).toBeVisible();
  await mobileNav.getByRole("link", { name: "Fleet management" }).click();
  await expect(page).toHaveURL(/\/platform\/fleet-management$/);
  await expect(page.locator("main h1")).toBeVisible();

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Platform", exact: true })
    .click();
  await expect(page).toHaveURL(/\/platform$/);
  await expect(page.locator("main h1")).toBeVisible();
  await context.close();
});

test("editions navigation opens the proposed product model on desktop and mobile", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name !== "mobile") {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Editions", exact: true })
      .click();
  } else {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Editions", exact: true })
      .click();
  }
  await expect(page).toHaveURL(/\/editions$/);
  await expect(page.locator("main h1")).toContainText("proposed Enterprise direction");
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
    if (request.url().startsWith("http") && !request.url().includes("127.0.0.1:3100"))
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

test("contact page presents an email handoff and documentation path", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByText(/Submitting opens your default email application/)).toBeVisible();
  await expect(page.getByRole("link", { name: "kordex.fleet.platform@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:kordex.fleet.platform@gmail.com",
  );
  await expect(page.getByRole("link", { name: "Explore documentation" })).toHaveAttribute(
    "href",
    "/docs",
  );
  await expect(page.getByText(/Contact delivery is not configured/)).toHaveCount(0);
});

test("contact form requires valid fields before submission", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send inquiry" }).click();
  await expect(page.getByLabel("Name")).toBeFocused();
  await expect(page.getByLabel("Name")).toHaveAttribute("required", "");
  for (const label of [
    "Work email",
    "Organization",
    "Role",
    "Approximate infrastructure size",
    "Deployment environment",
    "Evaluation interest",
  ]) {
    await expect(page.getByLabel(label)).toHaveAttribute("required", "");
  }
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

test("interactive safety illustration distinguishes eligible and blocked cases", async ({
  page,
}) => {
  await page.goto("/");
  const eligible = page.getByRole("button", { name: /Eligible operation/ });
  const blocked = page.getByRole("button", { name: /Blocked by disruption budget/ });
  await eligible.click();
  await expect(eligible).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("ELIGIBLE", { exact: true })).toBeVisible();
  await expect(page.getByText(/Eligibility is not a guarantee/)).toBeVisible();
  await blocked.click();
  await expect(blocked).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("BLOCKED", { exact: true })).toBeVisible();
  await expect(page.getByText(/payments-api PDB allows 0 disruptions/)).toBeVisible();
});

test("homepage product preview switches between clearly labeled sample states", async ({
  page,
}) => {
  await page.goto("/");
  const preview = page.getByRole("group", { name: /Illustrative Kordex product preview/ });
  await expect(preview).toBeVisible();
  await preview.getByRole("button", { name: "Maintenance blocked" }).click();
  await expect(preview.getByText(/payments-api allows zero disruptions/)).toBeVisible();
  await preview.getByRole("button", { name: "Approval & recovery" }).click();
  await expect(
    preview.getByRole("region", { name: "Illustrative approval and recovery timeline" }),
  ).toBeVisible();
  await expect(preview.getByText("Illustrative state · not production evidence")).toBeVisible();
  await preview.getByRole("button", { name: "Fleet overview" }).click();
  await expect(preview.getByText("example-east-01").first()).toBeVisible();
});

test("homepage share metadata matches the new positioning", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Upgrade infrastructure. Not your risk. | Kordex");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Plan and coordinate Kubernetes fleet maintenance/,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Upgrade infrastructure. Not your risk. | Kordex",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /opengraph-image/,
  );
});

test("key public pages have no critical or serious axe violations", async ({ page }) => {
  test.setTimeout(90000);
  for (const route of [
    "/",
    "/how-it-works",
    "/deploy",
    "/architecture",
    "/security",
    "/docs",
    "/contact",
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
  for (const route of [
    "/",
    "/how-it-works",
    "/deploy",
    "/platform",
    "/architecture",
    "/security",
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
    await expect(page.locator(".home-hero-actions a.button-primary")).toHaveAttribute(
      "href",
      "https://github.com/kevin-phan-25/kordex/blob/develop/docs/community-early-adopter.md",
    );
    await expect(page.locator(".home-docs-link").first()).toHaveAttribute("href", "/docs");
    await expect(page.getByRole("link", { name: "View on GitHub" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "View on GitHub" }).first()).toHaveAttribute(
      "href",
      "https://github.com/kevin-phan-25/kordex",
    );
    await expect(
      page.getByRole("link", { name: /Request an evaluation|Request evaluation/ }).first(),
    ).toBeVisible();
  }
});

test("mobile navigation Escape restores focus to its trigger", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
  await page.setViewportSize({ width: 767, height: 844 });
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
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
});

test("footer keeps secondary pages and policy routes discoverable", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator(".site-footer");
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
  ]) {
    await expect(footer.getByRole("link", { name: label, exact: true })).toHaveAttribute(
      "href",
      href,
    );
  }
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
