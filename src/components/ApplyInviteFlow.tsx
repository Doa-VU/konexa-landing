import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StoreBadges } from "@/components/StoreBadges";
import { content, type Lang } from "@/lib/konexa-content";
import waitlistQrUrl from "@/assets/waitlist-app-qr.svg";
import { APP_LANDING_PATH, detectStorePlatform } from "@/lib/store-links";
import { isMobileApplyViewport } from "@/lib/open-apply-flow";
import {
  normalizeLinkedInProfileUrl,
  readStoredApplyToken,
  readWaitlistAttributionFromLocation,
  storeApplyToken,
  submitWaitlistApply,
  submitWaitlistJoin,
  type WaitlistFocusArea,
  type WaitlistScale,
} from "@/lib/waitlist";

type ApplyInviteFlowProps = {
  /** Initial UI language from landing or URL */
  lang: Lang;
  variant: "modal" | "page";
  onClose?: () => void;
};

type Step = 1 | 2 | 3;

function mapFlowError(
  code: string,
  t: (typeof content)["pl"]["apply"],
): string {
  if (code === "rate_limited") return t.rateLimited;
  if (code === "waitlist_not_configured") return t.error;
  return t.error;
}

function isValidEmail(value: string): boolean {
  const s = value.trim();
  if (!s || s.length > 255) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function RequiredMark() {
  return (
    <span className="text-destructive" aria-hidden="true">
      {" "}
      *
    </span>
  );
}

function scrollToField(id: string) {
  if (typeof document === "undefined") return;
  requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  });
}

export function ApplyInviteFlow({ lang: pageLang, variant, onClose }: ApplyInviteFlowProps) {
  const storedToken = readStoredApplyToken();
  const [step, setStep] = useState<Step>(storedToken ? 2 : 1);
  const [prefLang, setPrefLang] = useState<Lang>(pageLang);
  const [applyToken, setApplyToken] = useState<string | null>(storedToken);
  const [skippedApply, setSkippedApply] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [consentError, setConsentError] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [noLinkedIn, setNoLinkedIn] = useState(false);
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [scale, setScale] = useState<WaitlistScale | "">("");
  const [focusAreas, setFocusAreas] = useState<WaitlistFocusArea[]>([]);
  const [offerText, setOfferText] = useState("");
  const [seekText, setSeekText] = useState("");
  const [referredBy, setReferredBy] = useState("");
  const [fullNameError, setFullNameError] = useState<string | null>(null);
  const [linkedinError, setLinkedinError] = useState<string | null>(null);
  const [focusError, setFocusError] = useState<string | null>(null);

  const [mobileStore, setMobileStore] = useState<"ios" | "android" | "other">("other");
  const [narrowViewport, setNarrowViewport] = useState(false);

  useEffect(() => {
    setPrefLang(pageLang);
  }, [pageLang]);

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setMobileStore(detectStorePlatform(navigator.userAgent));
    }
    const sync = () => setNarrowViewport(isMobileApplyViewport());
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const t = content[prefLang].apply;
  const tForm = content[prefLang].form;

  const linkedinPreview = useMemo(() => {
    if (noLinkedIn || !linkedinUrl.trim()) return null;
    const r = normalizeLinkedInProfileUrl(linkedinUrl);
    return r.ok ? r : null;
  }, [linkedinUrl, noLinkedIn]);

  const linkedinErrorMessage = (
    code: "company" | "lnkd" | "invalid",
  ): string => {
    if (code === "company") return t.step2.linkedinCompany;
    if (code === "lnkd") return t.step2.linkedinShort;
    return t.step2.linkedinInvalid;
  };

  const toggleFocus = (value: WaitlistFocusArea) => {
    setFocusAreas((prev) => {
      if (prev.includes(value)) return prev.filter((v) => v !== value);
      if (prev.length >= 2) return prev;
      return [...prev, value];
    });
    if (focusError) setFocusError(null);
  };

  const onStep1Submit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setEmailError(null);
    setConsentError(null);

    let firstErrorId: string | null = null;
    if (!isValidEmail(email)) {
      setEmailError(t.step1.emailRequired);
      firstErrorId = "apply-email";
    }
    if (!consent) {
      setConsentError(t.consentRequired);
      if (!firstErrorId) firstErrorId = "apply-consent";
    }
    if (firstErrorId) {
      scrollToField(firstErrorId);
      return;
    }

    const form = e.currentTarget as HTMLFormElement;
    const honeypot = new FormData(form).get("company_website");
    const attrs = readWaitlistAttributionFromLocation(window.location.search);
    setSubmitting(true);
    const result = await submitWaitlistJoin({
      email: email.trim(),
      language: prefLang,
      consent: true,
      company_website: typeof honeypot === "string" ? honeypot : "",
      referral_code: attrs.referral_code,
      source: attrs.source,
      utm_source: attrs.utm_source,
      utm_medium: attrs.utm_medium,
      utm_campaign: attrs.utm_campaign,
      utm_term: attrs.utm_term,
      utm_content: attrs.utm_content,
    });
    setSubmitting(false);
    if (!result.ok) {
      setFormError(mapFlowError(result.error, t));
      return;
    }
    storeApplyToken(result.apply_token);
    setApplyToken(result.apply_token);
    setStep(2);
  };

  const goStep3 = (skipped: boolean) => {
    setSkippedApply(skipped);
    setStep(3);
  };

  const onStep2Submit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFullNameError(null);
    setLinkedinError(null);
    setFocusError(null);

    const token = applyToken ?? readStoredApplyToken();
    if (!token) {
      setStep(1);
      return;
    }

    let firstErrorId: string | null = null;
    let linkedinNormalized: string | null = null;

    if (!fullName.trim()) {
      setFullNameError(t.step2.fullNameRequired);
      firstErrorId = "apply-name";
    }

    if (!noLinkedIn) {
      const li = normalizeLinkedInProfileUrl(linkedinUrl);
      if (!li.ok) {
        setLinkedinError(linkedinErrorMessage(li.error));
        if (!firstErrorId) firstErrorId = "apply-linkedin";
      } else {
        linkedinNormalized = li.url;
        setLinkedinUrl(li.url);
      }
    }

    if (focusAreas.length < 1) {
      setFocusError(t.step2.focusRequired);
      if (!firstErrorId) firstErrorId = "apply-focus";
    }

    if (firstErrorId) {
      scrollToField(firstErrorId);
      return;
    }

    setSubmitting(true);
    const result = await submitWaitlistApply({
      apply_token: token,
      full_name: fullName.trim(),
      linkedin_url: noLinkedIn ? null : linkedinNormalized,
      no_linkedin: noLinkedIn,
      job_title: jobTitle.trim() || null,
      company: company.trim() || null,
      city: city.trim() || null,
      focus_areas: focusAreas,
      offer_text: offerText.trim() || null,
      seek_text: seekText.trim() || null,
      scale: scale || null,
      referred_by_text: referredBy.trim() || null,
    });
    setSubmitting(false);
    if (!result.ok) {
      setFormError(mapFlowError(result.error, t));
      return;
    }
    goStep3(false);
  };

  const shellClass =
    variant === "page"
      ? "min-h-[calc(100vh-0px)] bg-background px-5 py-10 sm:py-14"
      : "max-h-[min(90vh,52rem)] overflow-y-auto rounded-xl bg-background shadow-lift";

  return (
    <div className={shellClass}>
      <div className="mx-auto w-full max-w-2xl">
        {variant === "modal" && onClose ? (
          <div className="flex justify-end px-5 pt-4 sm:px-8">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label={t.close}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        <div className={variant === "modal" ? "px-5 pb-8 sm:px-8" : ""}>
          <ApplyProgress labels={t.progress} step={step} />

          {step === 1 ? (
            <form onSubmit={onStep1Submit} className="relative mt-8 space-y-6" noValidate>
              <header>
                <h1 className="font-display text-3xl tracking-tight text-foreground sm:text-[2rem]">
                  {t.step1.title}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.step1.desc}</p>
                <p className="mt-2 text-xs text-muted-foreground">{t.requiredHint}</p>
              </header>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="company_website">Company website</label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="apply-email">
                  {t.step1.email}
                  <RequiredMark />
                </Label>
                <Input
                  id="apply-email"
                  name="email"
                  type="email"
                  maxLength={255}
                  autoComplete="email"
                  value={email}
                  onChange={(ev) => {
                    setEmail(ev.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="name@company.com"
                  className="h-11"
                  aria-invalid={emailError ? true : undefined}
                />
                {emailError ? (
                  <p className="text-sm text-destructive" role="alert">
                    {emailError}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2.5">
                <span className="text-sm font-medium text-foreground">{t.step1.langLabel}</span>
                <div className="flex gap-2">
                  {(["pl", "en"] as Lang[]).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setPrefLang(l)}
                      className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                        prefLang === l
                          ? "border-brass bg-brass/15 text-[#7A5C12]"
                          : "border-border text-muted-foreground hover:border-brass/40"
                      }`}
                    >
                      {t.step1.langPills[l]}
                    </button>
                  ))}
                </div>
              </div>

              <div id="apply-consent" className="space-y-2">
                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(ev) => {
                      setConsent(ev.target.checked);
                      if (consentError) setConsentError(null);
                    }}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-border accent-[#B78A3D]"
                    aria-invalid={consentError ? true : undefined}
                  />
                  <span>
                    <span className="text-destructive" aria-hidden="true">
                      *
                    </span>{" "}
                    {prefLang === "pl" ? "Akceptuję " : "I accept the "}
                    <Link
                      to="/privacy"
                      className="font-medium text-foreground underline underline-offset-2"
                    >
                      {tForm.privacyLink}
                    </Link>
                    {prefLang === "pl"
                      ? ". Dane służą wyłącznie do rozpatrzenia wniosku i są usuwane po 12 miesiącach, jeśli nie dołączę."
                      : ". My data is used solely to review my application and is deleted after 12 months if I do not join."}
                  </span>
                </label>
                {consentError ? (
                  <p className="text-sm text-destructive" role="alert">
                    {consentError}
                  </p>
                ) : null}
              </div>

              {formError ? (
                <p className="text-sm text-destructive" role="alert">
                  {formError}
                </p>
              ) : null}

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="w-full bg-brass text-accent-foreground hover:bg-brass-soft sm:w-auto"
              >
                {submitting ? t.step1.submitting : t.step1.next}
              </Button>
            </form>
          ) : null}

          {step === 2 ? (
            <form onSubmit={onStep2Submit} className="mt-8 space-y-6" noValidate>
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-800 dark:text-emerald-200">
                {t.step2.onList}
              </p>
              <header>
                <h2 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
                  {t.step2.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.step2.desc}</p>
                <p className="mt-2 text-xs text-muted-foreground">{t.requiredHint}</p>
              </header>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2 sm:max-w-md">
                  <Label htmlFor="apply-name">
                    {t.step2.fullName}
                    <RequiredMark />
                  </Label>
                  <Input
                    id="apply-name"
                    maxLength={120}
                    autoComplete="name"
                    value={fullName}
                    onChange={(ev) => {
                      setFullName(ev.target.value);
                      if (fullNameError) setFullNameError(null);
                    }}
                    className="h-11"
                    aria-invalid={fullNameError ? true : undefined}
                  />
                  {fullNameError ? (
                    <p className="text-sm text-destructive" role="alert">
                      {fullNameError}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="apply-linkedin">
                    {t.step2.linkedin}
                    {!noLinkedIn ? <RequiredMark /> : null}
                  </Label>
                  <Input
                    id="apply-linkedin"
                    maxLength={300}
                    placeholder={t.step2.linkedinHint}
                    value={linkedinUrl}
                    disabled={noLinkedIn}
                    onChange={(ev) => {
                      setLinkedinUrl(ev.target.value);
                      if (linkedinError) setLinkedinError(null);
                    }}
                    className="h-11 disabled:opacity-60"
                    aria-invalid={linkedinError ? true : undefined}
                  />
                  {linkedinError ? (
                    <p className="text-sm text-destructive" role="alert">
                      {linkedinError}
                    </p>
                  ) : linkedinPreview ? (
                    <p className="text-sm text-emerald-700 dark:text-emerald-300">
                      {`${t.step2.linkedinNormalized}${linkedinPreview.slug}`}
                    </p>
                  ) : null}
                  <label className="flex items-start gap-2.5 pt-1 text-sm text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={noLinkedIn}
                      onChange={(ev) => {
                        const checked = ev.target.checked;
                        setNoLinkedIn(checked);
                        setLinkedinError(null);
                        if (checked) setLinkedinUrl("");
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-[#B78A3D]"
                    />
                    <span>{t.step2.noLinkedIn}</span>
                  </label>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apply-job">{t.step2.jobTitle}</Label>
                  <Input
                    id="apply-job"
                    maxLength={120}
                    value={jobTitle}
                    onChange={(ev) => setJobTitle(ev.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apply-company">{t.step2.company}</Label>
                  <Input
                    id="apply-company"
                    maxLength={160}
                    autoComplete="organization"
                    value={company}
                    onChange={(ev) => setCompany(ev.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apply-city">{t.step2.city}</Label>
                  <Input
                    id="apply-city"
                    maxLength={100}
                    autoComplete="address-level2"
                    value={city}
                    onChange={(ev) => setCity(ev.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-sm font-medium text-foreground">{t.step2.scale}</span>
                  <div className="flex flex-wrap gap-2">
                    {t.step2.scaleOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setScale((cur) => (cur === opt.value ? "" : opt.value))}
                        className={`rounded-full border px-3 py-1.5 text-xs transition-colors sm:text-sm ${
                          scale === opt.value
                            ? "border-brass bg-brass/15 text-[#7A5C12]"
                            : "border-border text-muted-foreground hover:border-brass/40"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div id="apply-focus" className="space-y-2.5">
                <span className="text-sm font-medium text-foreground">
                  {t.step2.focus}
                  <RequiredMark />
                </span>
                <div className="flex flex-wrap gap-2">
                  {t.step2.focusOptions.map((opt) => {
                    const active = focusAreas.includes(opt.value);
                    const disabled = !active && focusAreas.length >= 2;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        disabled={disabled}
                        onClick={() => toggleFocus(opt.value)}
                        className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                          active
                            ? "border-brass bg-brass/15 text-[#7A5C12]"
                            : "border-border text-muted-foreground hover:border-brass/40"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {focusError ? (
                  <p className="text-sm text-destructive" role="alert">
                    {focusError}
                  </p>
                ) : null}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="apply-offer">{t.step2.offer}</Label>
                  <textarea
                    id="apply-offer"
                    maxLength={300}
                    rows={4}
                    value={offerText}
                    onChange={(ev) => setOfferText(ev.target.value)}
                    className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:border-brass/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/25"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apply-seek">{t.step2.seek}</Label>
                  <textarea
                    id="apply-seek"
                    maxLength={300}
                    rows={4}
                    value={seekText}
                    onChange={(ev) => setSeekText(ev.target.value)}
                    className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:border-brass/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/25"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="apply-referred">{t.step2.referredBy}</Label>
                <Input
                  id="apply-referred"
                  maxLength={160}
                  placeholder={t.step2.referredByPlaceholder}
                  value={referredBy}
                  onChange={(ev) => setReferredBy(ev.target.value)}
                  className="h-11"
                />
              </div>

              {formError ? (
                <p className="text-sm text-destructive" role="alert">
                  {formError}
                </p>
              ) : null}

              <div className="flex flex-col items-start gap-3 pt-1 sm:flex-row sm:items-center">
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full bg-brass text-accent-foreground hover:bg-brass-soft sm:w-auto"
                >
                  {submitting ? t.step2.submitting : t.step2.submit}
                </Button>
                <button
                  type="button"
                  onClick={() => goStep3(true)}
                  className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {t.step2.skip}
                </button>
              </div>
            </form>
          ) : null}

          {step === 3 ? (
            <Step3Done
              t={t}
              skippedApply={skippedApply}
              narrowViewport={narrowViewport}
              mobileStore={mobileStore}
              heroLabels={{
                appStore: content[prefLang].hero.appStoreBadge,
                playStore: content[prefLang].hero.playStoreBadge,
              }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ApplyProgress({ labels, step }: { labels: readonly string[]; step: Step }) {
  return (
    <div
      className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.62rem] font-medium uppercase tracking-[0.14em] sm:text-[0.68rem] sm:tracking-[0.18em]"
      aria-label="Progress"
    >
      {labels.map((label, i) => {
        const n = (i + 1) as Step;
        const active = step === n;
        const done = step > n;
        return (
          <span key={label} className="flex items-center gap-2">
            {i > 0 ? (
              <span className="text-border" aria-hidden>
                —
              </span>
            ) : null}
            <span
              className={
                active
                  ? "text-[#7A5C12]"
                  : done
                    ? "text-brass"
                    : "text-muted-foreground"
              }
            >
              {label}
            </span>
          </span>
        );
      })}
    </div>
  );
}

function Step3Done({
  t,
  skippedApply,
  narrowViewport,
  mobileStore,
  heroLabels,
}: {
  t: (typeof content)["pl"]["apply"];
  skippedApply: boolean;
  narrowViewport: boolean;
  mobileStore: "ios" | "android" | "other";
  heroLabels: { appStore: string; playStore: string };
}) {
  const singleStorePlatform = narrowViewport
    ? mobileStore === "ios" || mobileStore === "android"
      ? mobileStore
      : "other"
    : "other";

  return (
    <div className="mt-8 space-y-8">
      <div className="flex gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-deep font-display text-xl text-brass">
          ✓
        </span>
        <div>
          <h2 className="font-display text-3xl tracking-tight text-foreground">{t.step3.thanks}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {skippedApply ? t.step3.bodySkipped : t.step3.body}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-soft sm:p-8">
        <h3 className="font-display text-xl text-foreground">{t.step3.downloadTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.step3.downloadBody}</p>

        <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          {!narrowViewport ? (
            <a href={APP_LANDING_PATH} className="shrink-0 rounded-md border border-border bg-white p-2">
              <img
                src={waitlistQrUrl}
                alt="QR code — download Konexa app"
                width={160}
                height={160}
                className="h-40 w-40"
              />
            </a>
          ) : null}
          <StoreBadges
            appStoreLabel={heroLabels.appStore}
            playStoreLabel={heroLabels.playStore}
            platform={narrowViewport ? singleStorePlatform : "other"}
          />
        </div>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">{t.step3.referralHint}</p>
    </div>
  );
}
