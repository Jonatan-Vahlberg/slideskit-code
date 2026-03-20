import React, { useEffect, useState } from "react";
import { codeToHtml } from "shiki";
import { cn, type AlignVerticallyType, type BlockRendererInput } from "@slideskit/core";

export interface CodeBlockContent {
  /** The code string to highlight */
  code: string;
  /** Language for syntax highlighting (e.g. "javascript", "typescript", "python"). Default "text". */
  lang?: string;
  /** Shiki theme name (e.g. "github-dark", "vitesse-dark", "nord"). Default "github-dark". */
  theme?: string;
}

function CodeBlockRenderer(
  block: BlockRendererInput,
  slideAlignVertical: AlignVerticallyType,
) {
  const content = block.content as CodeBlockContent;
  const code = content?.code;
  const lang = content?.lang ?? "text";
  const theme = content?.theme ?? "github-dark";

  const alignVertical = block.alignVertically ?? slideAlignVertical ?? "center";
  const [html, setHtml] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!code || typeof code !== "string") {
      setHtml(null);
      setError("Code block: missing or invalid code");
      return;
    }
    let cancelled = false;
    codeToHtml(code, {
      lang,
      theme,
    })
      .then((result) => {
        if (!cancelled) {
          setHtml(result);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Highlighting failed");
          setHtml(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [code, lang, theme]);

  if (error) {
    return (
      <div
        className={cn("slideskit-content slideskit-content-code", block.className)}
        data-align-vertical={alignVertical}
        style={block.style}
      >
        <span className="slideskit-content-code-error">{error}</span>
      </div>
    );
  }

  if (!html) {
    return (
      <div
        className={cn("slideskit-content slideskit-content-code", block.className)}
        data-align-vertical={alignVertical}
        style={block.style}
      >
        <pre className="slideskit-content-code-pre">
          <code>{code ?? ""}</code>
        </pre>
      </div>
    );
  }

  return (
    <div
      className={cn("slideskit-content slideskit-content-code", block.className)}
      data-align-vertical={alignVertical}
      style={block.style}
    >
      <div
        className="slideskit-content-code-inner"
        data-slideskit-scroll
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

export { CodeBlockRenderer };
