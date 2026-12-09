import { createFileRoute } from "@tanstack/react-router";

import { LegalDocumentShell, LegalMarkdown } from "@/components/LegalMarkdown";
import { legalMarkdown } from "@/lib/legal-content";
import { absoluteUrl } from "@/lib/site";

const PAGE_TITLE = "Polityka prywatności — Konexa";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      {
        name: "description",
        content:
          "Polityka prywatności Konexa — informacje o przetwarzaniu danych osobowych w aplikacji i na konexa.space.",
      },
      { property: "og:title", content: PAGE_TITLE },
      {
        property: "og:description",
        content:
          "Polityka prywatności Konexa — informacje o przetwarzaniu danych osobowych w aplikacji i na konexa.space.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: absoluteUrl("/privacy") },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:image", content: absoluteUrl("/konexa-logo.png") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/privacy") }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalDocumentShell>
      <LegalMarkdown source={legalMarkdown.privacy} />
    </LegalDocumentShell>
  );
}