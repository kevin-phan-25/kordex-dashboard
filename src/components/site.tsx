"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

export function MarketingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const docsHref = process.env.NEXT_PUBLIC_DOCS_URL || "/docs";

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="site-header">
      <div className="nav-inner shell">
        <Link href="/" className="brand" onClick={() => setMobileOpen(false)}>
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
          <Link className="nav-link" href="/platform">
            Platform
          </Link>
          <Link className="nav-link" href="/solutions">
            Solutions
          </Link>
          <Link className="nav-link" href="/#how-it-works">
            How it works
          </Link>
          <Link className="nav-link nav-editions" href="/editions">
            Community &amp; Enterprise
          </Link>
        </nav>
        <div className="nav-actions">
          <Link className="nav-link nav-docs" href={docsHref}>
            Docs
          </Link>
          <Link className="button button-small button-primary" href="/contact">
            Request an evaluation <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <button
          ref={menuButton}
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMobileOpen(!mobileOpen);
          }}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
          <div className="mobile-nav-inner shell">
            <div className="mobile-nav-links">
              <Link href="/platform" onClick={() => setMobileOpen(false)}>
                Platform
              </Link>
              <Link href="/solutions" onClick={() => setMobileOpen(false)}>
                Solutions
              </Link>
              <Link href="/#how-it-works" onClick={() => setMobileOpen(false)}>
                How it works
              </Link>
              <Link href="/editions" onClick={() => setMobileOpen(false)}>
                Community &amp; Enterprise
              </Link>
              <Link href={docsHref} onClick={() => setMobileOpen(false)}>
                Docs
              </Link>
            </div>
            <details className="mobile-nav-secondary">
              <summary>More about Kordex</summary>
              <div>
                <Link href="/architecture" onClick={() => setMobileOpen(false)}>
                  Architecture
                </Link>
                <Link href="/security" onClick={() => setMobileOpen(false)}>
                  Security
                </Link>
                <Link href="/product-tour" onClick={() => setMobileOpen(false)}>
                  Product tour
                </Link>
                <Link href="/roadmap" onClick={() => setMobileOpen(false)}>
                  Roadmap
                </Link>
                <Link href="/about" onClick={() => setMobileOpen(false)}>
                  About
                </Link>
              </div>
            </details>
            <div className="mobile-nav-ctas">
              <Link
                className="button button-primary"
                href="/contact"
                onClick={() => setMobileOpen(false)}
              >
                Request an evaluation <ArrowRight size={15} />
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
          Sample views use fictional data. Product capabilities and qualification status are stated
          transparently.
        </span>
      </div>
    </footer>
  );
}
