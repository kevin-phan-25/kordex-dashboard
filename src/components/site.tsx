"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { communityRepoUrl } from "@/lib/site";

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

type ManagedBrandImage = { id: string; width: number; height: number; alt: string };

export function MarketingNavbar({
  brandImage,
  brandIcon,
}: {
  brandImage?: ManagedBrandImage | null;
  brandIcon?: ManagedBrandImage | null;
}) {
  const pathname = usePathname();
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [mobileOpenState, setMobileOpenState] = useState(false);
  const mobileOpen = useRef(false);
  const header = useRef<HTMLElement>(null);
  const mobileNavigation = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const docsHref = process.env.NEXT_PUBLIC_DOCS_URL || "/docs";
  const desktopLinks: NavigationLink[] = [
    { href: "/platform", label: "Platform" },
    { href: "/solutions", label: "Solutions" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/security", label: "Security" },
    { href: "/deploy", label: "Deploy" },
    { href: "/editions", label: "Editions" },
    { href: docsHref, label: "Docs" },
  ];
  const mobileLinks: NavigationLink[] = [
    { href: "/", label: "Home" },
    { href: "/platform", label: "Platform" },
    { href: "/solutions", label: "Solutions" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/architecture", label: "Architecture" },
    { href: "/security", label: "Security" },
    { href: "/deploy", label: "Deploy" },
    { href: "/editions", label: "Editions" },
    { href: "/product-tour", label: "Product Tour" },
    { href: docsHref, label: "Documentation" },
    { href: "/roadmap", label: "Roadmap" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];
  const isCurrentPath = (href: string) =>
    (!href.includes("#") && pathname === href) ||
    (href !== "/" && pathname.startsWith(`${href.split("#")[0]}/`));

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

  useEffect(() => {
    if (!mobileOpenState) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpenState]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px) and (pointer: coarse)");
    const syncViewport = (matches: boolean) => {
      setIsMobileViewport(matches);
      if (!matches && mobileOpen.current) {
        closeMobileMenu();
      }
    };

    syncViewport(mediaQuery.matches);
    const onMediaChange = (event: MediaQueryListEvent) => syncViewport(event.matches);
    mediaQuery.addEventListener("change", onMediaChange);
    return () => {
      mediaQuery.removeEventListener("change", onMediaChange);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (mobileOpen.current) {
        event.preventDefault();
        closeMobileMenu(true);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && header.current?.contains(event.target)) return;
      if (mobileOpen.current) closeMobileMenu();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <header className="site-header" ref={header}>
      <div className="nav-inner shell">
        <Link href="/" className="brand" onClick={() => closeMobileMenu()}>
          {brandImage ? (
            <Image
              className="managed-brand-image"
              src={`/api/media/${brandImage.id}`}
              width={brandImage.width}
              height={brandImage.height}
              alt={brandImage.alt || "Kordex"}
              unoptimized
            />
          ) : brandIcon ? (
            <Image
              className="managed-brand-icon"
              src={`/api/media/${brandIcon.id}`}
              width={brandIcon.width}
              height={brandIcon.height}
              alt={brandIcon.alt || "Kordex"}
              unoptimized
            />
          ) : (
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          )}
          <span className="brand-copy">
            <strong aria-label="KORDEX">
              KORDE<span className="brand-wordmark-x">X</span>
            </strong>
            <small>INFRASTRUCTURE ORCHESTRATION</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {desktopLinks.map(({ href, label }) => (
            <Link
              className={`nav-link${isCurrentPath(href) ? " is-active" : ""}`}
              href={href}
              aria-current={isCurrentPath(href) ? "page" : undefined}
              key={href}
              onClick={() => closeMobileMenu()}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <Link
            className="button button-small button-primary"
            href="/contact"
            onClick={() => closeMobileMenu()}
          >
            Request Evaluation <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {isMobileViewport && (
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
        )}
      </div>
      {isMobileViewport && (
        <nav
          id="mobile-navigation"
          ref={mobileNavigation}
          className="mobile-navigation"
          aria-label="Mobile navigation"
          hidden={!mobileOpenState}
        >
          <div className="mobile-nav-inner">
            <div className="mobile-nav-links">
              {mobileLinks.map(({ href, label }) => (
                <Link href={href} key={href} onClick={() => closeMobileMenu()}>
                  {label}
                </Link>
              ))}
              <MobileLinkGroup
                label="Platform pages"
                links={platformLinks.slice(1)}
                onNavigate={() => closeMobileMenu()}
              />
              <MobileLinkGroup
                label="Solutions pages"
                links={solutionLinks.slice(1)}
                onNavigate={() => closeMobileMenu()}
              />
            </div>
            <div className="mobile-nav-ctas">
              <Link
                className="button button-primary"
                href="/contact"
                onClick={() => closeMobileMenu()}
              >
                Request Evaluation <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </nav>
      )}
      <noscript>
        <nav
          className="mobile-navigation mobile-navigation-nojs"
          aria-label="Navigation links without JavaScript"
        >
          <div className="mobile-nav-inner">
            <div className="mobile-nav-links">
              <Link href="/">Home</Link>
              <Link href="/platform">Platform</Link>
              <Link href="/solutions">Solutions</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/architecture">Architecture</Link>
              <Link href="/security">Security</Link>
              <Link href="/deploy">Deploy</Link>
              <Link href="/editions">Editions</Link>
              <Link href="/product-tour">Product Tour</Link>
              <Link href={docsHref}>Documentation</Link>
              <Link href="/roadmap">Roadmap</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              {platformLinks.slice(1).map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              {solutionLinks.slice(1).map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href="/contact">Request Evaluation</Link>
            </div>
          </div>
        </nav>
      </noscript>
    </header>
  );
}

export function MarketingFooter({
  brandImage,
  brandIcon,
}: {
  brandImage?: ManagedBrandImage | null;
  brandIcon?: ManagedBrandImage | null;
}) {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand-block">
          <Link href="/" className="brand">
            {brandImage ? (
              <Image
                className="managed-brand-image"
                src={`/api/media/${brandImage.id}`}
                width={brandImage.width}
                height={brandImage.height}
                alt={brandImage.alt || "Kordex"}
                unoptimized
              />
            ) : brandIcon ? (
              <Image
                className="managed-brand-icon"
                src={`/api/media/${brandIcon.id}`}
                width={brandIcon.width}
                height={brandIcon.height}
                alt={brandIcon.alt || "Kordex"}
                unoptimized
              />
            ) : (
              <span className="brand-mark" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            )}
            <span className="brand-copy">
              <strong>KORDEX</strong>
              <small>INFRASTRUCTURE ORCHESTRATION</small>
            </span>
          </Link>
          <p>Upgrade infrastructure. Not your risk.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <div>
            <h2>Platform</h2>
            <Link href="/platform">Overview</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/product-tour">Product Tour</Link>
            <Link href="/editions">Community &amp; Enterprise</Link>
          </div>
          <div>
            <h2>Resources</h2>
            <Link href="/deploy">Deploy</Link>
            <Link href="/architecture">Architecture</Link>
            <Link href="/docs">Documentation</Link>
            <Link href="/roadmap">Roadmap</Link>
            <a href={communityRepoUrl}>Public Community repository</a>
          </div>
          <div>
            <h2>Trust</h2>
            <Link href="/security">Security</Link>
            <Link href="/roadmap">Product maturity</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <div>
            <h2>Company</h2>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/editions#enterprise">Enterprise</Link>
          </div>
        </nav>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} KORDEX</span>
        <span>
          Sample views use fictional data. Product capabilities and qualification status are stated
          transparently.
        </span>
      </div>
    </footer>
  );
}
