import { notFound } from "next/navigation";
import { DetailPageContent } from "@/components/commercial-presentation";
import { solutionPages } from "@/lib/content";

export function generateStaticParams() {
  return solutionPages.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = solutionPages.find((item) => item.slug === slug);
  return page
    ? {
        title: page.eyebrow.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
        description: page.description,
        alternates: { canonical: `/solutions/${slug}` },
        openGraph: { url: `/solutions/${slug}` },
      }
    : {};
}
export default async function SolutionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = solutionPages.find((item) => item.slug === slug);
  if (!page) notFound();
  return <DetailPageContent page={page} />;
}
