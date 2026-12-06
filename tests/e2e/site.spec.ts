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
    page.getByText(/No pricing, trial, or orderable Enterprise package is published/),
  ).toBeVisible();
});

test("desktop and mobile navigation expose working links", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name !== "desktop") {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByText("Platform", { exact: true })
      .click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Platform overview" })
      .click();
    await expect(page).toHaveURL(/\/platform$/);
  } else {
    await page.locator(".nav-dropdown-platform > summary").click();
    await expect(page.getByRole("link", { name: "Platform overview" })).toBeVisible();
    await page.getByRole("link", { name: "Platform overview" }).click();
    await expect(page).toHaveURL(/\/platform$/);
    await expect(page.locator("main h1")).toContainText("maintenance");
  }
});

test("navigation switches once at the shared breakpoint and stays visible at every boundary", async ({
  page,
}) => {
  await page.goto("/");
  for (const width of [
    1920, 1440, 1366, 1280, 1201, 1200, 1101, 1100, 1024, 981, 980, 979, 900, 850, 801, 800, 799,
    768, 430, 390, 375,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    const desktop = page.locator(".desktop-nav");
    const mobileToggle = page.locator(".mobile-menu-toggle");
    const desktopVisible = await desktop.isVisible();
    const mobileVisible = await mobileToggle.isVisible();
    expect(desktopVisible !== mobileVisible, `one navigation mode is visible at ${width}px`).toBe(
      true,
    );

    if (desktopVisible) {
      await expect(desktop.getByRole("link", { name: "Security", exact: true })).toBeVisible();
      await expect(desktop.getByRole("link", { name: "Deploy", exact: true })).toBeVisible();
      await expect(desktop.getByRole("link", { name: "Community & Enterprise" })).toBeVisible();
      await expect(desktop.locator(".nav-dropdown-resources > summary")).toBeVisible();
      const desktopItems = [
        desktop.locator(".nav-dropdown-platform > summary"),
        desktop.locator(".nav-dropdown-solutions > summary"),
        desktop.getByRole("link", { name: "How it works", exact: true }),
        desktop.getByRole("link", { name: "Security", exact: true }),
        desktop.getByRole("link", { name: "Deploy", exact: true }),
        desktop.getByRole("link", { name: "Community & Enterprise", exact: true }),
        desktop.locator(".nav-dropdown-resources > summary"),
        page.locator(".nav-actions a"),
      ];
      const itemBounds = await Promise.all(desktopItems.map((item) => item.boundingBox()));
      for (let index = 1; index < itemBounds.length; index += 1) {
        const previous = itemBounds[index - 1];
        const current = itemBounds[index];
        expect(previous, `preceding desktop tab has bounds at ${width}px`).not.toBeNull();
        expect(current, `desktop tab has bounds at ${width}px`).not.toBeNull();
        expect(current!.x, `desktop tabs do not collide at ${width}px`).toBeGreaterThanOrEqual(
          previous!.x + previous!.width,
        );
      }
      continue;
    }

    await expect(mobileToggle).toBeVisible();
    await mobileToggle.click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "Security", exact: true })).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "Deploy", exact: true })).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "Community & Enterprise" })).toBeVisible();
    const bounds = await mobileNav.boundingBox();
    expect(bounds?.width, `mobile menu has a visible box at ${width}px`).toBeGreaterThan(0);
    expect(bounds?.x).toBeGreaterThanOrEqual(0);
    expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeLessThanOrEqual(width);
    await mobileToggle.click();
    await expect(mobileNav).not.toBeVisible();
  }
});

test("desktop dropdowns support keyboard, click, outside dismissal, and every destination", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const platform = page.locator(".nav-dropdown-platform");
  const platformTrigger = platform.locator(":scope > summary");
  await platformTrigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(platform).toHaveAttribute("open", "");
  await expect(page.getByRole("link", { name: "Platform overview" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(platform).not.toHaveAttribute("open", "");
  await expect(platformTrigger).toBeFocused();

  await platformTrigger.click();
  await expect(platform.getByRole("link", { name: "Fleet management" })).toBeVisible();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(platform).not.toHaveAttribute("open", "");

  for (const width of [1920, 1440, 1366, 1280, 1201]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const resources = page.locator(".nav-dropdown-resources");
    await resources.locator(":scope > summary").click();
    const panel = resources.locator(".nav-menu");
    await expect(panel.getByRole("link", { name: "Documentation" })).toBeVisible();
    const bounds = await panel.boundingBox();
    expect(bounds?.width, `resource menu has a visible box at ${width}px`).toBeGreaterThan(0);
    expect(bounds?.x).toBeGreaterThanOrEqual(0);
    expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeLessThanOrEqual(width);
    await page.keyboard.press("Escape");
    await expect(resources).not.toHaveAttribute("open", "");
  }
  await page.setViewportSize({ width: 1440, height: 900 });

  const destinations = [
    {
      group: "Platform",
      menu: ".nav-dropdown-platform",
      label: "Platform overview",
      href: "/platform",
    },
    {
      group: "Platform",
      menu: ".nav-dropdown-platform",
      label: "Fleet management",
      href: "/platform/fleet-management",
    },
    {
      group: "Platform",
      menu: ".nav-dropdown-platform",
      label: "Campaign orchestration",
      href: "/platform/orchestration",
    },
    {
      group: "Platform",
      menu: ".nav-dropdown-platform",
      label: "Execution safety",
      href: "/platform/execution-safety",
    },
    {
      group: "Platform",
      menu: ".nav-dropdown-platform",
      label: "Recovery and verification",
      href: "/platform/recovery",
    },
    {
      group: "Solutions",
      menu: ".nav-dropdown-solutions",
      label: "Solutions overview",
      href: "/solutions",
    },
    {
      group: "Solutions",
      menu: ".nav-dropdown-solutions",
      label: "Enterprise infrastructure",
      href: "/solutions/enterprise",
    },
    {
      group: "Solutions",
      menu: ".nav-dropdown-solutions",
      label: "Kubernetes operations",
      href: "/solutions/kubernetes",
    },
    {
      group: "Solutions",
      menu: ".nav-dropdown-solutions",
      label: "Linux infrastructure",
      href: "/solutions/linux",
    },
    {
      group: "Solutions",
      menu: ".nav-dropdown-solutions",
      label: "Private infrastructure",
      href: "/solutions/private-infrastructure",
    },
    { group: "Resources", menu: ".nav-dropdown-resources", label: "Documentation", href: "/docs" },
    {
      group: "Resources",
      menu: ".nav-dropdown-resources",
      label: "Architecture",
      href: "/architecture",
    },
    {
      group: "Resources",
      menu: ".nav-dropdown-resources",
      label: "Product tour",
      href: "/product-tour",
    },
    { group: "Resources", menu: ".nav-dropdown-resources", label: "Roadmap", href: "/roadmap" },
    { group: "Resources", menu: ".nav-dropdown-resources", label: "About", href: "/about" },
    {
      group: "Main navigation",
      menu: ".desktop-nav",
      label: "How it works",
      href: "/#how-it-works",
    },
    { group: "Main navigation", menu: ".desktop-nav", label: "Security", href: "/security" },
    {
      group: "Main navigation",
      menu: ".desktop-nav",
      label: "Deploy",
      href: "/architecture#deployment",
    },
    {
      group: "Main navigation",
      menu: ".desktop-nav",
      label: "Community & Enterprise",
      href: "/editions",
    },
    {
      group: "Main navigation",
      menu: ".nav-actions",
      label: "Request an evaluation",
      href: "/contact",
    },
    { group: "Brand", menu: ".nav-inner", label: "KORDEX FLEET PLATFORM", href: "/" },
  ];

  for (const destination of destinations) {
    await page.goto("/");
    const isDropdown = destination.menu.startsWith(".nav-dropdown");
    if (isDropdown) {
      await page.locator(`${destination.menu} > summary`).click();
    }
    const navigation = page.locator(destination.menu);
    const linkContainer = isDropdown ? navigation.locator(".nav-menu") : navigation;
    const link = linkContainer.getByRole("link", { name: destination.label, exact: true });
    await expect(link, `${destination.group}: ${destination.label}`).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(
      new RegExp(destination.href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
    if (destination.href === "/#how-it-works") {
      await expect(page.locator("#how-it-works")).toBeInViewport();
      await expect(page.locator("#operating-loop")).toHaveCount(1);
    }
    if (destination.href === "/architecture#deployment")
      await expect(page.locator("#deployment")).toBeInViewport();
    await expect(page.locator(".nav-dropdown[open]")).toHaveCount(0);
  }

  await page.goto("/security");
  const resourcesFromSecurity = page.locator(".nav-dropdown-resources");
  await resourcesFromSecurity.locator(":scope > summary").click();
  await resourcesFromSecurity
    .locator(".nav-menu")
    .getByRole("link", { name: "Architecture", exact: true })
    .click();
  await expect(page).toHaveURL(/\/architecture$/);
  await expect(page.locator("main h1")).toBeVisible();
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

  const resources = nav.locator(".mobile-nav-group").nth(2);
  await resources.locator("summary").click();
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
  await shortMenu.locator(".mobile-nav-group").nth(2).locator("summary").click();
  const scrollMetrics = await shortMenu.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    bottom: element.getBoundingClientRect().bottom,
  }));
  expect(scrollMetrics.clientHeight).toBeLessThanOrEqual(430 - 72);
  expect(scrollMetrics.scrollHeight).toBeGreaterThan(scrollMetrics.clientHeight);
  expect(scrollMetrics.bottom).toBeLessThanOrEqual(430);
  await shortMenu.evaluate((element) => element.scrollTo(0, element.scrollHeight));
  await expect(shortMenu.getByRole("link", { name: "About" })).toBeInViewport();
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
  await page.locator(".nav-dropdown-platform > summary").click();
  await page.getByRole("link", { name: "Platform overview" }).click();
  await expect(page).toHaveURL(/\/platform$/);
  await expect(page.locator("main h1")).toBeVisible();
  await context.close();
});

test("editions navigation opens the proposed product model on desktop and mobile", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "desktop") {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Community & Enterprise", exact: true })
      .click();
  } else {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Community & Enterprise" })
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

test("homepage share metadata matches the new positioning", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Upgrade infrastructure. Not your risk. | Kordex");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Coordinate Kubernetes and Linux infrastructure maintenance/,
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
  for (const route of [
    "/",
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
    await expect(page.getByRole("link", { name: "Explore Kordex" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Request an evaluation" }).first()).toBeVisible();
  }
});

test("mobile navigation Escape restores focus to its trigger", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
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
