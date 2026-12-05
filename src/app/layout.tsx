import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MarketingFooter, MarketingNavbar } from "@/components/site";
import { defaultDescription, siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | One control plane for clusters, nodes, and maintenance`,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  applicationName: siteName,
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} | One control plane for clusters, nodes, and maintenance`,
    description: defaultDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Kordex — One control plane for clusters, nodes, and maintenance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | One control plane for clusters, nodes, and maintenance`,
    description: defaultDescription,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0B1220", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <MarketingNavbar />
        <main id="main-content">{children}</main>
        <MarketingFooter />
      </body>
    </html>
  );
}
