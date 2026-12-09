import { createFileRoute } from "@tanstack/react-router";

import { LegalDocumentShell, LegalMarkdown } from "@/components/LegalMarkdown";
import { legalMarkdown } from "@/lib/legal-content";
import { absoluteUrl } from "@/lib/site";

const PAGE_TITLE = "Regulamin — Konexa";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      {
        name: "description",
        content:
          "Regulamin serwisu Konexa — zasady korzystania z aplikacji mobilnej i serwisu konexa.space.",
      },
      { property: "og:title", content: PAGE_TITLE },
      {
        property: "og:description",
        content:
          "Regulamin serwisu Konexa — zasady korzystania z aplikacji mobilnej i serwisu konexa.space.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: absoluteUrl("/terms") },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:image", content: absoluteUrl("/konexa-logo.png") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/terms") }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalDocumentShell>
      <LegalMarkdown source={legalMarkdown.terms} />
    </LegalDocumentShell>
  );
}