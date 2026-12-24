"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./site-shell.module.css";

type NavigationLink = { href: string; label: string };
type NavigationGroup = { label: string; links: NavigationLink[] };

function isCurrentPath(pathname: string, href: string) {
  if (!href.startsWith("/") || href.includes("#")) return false;
  const path = href;
  return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
}

function RouteLink({
  href,
  label,
  pathname,
  onNavigate,
  className,
}: NavigationLink & {
  pathname: string;
  onNavigate?: () => void;
  className?: string;
}) {
  const props = {
    className,
    onClick: onNavigate ? () => onNavigate() : undefined,
    "aria-current": isCurrentPath(pathname, href) ? ("page" as const) : undefined,
  };

  return href.startsWith("/") ? (
    <Link href={href} {...props}>
      {label}
    </Link>
  ) : (
    <a href={href} {...props}>
      {label}
    </a>
  );
}

function NavigationGroup({
  group,
  pathname,
  mobile = false,
  onNavigate,
}: {
  group: NavigationGroup;
  pathname: string;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const active = group.links.some((link) => isCurrentPath(pathname, link.href));
  return (
    <details
      className={
        mobile ? `${styles.mobileNavGroup} mobile-nav-group` : `${styles.navGroup} nav-group`
      }
      name={mobile ? undefined : "site-desktop-navigation"}
      data-nav-group={group.label}
    >
      <summary className={active ? styles.groupActive : undefined}>{group.label}</summary>
      <div className={styles.groupPanel}>
        {group.links.map((link) => (
          <RouteLink
            key={link.href}
            {...link}
            pathname={pathname}
            onNavigate={onNavigate}
            className={isCurrentPath(pathname, link.href) ? styles.linkActive : undefined}
          />
        ))}
      </div>
    </details>
  );
}

function buildGroups(docsHref: string): NavigationGroup[] {
  return [
    {
      label: "Product",
      links: [
        { href: "/platform", label: "Platform overview" },
        { href: "/how-it-works", label: "How it works" },
        { href: "/architecture", label: "Architecture" },
        { href: "/product-tour", label: "Product tour" },
        { href: "/platform/fleet-management", label: "Fleet management" },
        { href: "/platform/orchestration", label: "Campaign orchestration" },
        { href: "/platform/execution-safety", label: "Execution safety" },
        { href: "/platform/recovery", label: "Recovery and verification" },
      ],
    },
    {
      label: "Solutions",
      links: [
        { href: "/solutions", label: "Solutions overview" },
        { href: "/solutions/enterprise", label: "Enterprise infrastructure" },
        { href: "/solutions/kubernetes", label: "Kubernetes operations" },
        { href: "/solutions/linux", label: "Linux infrastructure" },
        { href: "/solutions/private-infrastructure", label: "Private infrastructure" },
      ],
    },
    {
      label: "Editions",
      links: [
        { href: "/editions", label: "Edition overview" },
        { href: "/editions#community", label: "Community" },
        { href: "/editions#enterprise", label: "Enterprise" },
      ],
    },
    {
      label: "Resources",
      links: [
        { href: docsHref, label: "Documentation" },
        { href: "/deploy", label: "Deployment" },
        { href: "/security", label: "Security" },
        { href: "/roadmap", label: "Roadmap" },
      ],
    },
  ];
}

function NavigationContent({ docsHref, pathname }: { docsHref: string; pathname: string }) {
  const [mobileOpenState, setMobileOpenState] = useState(false);
  const navigationRoot = useRef<HTMLDivElement>(null);
  const mobileNavigation = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const mobileOpen = useRef(false);
  const groups = buildGroups(docsHref);

  const closeMobileMenu = useCallback((restoreFocus = false) => {
    mobileOpen.current = false;
    setMobileOpenState(false);
    mobileNavigation.current
      ?.querySelectorAll<HTMLDetailsElement>("details[open]")
      .forEach((group) => {
        group.open = false;
      });
    if (restoreFocus) mobileToggle.current?.focus();
  }, []);
  const openMobileMenu = useCallback(() => {
    mobileOpen.current = true;
    setMobileOpenState(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      const openDesktopGroups = Array.from(
        navigationRoot.current?.querySelectorAll<HTMLDetailsElement>(
          'nav[aria-label="Main navigation"] details[open]',
        ) ?? [],
      );
      const mobileIsOpen = mobileOpen.current;
      if (!mobileIsOpen && openDesktopGroups.length === 0) return;

      event.preventDefault();
      if (mobileIsOpen) closeMobileMenu(true);
      if (openDesktopGroups.length > 0) {
        const activeElement = document.activeElement;
        const focusGroup =
          openDesktopGroups.find((group) => group.contains(activeElement)) ?? openDesktopGroups[0];
        openDesktopGroups.forEach((group) => {
          group.open = false;
        });
        focusGroup.querySelector("summary")?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && navigationRoot.current?.contains(event.target)) return;
      navigationRoot.current
        ?.querySelectorAll<HTMLDetailsElement>('nav[aria-label="Main navigation"] details[open]')
        .forEach((group) => {
          group.open = false;
        });
      if (mobileOpen.current) closeMobileMenu();
    };
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches && mobileOpen.current) closeMobileMenu();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktopQuery.addEventListener("change", onDesktopChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktopQuery.removeEventListener("change", onDesktopChange);
    };
  }, [closeMobileMenu]);

  const contactLink = (
    <RouteLink
      href="/contact"
      label="Contact"
      pathname={pathname}
      onNavigate={closeMobileMenu}
      className={styles.contactLink}
    />
  );

  return (
    <div className={styles.navigation} ref={navigationRoot}>
      <nav className={styles.desktopNav} aria-label="Main navigation">
        <ul>
          {groups.map((group) => (
            <li key={group.label}>
              <NavigationGroup group={group} pathname={pathname} />
            </li>
          ))}
          <li>
            <RouteLink href="/about" label="About" pathname={pathname} />
          </li>
          <li>{contactLink}</li>
        </ul>
      </nav>

      <div className={styles.mobileControls}>
        <button
          type="button"
          className={styles.mobileMenuToggle}
          ref={mobileToggle}
          aria-label={mobileOpenState ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpenState}
          aria-controls="mobile-navigation"
          onClick={() => {
            if (mobileOpenState) closeMobileMenu();
            else openMobileMenu();
          }}
        >
          {mobileOpenState ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
        <nav
          id="mobile-navigation"
          ref={mobileNavigation}
          className={styles.mobileNavigation}
          aria-label="Mobile navigation"
          hidden={!mobileOpenState}
        >
          <ul>
            {groups.map((group) => (
              <li key={group.label}>
                <NavigationGroup
                  group={group}
                  pathname={pathname}
                  mobile
                  onNavigate={closeMobileMenu}
                />
              </li>
            ))}
            <li>
              <RouteLink
                href="/about"
                label="About"
                pathname={pathname}
                onNavigate={closeMobileMenu}
              />
            </li>
            <li>{contactLink}</li>
          </ul>
        </nav>
      </div>

      <noscript>
        <nav className={styles.noScriptNavigation} aria-label="Navigation links without JavaScript">
          <Link href="/platform">Platform</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/architecture">Architecture</Link>
          <Link href="/product-tour">Product tour</Link>
          <Link href="/platform/fleet-management">Fleet management</Link>
          <Link href="/platform/orchestration">Campaign orchestration</Link>
          <Link href="/platform/execution-safety">Execution safety</Link>
          <Link href="/platform/recovery">Recovery and verification</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/solutions/enterprise">Enterprise infrastructure</Link>
          <Link href="/solutions/kubernetes">Kubernetes operations</Link>
          <Link href="/solutions/linux">Linux infrastructure</Link>
          <Link href="/solutions/private-infrastructure">Private infrastructure</Link>
          <Link href="/editions">Editions</Link>
          <Link href="/editions#community">Community</Link>
          <Link href="/editions#enterprise">Enterprise</Link>
          <a href={docsHref}>Documentation</a>
          <Link href="/deploy">Deployment</Link>
          <Link href="/security">Security</Link>
          <Link href="/roadmap">Roadmap</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </noscript>
    </div>
  );
}

export function SiteNavigation({ docsHref }: { docsHref: string }) {
  const pathname = usePathname();
  return <NavigationContent key={pathname} docsHref={docsHref} pathname={pathname} />;
}
