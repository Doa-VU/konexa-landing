import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ReactNode } from "react";

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-10 scroll-mt-8 font-display text-xl text-foreground first:mt-0">{children}</h2>
  ),
  h3: ({ children }) => <h3 className="mt-6 text-base font-medium text-foreground">{children}</h3>,
  p: ({ children }) => (
    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
      {children}
    </ol>
  ),
  li: ({ children }) => <li>{children}</li>,
  strong: ({ children }) => (
    <strong className="font-medium text-foreground">{children}</strong>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="font-medium text-foreground underline decoration-brass/50 underline-offset-2 transition-colors hover:decoration-brass"
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="mt-4 w-full">
      <table className="legal-markdown-table w-full table-fixed border-collapse text-left text-xs text-muted-foreground sm:text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => <thead className="border-b border-border">{children}</thead>,
  tbody: ({ children }) => <tbody className="[&_tr]:border-b [&_tr]:border-border/70">{children}</tbody>,
  tr: ({ children }) => <tr>{children}</tr>,
  th: ({ children }) => (
    <th className="legal-markdown-th break-words px-2 py-2 font-medium align-top text-foreground sm:px-3 sm:py-2.5">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="legal-markdown-td break-words px-2 py-2 align-top sm:px-3 sm:py-2.5">{children}</td>
  ),
};

export function LegalMarkdown({ source }: { source: string }) {
  return (
    <div className="legal-markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {source}
      </ReactMarkdown>
    </div>
  );
}

export function LegalDocumentShell({
  children,
  backLabel = "← Konexa",
}: {
  children: ReactNode;
  backLabel?: string;
}) {
  return (
    <main className="min-h-screen bg-background px-5 py-16" lang="pl">
      <article className="mx-auto max-w-[45rem]">
        <a
          href="/"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {backLabel}
        </a>
        <div className="mt-8">{children}</div>
      </article>
    </main>
  );
}