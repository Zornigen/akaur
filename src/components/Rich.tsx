import { Fragment, type ReactNode } from "react";

/**
 * Minimal inline formatter for copy stored in /content.
 * Supports **strong** and *em*. Nothing else on purpose — the content files
 * should stay readable as plain prose in both languages.
 */
export function Rich({ children }: { children: string }): ReactNode {
  const parts = children.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Renders "\n" in headline strings as real line breaks. */
export function Lines({ children }: { children: string }): ReactNode {
  return children.split("\n").map((line, i, all) => (
    <Fragment key={i}>
      <Rich>{line}</Rich>
      {i < all.length - 1 && <br />}
    </Fragment>
  ));
}
