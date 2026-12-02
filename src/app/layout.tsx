import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MarketingFooter, MarketingNavbar } from "@/components/site";
import { defaultDescription, siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Public Website | Maintain any infrastructure. With confidence.`,
    template: `%s | ${siteName} — Public Website`,
  },
  description: defaultDescription,
  applicationName: `${siteName} — Public Website`,
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} — Public Website | Maintain any infrastructure. With confidence.`,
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
    title: `${siteName} — Public Website | Maintain any infrastructure. With confidence.`,
    description: defaultDescription,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { colorScheme: "light dark" };

const themeBootstrap = `(()=>{const apply=()=>{try{const t=localStorage.getItem("kordex-public-theme");const p=t==="light"||t==="dark"?t:"system";const l=p==="light"||(p==="system"&&matchMedia("(prefers-color-scheme: light)").matches);document.documentElement.dataset.theme=p;const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=l?"#f5f8fc":"#0b1220"}catch{document.documentElement.dataset.theme="system"}};apply();try{matchMedia("(prefers-color-scheme: light)").addEventListener("change",apply)}catch{}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="system" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0b1220" />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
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
