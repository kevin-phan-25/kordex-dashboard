import Image from "next/image";
import Link from "next/link";
import { communityRepoUrl } from "@/lib/site";
import styles from "./site-shell.module.css";
import { SiteNavigation } from "./site-navigation";

type ManagedBrandImage = { id: string; width: number; height: number; alt: string };

function Brand({
  brandImage,
  brandIcon,
  footer = false,
}: {
  brandImage?: ManagedBrandImage | null;
  brandIcon?: ManagedBrandImage | null;
  footer?: boolean;
}) {
  return (
    <Link className={footer ? styles.footerBrand : styles.brand} href="/" aria-label="KORDEX home">
      {brandImage ? (
        <Image
          className={styles.brandImage}
          src={`/api/media/${brandImage.id}`}
          width={brandImage.width}
          height={brandImage.height}
          alt={brandImage.alt || "KORDEX"}
          unoptimized
        />
      ) : (
        <>
          {brandIcon ? (
            <Image
              className={styles.brandIcon}
              src={`/api/media/${brandIcon.id}`}
              width={brandIcon.width}
              height={brandIcon.height}
              alt={brandIcon.alt || ""}
              unoptimized
            />
          ) : (
            <span className={styles.brandMark} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          )}
          <span className={styles.wordmark} aria-hidden="true">
            KORDE<span>X</span>
          </span>
        </>
      )}
    </Link>
  );
}

export function MarketingNavbar({
  brandImage,
  brandIcon,
}: {
  brandImage?: ManagedBrandImage | null;
  brandIcon?: ManagedBrandImage | null;
}) {
  const docsHref = process.env.NEXT_PUBLIC_DOCS_URL || "/docs";

  return (
    <header className={`${styles.header} site-header`}>
      <div className={styles.headerInner}>
        <Brand brandImage={brandImage} brandIcon={brandIcon} />
        <SiteNavigation docsHref={docsHref} />
      </div>
    </header>
  );
}

const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/platform", label: "Platform" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/architecture", label: "Architecture" },
      { href: "/product-tour", label: "Product Tour" },
      { href: "/editions", label: "Editions" },
      { href: "/editions#enterprise", label: "Enterprise" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/solutions", label: "All solutions" },
      { href: "/solutions/enterprise", label: "Enterprise infrastructure" },
      { href: "/solutions/kubernetes", label: "Kubernetes operations" },
      { href: "/solutions/linux", label: "Linux infrastructure" },
      { href: "/solutions/private-infrastructure", label: "Private infrastructure" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/deploy", label: "Deploy" },
      { href: "/security", label: "Security" },
      { href: "/roadmap", label: "Roadmap" },
      { href: communityRepoUrl, label: "Community repository" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function MarketingFooter({
  brandImage,
  brandIcon,
}: {
  brandImage?: ManagedBrandImage | null;
  brandIcon?: ManagedBrandImage | null;
}) {
  return (
    <footer className={`${styles.footer} site-footer`}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <div className={styles.footerIdentity}>
            <Brand brandImage={brandImage} brandIcon={brandIcon} footer />
            <p>Upgrade infrastructure. Not your risk.</p>
          </div>
          <nav className={styles.footerNavigation} aria-label="Footer navigation">
            {footerColumns.map((column) => (
              <div className={styles.footerColumn} key={column.title}>
                <h2>{column.title}</h2>
                {column.links.map(({ href, label }) =>
                  href.startsWith("/") ? (
                    <Link href={href} key={href}>
                      {label}
                    </Link>
                  ) : (
                    <a href={href} key={href}>
                      {label}
                    </a>
                  ),
                )}
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} KORDEX</span>
          <span>
            Kubernetes Orchestrated Reliable Delegation with Enforced eXecution · Sample views use
            fictional data.
          </span>
        </div>
      </div>
    </footer>
  );
}
