"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

type NavigationLink = { href: string; label: string };

const platformLinks: NavigationLink[] = [
  { href: "/platform", label: "Platform overview" },
  { href: "/platform/fleet-management", label: "Fleet management" },
  { href: "/platform/orchestration", label: "Campaign orchestration" },
  { href: "/platform/execution-safety", label: "Execution safety" },
  { href: "/platform/recovery", label: "Recovery and verification" },
];

const solutionLinks: NavigationLink[] = [
  { href: "/solutions", label: "Solutions overview" },
  { href: "/solutions/enterprise", label: "Enterprise infrastructure" },
  { href: "/solutions/kubernetes", label: "Kubernetes operations" },
  { href: "/solutions/linux", label: "Linux infrastructure" },
  { href: "/solutions/private-infrastructure", label: "Private infrastructure" },
];

const secondaryLinks: NavigationLink[] = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/architecture#deployment", label: "Deployment" },
  { href: "/product-tour", label: "Product tour" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function DesktopDropdown({
  id,
  label,
  links,
  onNavigate,
  onKeyDown,
}: {
  id: string;
  label: string;
  links: NavigationLink[];
  onNavigate: () => void;
  onKeyDown: (event: ReactKeyboardEvent<HTMLDetailsElement>) => void;
}) {
  return (
    <details
      className={`nav-group nav-dropdown nav-dropdown-${id}`}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget;
        if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) return;
        event.currentTarget.open = false;
      }}
      onKeyDown={onKeyDown}
    >
      <summary className="nav-trigger nav-link" aria-controls={`${id}-menu`}>
        {label}
        <ChevronDown size={14} aria-hidden="true" />
      </summary>
      <div className="nav-menu" id={`${id}-menu`}>
        {links.map(({ href, label: linkLabel }) => (
          <Link href={href} key={href} onClick={onNavigate}>
            {linkLabel}
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </details>
  );
}

function MobileLinkGroup({
  label,
  links,
  onNavigate,
}: {
  label: string;
  links: NavigationLink[];
  onNavigate: () => void;
}) {
  return (
    <details className="mobile-nav-group">
      <summary>{label}</summary>
      <div>
        {links.map(({ href, label: linkLabel }) => (
          <Link href={href} key={href} onClick={onNavigate}>
            {linkLabel}
          </Link>
        ))}
      </div>
    </details>
  );
}

export function MarketingNavbar() {
  const pathname = usePathname();
  const [mobileOpenState, setMobileOpenState] = useState(false);
  const mobileOpen = useRef(false);
  const header = useRef<HTMLElement>(null);
  const mobileNavigation = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const docsHref = process.env.NEXT_PUBLIC_DOCS_URL || "/docs";
  const isCurrentPath = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const closeDesktopMenus = () => {
    header.current
      ?.querySelectorAll<HTMLDetailsElement>(".desktop-nav details[open]")
      .forEach((menu) => {
        menu.open = false;
      });
  };

  const closeMobileMenu = (restoreFocus = false) => {
    mobileOpen.current = false;
    mobileNavigation.current
      ?.querySelectorAll<HTMLDetailsElement>(".mobile-nav-group[open]")
      .forEach((group) => {
        group.open = false;
      });
    setMobileOpenState(false);
    if (restoreFocus) mobileToggle.current?.focus();
  };

  const closeMenus = () => {
    closeDesktopMenus();
    closeMobileMenu();
  };

  const handleDropdownKeys = (event: ReactKeyboardEvent<HTMLDetailsElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const links = Array.from(
      event.currentTarget.querySelectorAll<HTMLAnchorElement>(".nav-menu a"),
    );
    if (links.length === 0) return;
    event.preventDefault();
    event.currentTarget.open = true;
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const focusedIndex = links.indexOf(document.activeElement as HTMLAnchorElement);
    const nextIndex =
      focusedIndex < 0 ? (direction > 0 ? 0 : links.length - 1) : focusedIndex + direction;
    links[(nextIndex + links.length) % links.length]?.focus();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (mobileOpen.current) {
        event.preventDefault();
        closeMobileMenu(true);
        return;
      }

      const openDesktopMenu = header.current?.querySelector<HTMLDetailsElement>(
        ".desktop-nav details[open]",
      );
      if (openDesktopMenu) {
        event.preventDefault();
        const trigger = openDesktopMenu.querySelector<HTMLElement>("summary");
        openDesktopMenu.open = false;
        trigger?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && header.current?.contains(event.target)) return;
      closeDesktopMenus();
      if (mobileOpen.current) closeMobileMenu();
    };

    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches && mobileOpen.current) {
        closeMobileMenu();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className="site-header" ref={header}>
      <div className="nav-inner shell">
        <Link href="/" className="brand" onClick={() => closeMenus()}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-copy">
            <strong>KORDEX</strong>
            <small>FLEET PLATFORM</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link
            className={`nav-link${isCurrentPath("/platform") ? " is-active" : ""}`}
            href="/platform"
            aria-current={pathname === "/platform" ? "page" : undefined}
            onClick={() => closeMenus()}
          >
            Platform
          </Link>
          <Link
            className={`nav-link${isCurrentPath("/solutions") ? " is-active" : ""}`}
            href="/solutions"
            aria-current={pathname === "/solutions" ? "page" : undefined}
            onClick={() => closeMenus()}
          >
            Solutions
          </Link>
          <Link
            className={`nav-link${isCurrentPath("/architecture") ? " is-active" : ""}`}
            href="/architecture"
            aria-current={pathname === "/architecture" ? "page" : undefined}
            onClick={() => closeMenus()}
          >
            Architecture
          </Link>
          <Link
            className={`nav-link${isCurrentPath("/security") ? " is-active" : ""}`}
            href="/security"
            aria-current={pathname === "/security" ? "page" : undefined}
            onClick={() => closeMenus()}
          >
            Security
          </Link>
          <Link
            className={`nav-link nav-editions${isCurrentPath("/editions") ? " is-active" : ""}`}
            href="/editions"
            aria-current={pathname === "/editions" ? "page" : undefined}
            onClick={() => closeMenus()}
          >
            Community &amp; Enterprise
          </Link>
          <Link
            className={`nav-link${isCurrentPath("/docs") ? " is-active" : ""}`}
            href={docsHref}
            aria-current={pathname === "/docs" ? "page" : undefined}
            onClick={() => closeMenus()}
          >
            Documentation
          </Link>
          <DesktopDropdown
            id="more"
            label="More"
            links={secondaryLinks}
            onNavigate={closeMenus}
            onKeyDown={handleDropdownKeys}
          />
        </nav>

        <div className="nav-actions">
          <Link
            className="button button-small button-primary"
            href="/contact"
            onClick={() => closeMenus()}
          >
            Request evaluation <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          ref={mobileToggle}
          aria-label={mobileOpenState ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpenState}
          aria-controls="mobile-navigation"
          onClick={() => {
            const nextOpen = !mobileOpen.current;
            mobileOpen.current = nextOpen;
            setMobileOpenState(nextOpen);
          }}
        >
          {mobileOpenState ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        ref={mobileNavigation}
        className="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!mobileOpenState}
      >
        <div className="mobile-nav-inner">
          <div className="mobile-nav-links">
            <MobileLinkGroup
              label="Platform"
              links={platformLinks}
              onNavigate={() => closeMobileMenu()}
            />
            <MobileLinkGroup
              label="Solutions"
              links={solutionLinks}
              onNavigate={() => closeMobileMenu()}
            />
            <Link href="/architecture" onClick={() => closeMobileMenu()}>
              Architecture
            </Link>
            <Link href="/security" onClick={() => closeMobileMenu()}>
              Security
            </Link>
            <Link href="/editions" onClick={() => closeMobileMenu()}>
              Community &amp; Enterprise
            </Link>
            <Link href={docsHref} onClick={() => closeMobileMenu()}>
              Documentation
            </Link>
            <MobileLinkGroup
              label="More"
              links={secondaryLinks}
              onNavigate={() => closeMobileMenu()}
            />
          </div>
          <div className="mobile-nav-ctas">
            <Link
              className="button button-primary"
              href="/contact"
              onClick={() => closeMobileMenu()}
            >
              Request evaluation <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </nav>
      <noscript>
        <nav
          className="mobile-navigation mobile-navigation-nojs"
          aria-label="Navigation links without JavaScript"
        >
          <div className="mobile-nav-inner">
            <div className="mobile-nav-links">
              <Link href="/platform">Platform overview</Link>
              {platformLinks.slice(1).map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href="/solutions">Solutions overview</Link>
              {solutionLinks.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href="/#how-it-works">How it works</Link>
              <Link href="/security">Security</Link>
              <Link href="/architecture#deployment">Deploy</Link>
              <Link href="/editions">Community &amp; Enterprise</Link>
              <Link href={docsHref}>Documentation</Link>
              <Link href="/architecture">Architecture</Link>
              <Link href="/product-tour">Product tour</Link>
              <Link href="/roadmap">Roadmap</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Request an evaluation</Link>
            </div>
          </div>
        </nav>
      </noscript>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand-block">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="brand-copy">
              <strong>KORDEX</strong>
              <small>FLEET PLATFORM</small>
            </span>
          </Link>
          <p>Upgrade infrastructure. Not your risk.</p>
        </div>
        <div className="footer-links">
          <div>
            <h2>Platform</h2>
            <Link href="/platform">Overview</Link>
            <Link href="/platform/fleet-management">Fleet management</Link>
            <Link href="/platform/orchestration">Campaigns</Link>
            <Link href="/platform/execution-safety">Execution safety</Link>
          </div>
          <div>
            <h2>Explore</h2>
            <Link href="/editions">Community &amp; Enterprise</Link>
            <Link href="/architecture">Architecture</Link>
            <Link href="/security">Security</Link>
            <Link href="/docs">Documentation</Link>
            <Link href="/roadmap">Roadmap</Link>
            <Link href="/product-tour">Product tour</Link>
          </div>
          <div>
            <h2>Company</h2>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Kordex Fleet Platform</span>
        <span>
          Sample views use fictional data. Product capabilities and qualification status are stated
          transparently.
        </span>
      </div>
    </footer>
  );
}
