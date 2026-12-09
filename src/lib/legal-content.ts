import privacyPl from "../../content/legal/privacy.pl.md?raw";
import termsPl from "../../content/legal/terms.pl.md?raw";
import informacjePrawnePl from "../../content/legal/informacje-prawne.pl.md?raw";

export const legalMarkdown = {
  privacy: privacyPl,
  terms: termsPl,
} as const;

/** Raw text from informacje-prawne.pl.md — preserve newlines when rendering. */
export const informacjePrawneText = informacjePrawnePl.trimEnd();

export const POLISH_DOCUMENT_PATHS = new Set(["/privacy", "/terms"]);

export function documentLangForPath(pathname: string): string {
  return POLISH_DOCUMENT_PATHS.has(pathname) ? "pl" : "en";
}