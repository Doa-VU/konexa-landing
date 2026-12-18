export const WAITLIST_FOCUS_AREAS = [
  "real_estate",
  "stocks_crypto",
  "business",
  "personal_interest",
] as const;

export type WaitlistFocusArea = (typeof WAITLIST_FOCUS_AREAS)[number];

export const WAITLIST_SCALES = ["lt_250k", "250k_1m", "1m_5m", "gt_5m"] as const;

export type WaitlistScale = (typeof WAITLIST_SCALES)[number];

export type WaitlistJoinPayload = {
  email: string;
  language: "pl" | "en";
  consent: boolean;
  /** Honeypot — must stay empty. */
  company_website?: string;
  referral_code?: string | null;
  source?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_term?: string | null;
  utm_content?: string | null;
};

export type WaitlistApplyPayload = {
  apply_token: string;
  full_name: string;
  /** Canonical personal profile URL, or null when no_linkedin. */
  linkedin_url: string | null;
  /** Applicant opted out of LinkedIn — stores review flag `no_linkedin`. */
  no_linkedin?: boolean;
  job_title?: string | null;
  company?: string | null;
  city?: string | null;
  focus_areas: WaitlistFocusArea[];
  offer_text?: string | null;
  seek_text?: string | null;
  scale?: WaitlistScale | null;
  referred_by_text?: string | null;
};

export const APPLY_TOKEN_STORAGE_KEY = "konexa_apply_token";

export {
  isValidLinkedInProfileUrl,
  normalizeLinkedInProfileUrl,
  type LinkedInNormalizeError,
  type LinkedInNormalizeResult,
} from "./linkedin-profile-url.ts";

function supabaseConfig() {
  const env = import.meta.env as Record<string, string | undefined>;
  const url =
    env["VITE_SUPABASE_URL"]?.trim() ||
    env["SUPABASE_URL"]?.trim() ||
    "";
  const anon =
    env["VITE_SUPABASE_ANON_KEY"]?.trim() ||
    env["SUPABASE_ANON_KEY"]?.trim() ||
    "";
  return { url: url.replace(/\/$/, ""), anon };
}

function supabaseHeaders(anon: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    apikey: anon,
    Authorization: `Bearer ${anon}`,
  };
}

export function readWaitlistAttributionFromLocation(search: string): {
  referral_code: string | null;
  source: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
} {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  const ref = params.get("ref")?.trim() || params.get("referral")?.trim() || null;
  return {
    referral_code: ref,
    source: params.get("source")?.trim() || "landing",
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
    utm_term: params.get("utm_term"),
    utm_content: params.get("utm_content"),
  };
}

export function readStoredApplyToken(): string | null {
  if (typeof sessionStorage === "undefined") return null;
  try {
    const token = sessionStorage.getItem(APPLY_TOKEN_STORAGE_KEY)?.trim();
    return token && token.length >= 16 ? token : null;
  } catch {
    return null;
  }
}

export function storeApplyToken(token: string): void {
  if (typeof sessionStorage === "undefined") return;
  try {
    sessionStorage.setItem(APPLY_TOKEN_STORAGE_KEY, token);
  } catch {
    /* ignore */
  }
}

export async function submitWaitlistJoin(
  payload: WaitlistJoinPayload,
): Promise<
  | { ok: true; apply_token: string }
  | { ok: false; error: string; status?: number }
> {
  const { url, anon } = supabaseConfig();
  if (!url || !anon) {
    return { ok: false, error: "waitlist_not_configured" };
  }

  const res = await fetch(`${url}/functions/v1/waitlist-join`, {
    method: "POST",
    headers: supabaseHeaders(anon),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let error = res.status === 429 ? "rate_limited" : "request_failed";
    try {
      const body = (await res.json()) as { error?: string };
      if (body?.error) error = body.error;
    } catch {
      /* ignore */
    }
    return { ok: false, error, status: res.status };
  }

  try {
    const body = (await res.json()) as { ok?: boolean; apply_token?: string };
    const apply_token =
      typeof body?.apply_token === "string" ? body.apply_token.trim() : "";
    if (!apply_token) {
      return { ok: false, error: "request_failed", status: res.status };
    }
    return { ok: true, apply_token };
  } catch {
    return { ok: false, error: "request_failed", status: res.status };
  }
}

export async function submitWaitlistApply(
  payload: WaitlistApplyPayload,
): Promise<{ ok: true } | { ok: false; error: string; status?: number }> {
  const { url, anon } = supabaseConfig();
  if (!url || !anon) {
    return { ok: false, error: "waitlist_not_configured" };
  }

  const res = await fetch(`${url}/functions/v1/waitlist-apply`, {
    method: "POST",
    headers: supabaseHeaders(anon),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let error = res.status === 429 ? "rate_limited" : "request_failed";
    try {
      const body = (await res.json()) as { error?: string };
      if (body?.error) error = body.error;
    } catch {
      /* ignore */
    }
    return { ok: false, error, status: res.status };
  }

  return { ok: true };
}