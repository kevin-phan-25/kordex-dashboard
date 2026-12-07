import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MarketingFooter, MarketingNavbar } from "@/components/site";
import { defaultDescription, siteName, siteUrl } from "@/lib/site";
import { getPublishedMediaAsset } from "@/lib/studio/local-store";

export async function generateMetadata(): Promise<Metadata> {
  const social = await getPublishedMediaAsset("social-sharing");
  const favicon = await getPublishedMediaAsset("favicon");
  const shareImage = social ? `/api/media/${social.id}` : "/images/brand/kordex-social.webp";
  return {
    metadataBase: new URL(siteUrl),
    title: { default: "KORDEX | Upgrade infrastructure. Not your risk.", template: "%s | KORDEX" },
    description: defaultDescription,
    applicationName: siteName,
    icons: favicon
      ? { icon: [{ url: `/api/media/${favicon.id}`, type: "image/webp" }] }
      : { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      type: "website",
      siteName,
      title: "KORDEX | Upgrade infrastructure. Not your risk.",
      description: defaultDescription,
      images: [
        {
          url: shareImage,
          width: social?.width ?? 1200,
          height: social?.height ?? 630,
          alt: social?.alt || "KORDEX — Upgrade infrastructure. Not your risk.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "KORDEX | Upgrade infrastructure. Not your risk.",
      description: defaultDescription,
      images: [shareImage],
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = { themeColor: "#0B1220", colorScheme: "dark" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const brandImage =
    (await getPublishedMediaAsset("primary-wordmark")) ??
    (await getPublishedMediaAsset("dark-logo")) ??
    (await getPublishedMediaAsset("compact-logo"));
  const brandIcon = await getPublishedMediaAsset("standalone-icon");
  const footerBrandImage =
    (await getPublishedMediaAsset("footer-brand")) ?? (await getPublishedMediaAsset("light-logo"));
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <MarketingNavbar brandImage={brandImage} brandIcon={brandIcon} />
        <main id="main-content">{children}</main>
        <MarketingFooter brandImage={footerBrandImage} brandIcon={brandIcon} />
      </body>
    </html>
  );
}
