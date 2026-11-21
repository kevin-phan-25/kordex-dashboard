import { DocsBrowser } from "@/components/docs-browser";

export const metadata = {
  title: "Documentation",
  description:
    "Search Kordex documentation for architecture, fleet inventory, campaign operations, security, and current qualification status.",
  alternates: { canonical: "/docs" },
  openGraph: { url: "/docs" },
};
export default function DocsPage() {
  return <DocsBrowser />;
}
