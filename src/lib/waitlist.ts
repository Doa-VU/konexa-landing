export const WAITLIST_FOCUS_AREAS = [
  "real_estate",
  "stocks_crypto",
  "business",
  "personal_interest",
] as const;

export type WaitlistFocusArea = (typeof WAITLIST_FOCUS_AREAS)[number];

export type WaitlistJoinPayload = {
  email: string;
  focus_area: WaitlistFocusArea;
  language: "pl" | "en";
  consent: boolean;
  /** Honeypot — must stay empty. */
  website?: string;
  referral_code?: string | null;
  source?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_term?: string | null;
  utm_content?: string | null;
};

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

export async function submitWaitlistJoin(
  payload: WaitlistJoinPayload,
): Promise<{ ok: true } | { ok: false; error: string; status?: number }> {
  const { url, anon } = supabaseConfig();
  if (!url || !anon) {
    return { ok: false, error: "waitlist_not_configured" };
  }

  const res = await fetch(`${url}/functions/v1/waitlist-join`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: anon,
      Authorization: `Bearer ${anon}`,
    },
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
