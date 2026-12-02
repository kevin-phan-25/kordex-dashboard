import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MarketingFooter, MarketingNavbar } from "@/components/site";
import { defaultDescription, siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Maintain any infrastructure. With confidence.`,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  applicationName: siteName,
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} | Maintain any infrastructure. With confidence.`,
    description: defaultDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteName} — Maintain any infrastructure. With confidence.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Maintain any infrastructure. With confidence.`,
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
