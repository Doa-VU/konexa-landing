import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";

import { ApplyInviteFlow } from "@/components/ApplyInviteFlow";
import type { Lang } from "@/lib/konexa-content";
import logoUrl from "@/assets/konexa-logo.png";
import { absoluteUrl } from "@/lib/site";

type ApplySearch = {
  lang?: Lang;
};

function resolveLang(value: unknown): Lang {
  return value === "en" ? "en" : "pl";
}

export const Route = createFileRoute("/apply")({
  validateSearch: (search: Record<string, unknown>): ApplySearch => {
    const raw = search["lang"];
    if (raw === "en") return { lang: "en" };
    if (raw === "pl") return { lang: "pl" };
    return {};
  },
  loaderDeps: ({ search }) => ({
    lang: resolveLang(search.lang),
  }),
  loader: ({ deps }) => deps,
  head: ({ loaderData }) => {
    const lang = loaderData?.lang ?? "pl";
    const title =
      lang === "en"
        ? "Request an invite — Konexa"
        : "Poproś o zaproszenie — Konexa";
    return {
      meta: [
        { title },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: title },
        { property: "og:url", content: absoluteUrl(lang === "en" ? "/apply?lang=en" : "/apply") },
        { property: "og:type", content: "website" },
      ],
      links: [
        {
          rel: "canonical",
          href: absoluteUrl(lang === "en" ? "/apply?lang=en" : "/apply"),
        },
      ],
    };
  },
  component: ApplyPage,
});

function ApplyPage() {
  const { lang: searchLang } = Route.useSearch();
  const lang = resolveLang(searchLang);
  const backLabel = lang === "en" ? "Back to home" : "Wróć na stronę główną";

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/70 bg-background/90 px-5 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
          <Link to="/" search={lang === "en" ? { lang: "en" } : {}} className="flex items-center gap-2">
            <img src={logoUrl} alt="Konexa" className="h-8 w-8 object-contain" />
            <span className="font-display text-lg tracking-tight">Konexa</span>
          </Link>
          <Link
            to="/"
            search={lang === "en" ? { lang: "en" } : {}}
            className="text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            {backLabel}
          </Link>
        </div>
      </header>
      <ApplyInviteFlow lang={lang} variant="page" />
    </div>
  );
}