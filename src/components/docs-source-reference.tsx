"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function DocsSourceReference({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(path);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="docs-code">
      <div>
        <span>CORE SOURCE PATH</span>
        <button type="button" onClick={copy}>
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? "Copied" : "Copy path"}
        </button>
      </div>
      <pre>
        <code>{path}</code>
      </pre>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Source path copied." : ""}
      </span>
    </div>
  );
}
