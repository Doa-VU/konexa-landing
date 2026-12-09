import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { LegalDocumentShell } from "@/components/LegalMarkdown";
import { absoluteUrl } from "@/lib/site";

const PAGE_TITLE = "Wsparcie — Konexa";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      {
        name: "description",
        content:
          "Kontakt z Konexa: hello@konexa.space. Pomoc przy koncie, płatnościach i usunięciu konta.",
      },
      { property: "og:title", content: PAGE_TITLE },
      {
        property: "og:description",
        content: "Skontaktuj się z Konexa: hello@konexa.space.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/support") },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:image", content: absoluteUrl("/konexa-logo.png") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/support") }],
  }),
  component: SupportPage,
});

function SupportPage() {
  return (
    <LegalDocumentShell>
      <h1 className="font-display text-3xl text-foreground sm:text-4xl">Wsparcie</h1>

      <LabelList className="mt-8">
        <p>
          Potrzebujesz pomocy przy koncie, dostępie, płatnościach, prywatności lub innym problemie?
          Napisz do nas.
        </p>
        <p>
          E-mail:{" "}
          <a
            href="mailto:hello@konexa.space"
            className="font-medium text-foreground underline decoration-brass/50 underline-offset-2 transition-colors hover:decoration-brass"
          >
            hello@konexa.space
          </a>
        </p>
      </LabelList>

      <section className="mt-10">
        <h2 className="font-display text-xl text-foreground">Usunięcie konta</h2>
        <LabelList className="mt-4">
          <p>
            Konto usuniesz w ustawieniach aplikacji albo pisząc na hello@konexa.space z
            adresu przypisanego do konta.
          </p>
          <p>
            Usunięcie konta nie anuluje subskrypcji zakupionej przez App Store — anulujesz ją w
            ustawieniach konta Apple.
          </p>
        </LabelList>
      </section>
    </LegalDocumentShell>
  );
}

function LabelList({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`space-y-4 text-sm leading-relaxed text-muted-foreground ${className}`}>
      {children}
    </div>
  );
}