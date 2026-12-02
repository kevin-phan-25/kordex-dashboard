"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, Menu, X } from "lucide-react";

const navGroups = [
  {
    label: "Platform",
    links: [
      ["Overview", "/platform"],
      ["Features", "/features"],
      ["Integrations", "/integrations"],
      ["Fleet management", "/platform/fleet-management"],
      ["Campaign orchestration", "/platform/orchestration"],
      ["Execution safety", "/platform/execution-safety"],
      ["Recovery & verification", "/platform/recovery"],
    ],
  },
  {
    label: "Editions",
    links: [
      ["Compare editions", "/editions"],
      ["Community Edition", "/editions#community"],
      ["Enterprise Edition", "/editions#enterprise"],
    ],
  },
  {
    label: "Solutions",
    links: [
      ["Enterprise infrastructure", "/solutions/enterprise"],
      ["Kubernetes operations", "/solutions/kubernetes"],
      ["Linux infrastructure", "/solutions/linux"],
      ["Private infrastructure", "/solutions/private-infrastructure"],
    ],
  },
  {
    label: "Resources",
    links: [
      ["Documentation", process.env.NEXT_PUBLIC_DOCS_URL || "/docs"],
      ["Architecture", "/architecture"],
      ["Security", "/security"],
      ["Roadmap", "/roadmap"],
      ["Interactive product tour", "/product-tour"],
    ],
  },
  {
    label: "Company",
    links: [
      ["About", "/about"],
      ["Contact", "/contact"],
    ],
  },
];

export function MarketingNavbar() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const docsHref = process.env.NEXT_PUBLIC_DOCS_URL || "/docs";
  const consoleHref = process.env.NEXT_PUBLIC_CONSOLE_URL || "/product-tour";

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="nav-inner shell">
        <Link
          href="/"
          className="brand"
          onClick={() => {
            setOpen(null);
            setMobileOpen(false);
          }}
        >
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
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <button
                className={`nav-trigger ${open === group.label ? "active" : ""}`}
                aria-expanded={open === group.label}
                onClick={() => setOpen(open === group.label ? null : group.label)}
              >
                {group.label}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {open === group.label && (
                <div className="nav-menu" role="menu">
                  {group.links.map(([label, href]) => (
                    <Link key={href} href={href} role="menuitem" onClick={() => setOpen(null)}>
                      {label}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="nav-actions">
          <Link className="nav-docs" href={docsHref}>
            <BookOpen size={15} aria-hidden="true" />
            Documentation
          </Link>
          <Link
            className="button button-small button-primary"
            href={consoleHref}
            title={
              process.env.NEXT_PUBLIC_CONSOLE_URL
                ? "Open the configured Kordex console"
                : "Open the isolated sample product tour until a console URL is configured"
            }
          >
            Open Console
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <button
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setOpen(null);
          }}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
          <div className="mobile-nav-inner shell">
            {navGroups.map((group) => (
              <section key={group.label} className="mobile-nav-group">
                <h2>{group.label}</h2>
                <div>
                  {group.links.map(([label, href]) => (
                    <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
                      {label}
                    </Link>
                  ))}
                </div>
              </section>
            ))}
            <div className="mobile-nav-ctas">
              <Link
                className="button button-secondary"
                href={docsHref}
                onClick={() => setMobileOpen(false)}
              >
                Documentation
              </Link>
              <Link
                className="button button-primary"
                href={consoleHref}
                onClick={() => setMobileOpen(false)}
              >
                Open Console
              </Link>
            </div>
          </div>
        </nav>
      )}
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
          <p>
            Maintain any infrastructure.
            <br />
            With confidence.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <h2>Platform</h2>
            <Link href="/platform">Overview</Link>
            <Link href="/features">Features</Link>
            <Link href="/integrations">Integrations</Link>
            <Link href="/platform/fleet-management">Fleet management</Link>
            <Link href="/platform/orchestration">Campaigns</Link>
            <Link href="/platform/execution-safety">Execution safety</Link>
          </div>
          <div>
            <h2>Explore</h2>
            <Link href="/editions">Community & Enterprise</Link>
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
          Illustrative views use sample data. Product capability and qualification are documented
          transparently.
        </span>
      </div>
    </footer>
  );
}
