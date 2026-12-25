import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, ExternalLink, Shield } from "lucide-react";
import { docCategories, docs, type Doc } from "@/lib/docs";
import { docsReviewedOn, documentationState } from "@/lib/docs-maturity";
import { currentCoreDocumentationUrl, reviewedCoreSource } from "@/lib/product-evidence";
import { DocsNavigation, type DocumentationNavigationItem } from "./docs-navigation";
import { DocsSourceReference } from "./docs-source-reference";

const commonSearchTerms = new Set([
  "about",
  "after",
  "also",
  "and",
  "are",
  "before",
  "being",
  "does",
  "from",
  "have",
  "into",
  "its",
  "kordex",
  "more",
  "only",
  "that",
  "their",
  "them",
  "then",
  "this",
  "through",
  "what",
  "when",
  "where",
  "which",
  "with",
  "without",
]);

function toNavigationItem(doc: Doc): DocumentationNavigationItem {
  const words = `${doc.title} ${doc.category} ${doc.summary} ${doc.source} ${doc.sections
    .map((section) => `${section.title} ${section.body}`)
    .join(" ")}`
    .toLowerCase()
    .split(/[^a-z0-9.+/-]+/)
    .filter((word) => word.length > 2 && !commonSearchTerms.has(word));
  return {
    id: doc.id,
    category: doc.category,
    title: doc.title,
    href: topicHref(doc),
    searchIndex: [...new Set(words)].join(" "),
  };
}

function topicHref(doc: Doc) {
  return doc.id === docs[0].id ? "/docs" : `/docs/${doc.id}`;
}

export function DocsBrowser({ doc }: { doc: Doc }) {
  const docIndex = docs.findIndex((item) => item.id === doc.id);
  const previous = docs[docIndex - 1];
  const next = docs[docIndex + 1];
  const state = documentationState[doc.id];
  const navigationItems = docs.map(toNavigationItem);

  return (
    <>
      <header className="shell docs-intro">
        <span className="eyebrow">TECHNICAL DOCUMENTATION</span>
        <p>Topic summaries, readable on this site and linked to the core source reference.</p>
      </header>
      <section className="shell docs-shell" aria-label="KORDEX documentation browser">
        <DocsNavigation items={navigationItems} categories={docCategories} activeId={doc.id} />
        <article className="docs-article" id="doc-content" aria-labelledby="doc-title">
          <div className="breadcrumbs">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/docs">Documentation</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span>{doc.category}</span>
          </div>
          <div className="docs-category">
            <BookOpen size={15} aria-hidden="true" />
            {doc.category}
          </div>
          <h1 id="doc-title">{doc.title}</h1>
          <p className="docs-summary">{doc.summary}</p>
          <aside
            className="docs-maturity-note"
            data-state={state.state}
            aria-label="Documentation status"
          >
            <strong>{state.label}</strong>
            <p>{state.detail}</p>
          </aside>
          <p className="docs-source-context">
            Summary reviewed {docsReviewedOn} against core revision{" "}
            <a
              href={`https://github.com/kevin-phan-25/kordex/commit/${reviewedCoreSource.revision}`}
              target="_blank"
              rel="noreferrer"
            >
              {reviewedCoreSource.revision.slice(0, 12)}
            </a>
            . The linked core document follows current <code>main</code> and may change separately.
            KORDEX does not assign a product release version on this page.
          </p>
          <div className="docs-article-content">
            {doc.sections.map((section, index) => (
              <section
                key={section.title}
                id={`section-${index}`}
                aria-labelledby={`section-${index}-title`}
              >
                <h2 id={`section-${index}-title`}>{section.title}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>
          <DocsSourceReference path={doc.source} />
          <a
            className="docs-source-link"
            href={currentCoreDocumentationUrl(doc.source)}
            target="_blank"
            rel="noreferrer"
          >
            Open authoritative core source <ExternalLink size={15} aria-hidden="true" />
          </a>
          <nav className="docs-next-prev" aria-label="Adjacent documentation topics">
            {previous ? (
              <Link href={topicHref(previous)}>
                <ArrowLeft size={15} aria-hidden="true" />
                <span>
                  <small>PREVIOUS TOPIC</small>
                  <b>{previous.title}</b>
                </span>
              </Link>
            ) : (
              <span className="disabled">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>
                  <small>PREVIOUS TOPIC</small>
                  <b>Start of documentation</b>
                </span>
              </span>
            )}
            {next ? (
              <Link href={topicHref(next)}>
                <span>
                  <small>NEXT TOPIC</small>
                  <b>{next.title}</b>
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : (
              <span className="disabled">
                <span>
                  <small>NEXT TOPIC</small>
                  <b>End of documentation</b>
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            )}
          </nav>
        </article>
        <aside className="docs-toc" aria-label="On this page">
          <span>ON THIS PAGE</span>
          {doc.sections.map((section, index) => (
            <a href={`#section-${index}`} key={section.title}>
              {section.title}
            </a>
          ))}
          <div className="docs-help">
            <Shield size={16} aria-hidden="true" />
            <b>Need implementation detail?</b>
            <p>Follow the linked source document for exact behavior and technical context.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
