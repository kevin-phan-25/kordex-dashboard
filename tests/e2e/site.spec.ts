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

test("homepage explains the KORDEX acronym and highlights eXecution accessibly", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".home-hero-wordmark")).toHaveText("KORDEX");
  await expect(page.locator(".home-hero-full-acronym")).toContainText(
    "Kubernetes Orchestrated Reliable Delegation with Enforced eXecution",
  );
  await expect(page.locator(".home-hero h1")).toContainText("Upgrade infrastructure.");
  await expect(page.locator(".home-hero h1")).toContainText("Not your risk.");
  const cyanX = await page
    .locator(".home-hero-wordmark span")
    .evaluate((element) => getComputedStyle(element).color);
  expect(cyanX).toBe("rgb(56, 189, 248)");

  const section = page.getByRole("region", { name: "Six letters. One engineering philosophy." });
  await expect(section).toBeVisible();
  const tabs = section.getByRole("tab");
  await expect(tabs).toHaveCount(6);
  const principleHeadings = [
    "Unified fleet context",
    "Explicit, reviewed plans",
    "Verify before and after",
    "Bounded, signed work",
    "Local operator veto",
    "Controlled, audited action",
  ];
  for (let index = 0; index < principleHeadings.length; index += 1) {
    await tabs.nth(index).click();
    await expect(tabs.nth(index)).toHaveAttribute("aria-selected", "true");
    await expect(section.getByRole("tabpanel").getByRole("heading", { level: 3 })).toHaveText(
      principleHeadings[index],
    );
    await expect(section.getByRole("tabpanel").locator('svg[role="img"]')).toBeVisible();
  }
  await expect(
    section.getByText(/Kubernetes Orchestrated Reliable Delegation with Enforced eXecution/),
  ).toBeVisible();
  await tabs.nth(5).focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(0)).toBeFocused();
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileAcronymBounds = await page.locator(".home-hero-full-acronym").boundingBox();
  expect(mobileAcronymBounds).not.toBeNull();
  expect(mobileAcronymBounds!.y + mobileAcronymBounds!.height).toBeLessThan(844);
  await expect(page.locator(".home-hero-full-acronym")).toBeVisible();
  const layout = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    signature: document.querySelector(".kordex-signature")!.getBoundingClientRect(),
  }));
  expect(layout.document).toBeLessThanOrEqual(layout.viewport);
  expect(layout.signature.width).toBeLessThanOrEqual(layout.viewport);

  await page.goto("/about");
  await expect(page.locator(".about-kordex-wordmark")).toHaveText("KORDEX");
  await expect(
    page.getByRole("heading", {
      name: "Kubernetes Orchestrated Reliable Delegation with Enforced eXecution",
      exact: true,
    }),
  ).toBeVisible();
});

test("homepage KORDEX brand film loads and plays with native controls", async ({ page }) => {
  await page.goto("/");
  const video = page.locator(".brand-film-video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("controls", "");
  await expect(video.locator("source")).toHaveAttribute("src", "/videos/brand/KORDEX-intro.webm");
  const playback = await video.evaluate(async (element: HTMLVideoElement) => {
    element.muted = true;
    await element.play();
    await new Promise<void>((resolve) => {
      element.addEventListener("timeupdate", () => resolve(), { once: true });
      window.setTimeout(resolve, 1500);
    });
    const result = {
      currentTime: element.currentTime,
      duration: element.duration,
      videoWidth: element.videoWidth,
      videoHeight: element.videoHeight,
    };
    element.pause();
    return result;
  });
  expect(playback.videoWidth).toBeGreaterThan(0);
  expect(playback.videoHeight).toBeGreaterThan(0);
  expect(playback.duration).toBeGreaterThan(0);
  expect(playback.currentTime).toBeGreaterThan(0);
  const playWithSound = page.getByRole("button", { name: "Play with sound" });
  await playWithSound.click();
  await expect
    .poll(() => video.evaluate((element: HTMLVideoElement) => !element.paused && !element.muted))
    .toBe(true);
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await expect(video).toHaveJSProperty("paused", true);
  await page.getByRole("button", { name: "Replay" }).click();
  await expect
    .poll(() => video.evaluate((element: HTMLVideoElement) => !element.paused))
    .toBe(true);
  await video.evaluate((element: HTMLVideoElement) => element.pause());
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
}, testInfo) => {
  test.setTimeout(90000);
  await page.goto("/");
  const desktopDestinations = [
    ["Platform", "/platform"],
    ["Solutions", "/solutions"],
    ["How It Works", "/how-it-works"],
    ["Security", "/security"],
    ["Deploy", "/deploy"],
    ["Editions", "/editions"],
    ["Docs", "/docs"],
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

    if (testInfo.project.name === "desktop" || width >= 768) {
      await expect(desktop, `desktop nav visible at ${width}px`).toBeVisible();
      await expect(mobileToggle, `hamburger omitted on desktop at ${width}px`).toHaveCount(0);
      await expect(page.locator("#mobile-navigation")).toHaveCount(0);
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
      await expect(
        page.locator(".nav-actions").getByRole("link", { name: /Request evaluation/i }),
      ).toBeVisible();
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
    { label: "How It Works", href: "/how-it-works" },
    { label: "Security", href: "/security" },
    { label: "Deploy", href: "/deploy" },
    { label: "Editions", href: "/editions" },
    { label: "Docs", href: "/docs" },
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
    isMobile: true,
    hasTouch: true,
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
  test.setTimeout(90000);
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

test("interactive safety illustration distinguishes eligible and blocked cases", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Central approval cannot override local safety." }),
  ).toBeVisible();
  for (const step of ["Discover", "Evaluate", "Authorize", "Delegate", "Enforce", "Verify"])
    await expect(page.locator(".safety-demo-sequence")).toContainText(step);
  const eligible = page.getByRole("button", { name: /Eligible operation/ });
  const blocked = page.getByRole("button", { name: /Blocked by disruption budget/ });
  await eligible.click();
  await expect(eligible).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("ELIGIBLE", { exact: true })).toBeVisible();
  await expect(page.locator(".safety-demo-foot")).toContainText("Sample scenario");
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
  await expect(page).toHaveTitle("KORDEX | Upgrade infrastructure. Not your risk.");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Kubernetes Orchestrated Reliable Delegation with Enforced eXecution/,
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
  const community = page.locator("#community");
  await expect(community).toContainText("RELEASE CANDIDATE IN PREPARATION");
  await expect(community).toContainText("no verified download is published yet");
  await expect(community).not.toContainText(/\bRC\d+\b/);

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
  test.setTimeout(60000);
  const hasCoarsePointer = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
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
    await expect(page.getByRole("link", { name: "Explore KORDEX" })).toHaveAttribute(
      "href",
      "/product-tour",
    );
    await expect(page.getByRole("link", { name: "Request Enterprise Evaluation" })).toHaveCount(1);
    if (width >= 768 || !hasCoarsePointer) {
      await expect(
        page.locator(".nav-actions").getByRole("link", { name: /Request evaluation/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", {
          name: "Platform",
          exact: true,
        }),
      ).toHaveAttribute("href", "/platform");
    } else {
      await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
    }
    await expect(page.locator(".home-edition-card.enterprise").getByRole("link")).toHaveAttribute(
      "href",
      "/editions#enterprise",
    );
    await expect(page.getByRole("link", { name: "How it works" }).first()).toHaveAttribute(
      "href",
      "/how-it-works",
    );
    await expect(page.locator(".home-docs-link").last()).toHaveAttribute("href", "/docs");
    await expect(page.locator(".kordex-hub-visual")).toBeVisible();
    await expect(page.getByRole("link", { name: "Request Enterprise Evaluation" })).toBeVisible();
  }
});

test("Enterprise evaluation links appear in the header and approved page contexts", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Request Enterprise Evaluation" })).toHaveCount(1);
  await expect(
    page.locator(".nav-actions").getByRole("link", { name: /Request evaluation/i }),
  ).toBeVisible();
  await expect(page.locator(".site-footer").getByRole("heading")).toHaveText([
    "Platform",
    "Resources",
    "Trust",
    "Company",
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
  const hasCoarsePointer = await page.evaluate(() => matchMedia("(pointer: coarse)").matches);
  if (hasCoarsePointer) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(
      page.locator(".mobile-nav-ctas").getByRole("link", { name: /Request evaluation/i }),
    ).toBeVisible();
  } else {
    await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
    await expect(
      page.locator(".nav-actions").getByRole("link", { name: /Request evaluation/i }),
    ).toBeVisible();
  }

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
  await expect(footer.getByRole("heading")).toHaveText([
    "Platform",
    "Resources",
    "Trust",
    "Company",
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
