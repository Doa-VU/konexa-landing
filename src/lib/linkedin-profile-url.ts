/**
 * Shared LinkedIn personal-profile URL normalize + validate (landing apply flow).
 * Keep in sync with:
 * - Konexa Space lib/linkedin-profile-url.ts
 * - supabase/functions/_shared/linkedin-profile-url.ts
 * - SQL normalize_waitlist_linkedin_url (migration 100)
 */

export type LinkedInNormalizeError = "company" | "lnkd" | "invalid";

export type LinkedInNormalizeResult =
  | { ok: true; url: string; slug: string }
  | { ok: false; error: LinkedInNormalizeError };

const IN_PATH_RE = /linkedin\.com\/(?:mwlite\/)?in\/([^/?#]+)/i;
const COMPANY_OR_SCHOOL_RE = /linkedin\.com\/(?:company|school)\//i;
const LNKD_RE = /(?:^|\/\/|www\.)lnkd\.in\//i;

/** Personal profile slug: letters (incl. Polish), digits, hyphen; 3–100 chars. */
export function isValidLinkedInSlug(slug: string): boolean {
  if (slug.length < 3 || slug.length > 100) return false;
  return /^[\p{L}\p{N}_-]+$/u.test(slug);
}

function compactInput(raw: string): string {
  return raw.trim().replace(/\s+/g, "");
}

function decodeSlug(rawSlug: string): string {
  let s = rawSlug;
  try {
    s = decodeURIComponent(rawSlug);
  } catch {
    /* keep raw */
  }
  return s.toLowerCase().replace(/\/+$/, "");
}

function canonicalUrl(slug: string): string {
  return `https://www.linkedin.com/in/${slug}`;
}

/**
 * Extract / normalize a personal LinkedIn profile URL.
 * Accepts full URLs (any host prefix), text with a URL inside, or a bare slug.
 */
export function normalizeLinkedInProfileUrl(
  raw: string,
): LinkedInNormalizeResult {
  const compact = compactInput(raw);
  if (!compact) return { ok: false, error: "invalid" };

  if (LNKD_RE.test(compact) || /^lnkd\.in\//i.test(compact)) {
    return { ok: false, error: "lnkd" };
  }

  if (COMPANY_OR_SCHOOL_RE.test(compact)) {
    return { ok: false, error: "company" };
  }

  const pathMatch = compact.match(IN_PATH_RE);
  if (pathMatch?.[1]) {
    const slug = decodeSlug(pathMatch[1]);
    if (!isValidLinkedInSlug(slug)) return { ok: false, error: "invalid" };
    return { ok: true, url: canonicalUrl(slug), slug };
  }

  // Bare slug: optional @ or /in/ prefix
  let candidate = compact.replace(/^@/, "");
  candidate = candidate.replace(/^\/?in\//i, "");
  // If it still looks like a URL/host, reject
  if (/[/:?]/.test(candidate) || /\./.test(candidate)) {
    return { ok: false, error: "invalid" };
  }
  const slug = decodeSlug(candidate);
  if (!isValidLinkedInSlug(slug)) return { ok: false, error: "invalid" };
  return { ok: true, url: canonicalUrl(slug), slug };
}

/** True when input normalizes to a personal profile URL. */
export function isValidLinkedInProfileUrl(raw: string): boolean {
  return normalizeLinkedInProfileUrl(raw).ok;
}
