import { notFound } from "next/navigation";
import { DetailPageContent } from "@/components/commercial-presentation";
import { platformPages } from "@/lib/content";

export function generateStaticParams() {
  return platformPages.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = platformPages.find((item) => item.slug === slug);
  return page
    ? {
        title: page.eyebrow.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
        description: page.description,
        alternates: { canonical: `/platform/${slug}` },
        openGraph: { url: `/platform/${slug}` },
      }
    : {};
}
export default async function PlatformDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = platformPages.find((item) => item.slug === slug);
  if (!page) notFound();
  return <DetailPageContent page={page} />;
}
