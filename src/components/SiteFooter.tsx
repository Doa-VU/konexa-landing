import { Link } from "@tanstack/react-router";

import logoUrl from "@/assets/konexa-logo.png";
import { informacjePrawneText } from "@/lib/legal-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-5 py-10">
      <div className="mx-auto w-full max-w-[45rem] space-y-6 text-sm text-muted-foreground">
        <div className="flex min-w-0 items-center gap-2 text-foreground">
          <img src={logoUrl} alt="" className="h-7 w-7 shrink-0 object-contain" aria-hidden />
          <span className="truncate font-display text-base tracking-tight">Konexa</span>
        </div>

        <section aria-labelledby="informacje-prawne-heading">
          <h2 id="informacje-prawne-heading" className="text-xs font-medium uppercase tracking-[0.18em] text-foreground">
            Informacje prawne
          </h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed">{informacjePrawneText}</p>
        </section>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Dokumenty prawne">
          <Link to="/privacy" className="transition-colors hover:text-foreground">
            Polityka prywatności
          </Link>
          <Link to="/terms" className="transition-colors hover:text-foreground">
            Regulamin
          </Link>
          <Link to="/support" className="transition-colors hover:text-foreground">
            Wsparcie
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