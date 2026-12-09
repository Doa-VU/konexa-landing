import privacyPl from "../../content/legal/privacy.pl.md?raw";
import termsPl from "../../content/legal/terms.pl.md?raw";
import informacjePrawnePl from "../../content/legal/informacje-prawne.pl.md?raw";

export const legalMarkdown = {
  privacy: privacyPl,
  terms: termsPl,
} as const;

const informacjeLines = informacjePrawnePl.trimEnd().split("\n");

/** First line: company legal name (rendered bold in footer). */
export const informacjePrawneCompanyName = informacjeLines[0] ?? "";

/** Remaining lines — preserve newlines (Polish, always). */
export const informacjePrawneDetails = informacjeLines.slice(1).join("\n");

export const LEGAL_PAGE_PATHS = new Set(["/privacy", "/terms", "/support"]);

export const POLISH_DOCUMENT_PATHS = new Set(["/privacy", "/terms"]);

export function siteFooterUsesNarrowWidth(pathname: string): boolean {
  return LEGAL_PAGE_PATHS.has(pathname);
}

export function documentLangForPath(pathname: string): string {
  return POLISH_DOCUMENT_PATHS.has(pathname) ? "pl" : "en";
}