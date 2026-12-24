"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { FileText, Search, X } from "lucide-react";

export type DocumentationNavigationItem = {
  id: string;
  category: string;
  title: string;
  href: string;
  searchIndex: string;
};

export function DocsNavigation({
  items,
  categories,
  activeId,
}: {
  items: DocumentationNavigationItem[];
  categories: string[];
  activeId: string;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const matching = useMemo(() => {
    const searchTerms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((item) => searchTerms.every((term) => item.searchIndex.includes(term)));
  }, [items, query]);

  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === "Escape" && document.activeElement === inputRef.current && query) {
        setQuery("");
      }
    }
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [query]);

  return (
    <aside className="docs-sidebar" aria-label="Documentation navigation">
      <div className="docs-search" role="search">
        <Search size={16} aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          aria-label="Search documentation topics"
          placeholder="Search topics"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear documentation search"
            onClick={() => setQuery("")}
          >
            <X size={15} aria-hidden="true" />
          </button>
        ) : (
          <kbd aria-label="Keyboard shortcut Control or Command K">⌘ K</kbd>
        )}
      </div>
      {query ? (
        <div className="docs-results">
          <p className="docs-sidebar-label" aria-live="polite">
            {matching.length} {matching.length === 1 ? "TOPIC" : "TOPICS"} FOUND
          </p>
          {matching.map((item) => (
            <Link
              className={`docs-result ${activeId === item.id ? "active" : ""}`}
              aria-current={activeId === item.id ? "page" : undefined}
              href={item.href}
              key={item.id}
            >
              <FileText size={15} aria-hidden="true" />
              <span>
                <b>{item.title}</b>
                <small>{item.category}</small>
              </span>
            </Link>
          ))}
          {matching.length === 0 && (
            <p className="docs-no-results">
              No matching topics. Try “campaign”, “agent”, “GKE”, or “security”.
            </p>
          )}
        </div>
      ) : (
        <details className="docs-topic-browser">
          <summary>Browse documentation topics</summary>
          <nav aria-label="Documentation topics">
            {categories.map((category) => {
              const categoryItems = items.filter((item) => item.category === category);
              if (categoryItems.length === 0) return null;
              return (
                <div className="docs-nav-category" key={category}>
                  <span className="docs-sidebar-label">{category}</span>
                  {categoryItems.map((item) => (
                    <Link
                      className={`docs-nav-link ${activeId === item.id ? "active" : ""}`}
                      aria-current={activeId === item.id ? "page" : undefined}
                      href={item.href}
                      key={item.id}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              );
            })}
          </nav>
        </details>
      )}
      <p className="docs-search-help">Search titles, summaries, and indexed topic terms.</p>
    </aside>
  );
}
