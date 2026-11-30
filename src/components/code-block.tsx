"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export type Snippet = {
  _key?: string;
  code?: string;
  language?: string;
  filename?: string;
  highlightedLines?: number[];
};

const names: Record<string, string> = {
  html: "HTML", css: "CSS", scss: "SCSS", javascript: "JavaScript", typescript: "TypeScript", jsx: "JSX",
  tsx: "TSX", liquid: "Liquid", php: "PHP", json: "JSON", yaml: "YAML", sh: "Terminal", text: "Text",
};
const label = (s: Snippet) => s.filename || names[s.language ?? ""] || s.language || "Code";

/** One snippet, or several as tabs, with a copy button. */
export function CodeBlock({ snippets }: { snippets: Snippet[] }) {
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const filled = snippets.filter((s) => s.code);
  if (filled.length === 0) return null;
  // The preview can remove tabs while one of them is selected.
  const index = Math.min(selected, filled.length - 1);
  const current = filled[index];
  const tabbed = filled.length > 1;

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + filled.length) % filled.length;
    setSelected(next);
    tabs.current[next]?.focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.code ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The browser refused clipboard access; the code can still be selected by hand.
    }
  };

  return (
    <figure className="clear-both mt-8 overflow-hidden rounded-md border border-line bg-paper">
      <div className="flex items-center gap-2 border-b border-line px-2 py-1.5">
        {tabbed ? (
          <div role="tablist" aria-label="Code languages" onKeyDown={onKey} className="flex min-w-0 gap-1 overflow-x-auto">
            {filled.map((s, i) => (
              <button
                key={s._key ?? i}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={i === index}
                aria-controls={`${id}-panel`}
                tabIndex={i === index ? 0 : -1}
                onClick={() => setSelected(i)}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold",
                  i === index ? "bg-accent-soft text-foreground" : "text-muted hover:text-foreground",
                )}
              >
                {label(s)}
              </button>
            ))}
          </div>
        ) : (
          <figcaption className="min-w-0 truncate px-2 text-xs font-semibold text-muted">{label(current)}</figcaption>
        )}
        <button
          type="button"
          onClick={copy}
          className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-muted hover:text-foreground"
        >
          {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre
        id={`${id}-panel`}
        role={tabbed ? "tabpanel" : undefined}
        aria-labelledby={tabbed ? `${id}-tab-${index}` : undefined}
        tabIndex={0}
        className="overflow-x-auto py-4 font-mono text-sm leading-relaxed"
      >
        <code className="block w-max min-w-full">
          {(current.code ?? "").split("\n").map((line, i) => (
            <span key={i} className={cn("block px-4", current.highlightedLines?.includes(i + 1) && "bg-accent-soft")}>
              {line || "\n"}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
