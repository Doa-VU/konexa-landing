import { Link, useRouterState } from "@tanstack/react-router";

import logoUrl from "@/assets/konexa-logo.png";
import type { Lang } from "@/lib/konexa-content";
import {
  informacjePrawneCompanyName,
  informacjePrawneDetails,
  siteFooterUsesNarrowWidth,
} from "@/lib/legal-content";

const footerCopy = {
  pl: {
    heading: "Informacje prawne",
    privacy: "Polityka prywatności",
    terms: "Regulamin",
    support: "Wsparcie",
    navAria: "Dokumenty prawne",
  },
  en: {
    heading: "Legal information",
    privacy: "Privacy Policy",
    terms: "Terms",
    support: "Support",
    navAria: "Legal documents",
  },
} as const satisfies Record<Lang, Record<string, string>>;

function resolveFooterLang(pathname: string, search: unknown): Lang {
  if (pathname !== "/") return "pl";
  if (search && typeof search === "object" && "lang" in search) {
    const lang = (search as { lang?: unknown }).lang;
    if (lang === "en") return "en";
  }
  return "pl";
}

export function SiteFooter() {
  const { pathname, search } = useRouterState({
    select: (state) => ({
      pathname: state.location.pathname,
      search: state.location.search,
    }),
  });
  const lang = resolveFooterLang(pathname, search);
  const t = footerCopy[lang];
  const containerClass = siteFooterUsesNarrowWidth(pathname)
    ? "max-w-[45rem]"
    : "max-w-5xl";

  return (
    <footer className="border-t border-border px-5 py-10">
      <div className={`mx-auto w-full space-y-6 text-sm text-muted-foreground ${containerClass}`}>
        <div className="flex min-w-0 items-center gap-2 text-foreground">
          <img src={logoUrl} alt="" className="h-7 w-7 shrink-0 object-contain" aria-hidden />
          <span className="truncate font-display text-base tracking-tight">Konexa</span>
        </div>

        <section aria-labelledby="informacje-prawne-heading">
          <h2
            id="informacje-prawne-heading"
            className="text-xs font-medium uppercase tracking-[0.18em] text-foreground"
          >
            {t.heading}
          </h2>
          <div className="mt-3 leading-relaxed">
            <strong className="font-medium text-foreground">{informacjePrawneCompanyName}</strong>
            {informacjePrawneDetails ? (
              <p className="mt-2 whitespace-pre-line">{informacjePrawneDetails}</p>
            ) : null}
          </div>
        </section>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label={t.navAria}>
          <Link to="/privacy" className="transition-colors hover:text-foreground">
            {t.privacy}
          </Link>
          <Link to="/terms" className="transition-colors hover:text-foreground">
            {t.terms}
          </Link>
          <Link to="/support" className="transition-colors hover:text-foreground">
            {t.support}
          </Link>
          <a href="mailto:hello@konexa.space" className="transition-colors hover:text-foreground">
            hello@konexa.space
          </a>
        </nav>

        <p className="text-xs">© {new Date().getFullYear()} Konexa · konexa.space</p>
      </div>
    </footer>
  );
}