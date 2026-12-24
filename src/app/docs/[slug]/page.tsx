import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocsBrowser } from "@/components/docs-browser";
import { docs } from "@/lib/docs";

export const dynamicParams = false;

export function generateStaticParams() {
  return docs.slice(1).map((doc) => ({ slug: doc.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = docs.find((item) => item.id === slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.summary,
    alternates: { canonical: `/docs/${doc.id}` },
    openGraph: { url: `/docs/${doc.id}` },
  };
}

export default async function DocumentationTopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = docs.find((item) => item.id === slug);
  if (!doc) notFound();
  return <DocsBrowser doc={doc} />;
}
