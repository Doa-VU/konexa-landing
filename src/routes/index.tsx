import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { content, type Lang } from "@/lib/konexa-content";
import { PhoneMock } from "@/components/PhoneMock";
import logoUrl from "@/assets/konexa-logo.png";
import partnerInvestments4you from "@/assets/partners/investments4you.png";
import partnerCbridge from "@/assets/partners/cbridge.png";
import partnerVistro from "@/assets/partners/vistro.png";
import { absoluteUrl } from "@/lib/site";
import { StoreBadges } from "@/components/StoreBadges";
import {
  readWaitlistAttributionFromLocation,
  submitWaitlistJoin,
  WAITLIST_FOCUS_AREAS,
} from "@/lib/waitlist";
import {
  ArrowRight,
  Building2,
  Check,
  CircleUser,
  Handshake,
  LineChart,
  MousePointerClick,
  Plus,
  Sailboat,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const PARTNERS = [
  {
    name: "Investments4You",
    href: "https://www.facebook.com/groups/GrupaInvestments4you.biz/",
    logo: partnerInvestments4you,
    tone: "light" as const,
    showWordmark: false,
  },
  {
    name: "cBridge Fund",
    href: "https://cbridge.fund/",
    logo: partnerCbridge,
    tone: "light" as const,
    showWordmark: false,
  },
  {
    name: "Vistro",
    href: "https://getvistro.app",
    logo: partnerVistro,
    tone: "light" as const,
    /** Icon-only mark — render wordmark text beside the logo. */
    showWordmark: true,
    wordmarkColor: "#7CB518",
  },
] as const;

function resolveLang(value: unknown): Lang {
  return value === "en" ? "en" : "pl";
}

function landingHead(lang: Lang) {
  const seo = content[lang].seo;
  const locale = lang === "en" ? "en_US" : "pl_PL";
  const alternate = lang === "en" ? "pl_PL" : "en_US";
  const pageUrl = lang === "en" ? absoluteUrl("/?lang=en") : absoluteUrl("/");

  return {
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.ogTitle },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: absoluteUrl("/konexa-logo.png") },
      { property: "og:locale", content: locale },
      { property: "og:locale:alternate", content: alternate },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seo.ogTitle },
      { name: "twitter:description", content: seo.description },
      { name: "twitter:image", content: absoluteUrl("/konexa-logo.png") },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  };
}

type LandingSearch = {
  lang?: Lang;
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): LandingSearch => {
    const raw = search["lang"];
    if (raw === "en") return { lang: "en" };
    if (raw === "pl") return { lang: "pl" };
    return {};
  },
  loaderDeps: ({ search }) => ({
    lang: resolveLang(search.lang),
  }),
  loader: ({ deps }) => deps,
  head: ({ loaderData }) => landingHead(loaderData?.lang ?? "pl"),
  component: Landing,
});

const personaIcons = [Building2, LineChart, Handshake, Sailboat] as const;
const howIcons = [Target, Users, Sparkles] as const;
const whyIcons = [ShieldCheck, MousePointerClick, CircleUser] as const;

function Section({
  id,
  kicker,
  title,
  children,
  tone = "light",
}: {
  id?: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
  tone?: "light" | "dark" | "muted";
}) {
  const bg =
    tone === "dark"
      ? "bg-navy-deep text-primary-foreground"
      : tone === "muted"
        ? "bg-secondary/60"
        : "";
  return (
    <section id={id} className={`px-5 py-20 sm:py-28 ${bg}`}>
      <div className="mx-auto w-full max-w-5xl">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brass">{kicker}</p>
        <h2 className="mt-4 max-w-2xl text-3xl leading-[1.15] sm:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Landing() {
  const navigate = useNavigate({ from: Route.fullPath });
  const { lang: searchLang } = Route.useSearch();
  const lang = resolveLang(searchLang);
  const t = content[lang];
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [prefLang, setPrefLang] = useState<Lang>(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    setPrefLang(lang);
  }, [lang]);

  const setLang = (next: Lang) => {
    void navigate({
      search: (prev: LandingSearch): LandingSearch => {
        if (next === "pl") {
          const { lang: _omit, ...rest } = prev;
          return rest;
        }
        return { ...prev, lang: next };
      },
      replace: true,
    });
  };

  const scrollToForm = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = fd.get("email");
    const honeypot = fd.get("website");
    if (typeof email !== "string" || !email.includes("@")) return;
    if (!consent) {
      setFormError(t.form.consentRequired);
      return;
    }
    const focus = WAITLIST_FOCUS_AREAS[roleIdx] ?? "real_estate";
    const attrs = readWaitlistAttributionFromLocation(window.location.search);
    setSubmitting(true);
    const result = await submitWaitlistJoin({
      email: email.trim(),
      focus_area: focus,
      language: prefLang,
      consent: true,
      website: typeof honeypot === "string" ? honeypot : "",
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
      setFormError(
        result.error === "rate_limited" ? t.form.rateLimited : t.form.error,
      );
      return;
    }
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <img src={logoUrl} alt="Konexa" className="h-9 w-9 shrink-0 object-contain" />
            <span className="truncate font-display text-lg tracking-tight">Konexa</span>
          </div>
          <div className="flex items-center gap-2">
            <nav className="mr-2 hidden items-center gap-6 text-sm text-muted-foreground md:flex">
              <a href="#how" className="transition-colors hover:text-foreground">
                {t.nav.how}
              </a>
              <a href="#why" className="transition-colors hover:text-foreground">
                {t.nav.why}
              </a>
              <a href="#faq" className="transition-colors hover:text-foreground">
                {t.nav.faq}
              </a>
            </nav>
            <div className="flex shrink-0 items-center rounded-full border border-border p-0.5 text-xs font-medium">
              {(["pl", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                    lang === l
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <Button
              size="sm"
              onClick={scrollToForm}
              className="h-8 max-w-[8.75rem] shrink-0 px-2 text-[0.65rem] leading-tight md:hidden"
            >
              {t.nav.cta}
            </Button>
            <Button size="sm" onClick={scrollToForm} className="hidden md:inline-flex">
              {t.nav.cta}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-deep px-5 py-16 text-primary-foreground sm:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 hero-grid opacity-[0.55]" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full opacity-[0.22] blur-3xl sm:-right-32 sm:-top-40 sm:h-[34rem] sm:w-[34rem] sm:opacity-[0.18]"
          style={{ background: "var(--gradient-brass)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full opacity-[0.10] blur-3xl"
          style={{ background: "var(--gradient-brass)" }}
        />
        <div className="relative mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.04] px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-[0.16em] text-brass-soft backdrop-blur sm:px-3 sm:py-1.5 sm:text-[0.65rem] sm:tracking-[0.22em]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
              <span className="truncate">{t.hero.eyebrow}</span>
            </p>
            <h1 className="mt-6 text-[2.05rem] leading-[1.08] sm:mt-7 sm:text-[3.4rem] sm:leading-[1.05]">
              {t.hero.title}
              <br />
              <span className="text-gradient-brass">{t.hero.titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-md text-[0.94rem] leading-[1.65] text-primary-foreground/60 sm:mt-6 sm:max-w-lg sm:text-base sm:leading-relaxed">
              {t.hero.sub}
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:items-center">
              <Button
                size="lg"
                onClick={scrollToForm}
                className="group w-full bg-brass text-accent-foreground shadow-lift transition-all hover:bg-brass-soft sm:w-auto"
              >
                {t.hero.cta}
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <span className="text-[0.72rem] text-primary-foreground/45 sm:text-xs">
                {t.hero.note}
              </span>
            </div>
            <div className="mt-6 sm:mt-8">
              <p className="mb-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-primary-foreground/40">
                {t.hero.downloadLabel}
              </p>
              <StoreBadges
                appStoreLabel={t.hero.appStoreBadge}
                playStoreLabel={t.hero.playStoreBadge}
              />
            </div>
            <div className="mt-8 inline-flex items-center gap-3 text-[0.8rem] text-primary-foreground/55 sm:mt-12 sm:text-sm">
              <span className="rule-brass" />
              {t.hero.stat}
            </div>
          </div>
          <div className="relative lg:pl-6">
            <PhoneMock lang={lang} />
          </div>
        </div>
      </section>

      {/* Partners */}
      <Section kicker={t.partners.kicker} title={t.partners.title} tone="muted">
        <p className="-mt-4 mb-10 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t.partners.sub}
        </p>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
          {PARTNERS.map((partner) => (
            <li key={partner.name}>
              <a
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex h-28 items-center justify-center rounded-lg border border-border px-4 transition-all hover:border-brass/45 hover:shadow-lift sm:h-32 ${
                  partner.tone === "dark"
                    ? "bg-[#0a0a0a]"
                    : "bg-card"
                }`}
                aria-label={`${partner.name} (opens in a new tab)`}
              >
                {partner.showWordmark ? (
                  <span className="flex max-w-full items-center gap-2.5 px-1">
                    <img
                      src={partner.logo}
                      alt=""
                      aria-hidden
                      className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
                      loading="lazy"
                    />
                    <span
                      className="truncate text-lg font-semibold tracking-tight sm:text-xl"
                      style={{
                        color:
                          "wordmarkColor" in partner
                            ? partner.wordmarkColor
                            : undefined,
                      }}
                    >
                      {partner.name}
                    </span>
                  </span>
                ) : (
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-14 w-auto max-w-full object-contain sm:max-h-16"
                    loading="lazy"
                  />
                )}
              </a>
            </li>
          ))}
          <li>
            <a
              href="mailto:hello@konexa.space?subject=Konexa%20partnership"
              className="group flex h-28 flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-brass/45 bg-brass/[0.06] px-3 text-center transition-all hover:border-brass hover:bg-brass/10 hover:shadow-lift sm:h-32 sm:px-4"
              aria-label={t.partners.slotTitle}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brass/40 bg-background text-brass sm:h-8 sm:w-8">
                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.75} />
              </span>
              <span className="text-sm font-medium text-foreground">
                {t.partners.slotTitle}
              </span>
              <span className="max-w-[12rem] text-[0.68rem] leading-snug text-muted-foreground sm:text-[0.7rem]">
                {t.partners.slotBody}
              </span>
              <span className="text-[0.68rem] font-medium text-brass group-hover:underline sm:text-[0.7rem]">
                {t.partners.slotCta}
              </span>
            </a>
          </li>
        </ul>
      </Section>

      {/* Problem */}
      <Section kicker={t.problem.kicker} title={t.problem.title}>
        <div className="grid gap-8 sm:grid-cols-3">
          {t.problem.items.map((item, i) => (
            <div key={item.t} className="border-t border-border pt-5">
              <span className="font-display text-2xl text-brass">0{i + 1}</span>
              <h3 className="mt-2 text-lg">{item.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section id="how" kicker={t.how.kicker} title={t.how.title} tone="muted">
        <div className="grid gap-6 sm:grid-cols-3">
          {t.how.steps.map((s, i) => {
            const Icon = howIcons[i % howIcons.length]!;
            return (
              <div
                key={s.t}
                className="rounded-lg border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-brass/40 bg-brass/10">
                  <Icon className="h-5 w-5 text-brass" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 text-lg">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Personas */}
      <Section kicker={t.personas.kicker} title={t.personas.title}>
        <div className="grid gap-4 sm:grid-cols-2">
          {t.personas.items.map((p, i) => {
            const Icon = personaIcons[i % personaIcons.length]!;
            return (
              <div
                key={p.t}
                className="group flex gap-4 rounded-lg border border-border bg-card p-6 transition-colors hover:border-brass/50"
              >
                <Icon className="h-5 w-5 shrink-0 text-brass" strokeWidth={1.5} />
                <div className="min-w-0">
                  <h3 className="text-lg">{p.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Why different */}
      <Section id="why" kicker={t.why.kicker} title={t.why.title} tone="dark">
        <div className="grid gap-10 sm:grid-cols-3">
          {t.why.items.map((w, i) => {
            const Icon = whyIcons[i % whyIcons.length]!;
            return (
              <div key={w.t}>
                <Icon className="h-6 w-6 text-brass-soft" strokeWidth={1.25} />
                <h3 className="mt-4 text-lg text-primary-foreground">{w.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">{w.d}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Credibility */}
      <Section kicker={t.credibility.kicker} title={t.credibility.title} tone="muted">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {t.credibility.body}
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {t.credibility.points.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-brass" />
              {p}
            </li>
          ))}
        </ul>
      </Section>

      {/* Ambassador */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl rounded-xl border border-brass/40 bg-card p-8 shadow-soft sm:p-12">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brass">
            {t.ambassador.kicker}
          </p>
          <h2 className="mt-4 max-w-xl text-2xl leading-snug sm:text-3xl">{t.ambassador.title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {t.ambassador.body}
          </p>
        </div>
      </section>

      {/* Membership */}
      <Section kicker={t.membership.kicker} title={t.membership.title}>
        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Standard */}
          <div className="flex h-full flex-col rounded-xl border border-border bg-card p-7">
            <div className="min-h-6" />
            <h3 className="mt-2 text-xl">{t.membership.free.t}</h3>
            <p className="mt-2 font-display text-3xl leading-none">{t.membership.free.p}</p>
            <ul className="mt-7 flex-1 space-y-3 text-sm">
              {t.membership.free.items.map((i) => (
                <li key={i} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" className="mt-8 w-full" onClick={scrollToForm}>
              {t.nav.cta}
            </Button>
          </div>

          {/* Premium */}
          <div className="flex h-full flex-col rounded-xl border border-brass/50 bg-navy-deep p-7 text-primary-foreground shadow-lift">
            <span className="inline-flex w-fit items-center rounded-full border border-brass/50 px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-brass-soft">
              {t.membership.paid.badge}
            </span>
            <h3 className="mt-2 text-xl text-primary-foreground">{t.membership.paid.t}</h3>
            <p className="mt-2 font-display text-3xl leading-none text-brass-soft">
              {t.membership.paid.p}
            </p>
            <ul className="mt-7 flex-1 space-y-3 text-sm text-primary-foreground/85">
              {t.membership.paid.items.map((i) => (
                <li key={i} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <Button className="mt-8 w-full" onClick={scrollToForm}>
              {t.nav.cta}
            </Button>
          </div>

          {/* Enterprise */}
          <div className="flex h-full flex-col rounded-xl border border-border bg-card p-7">
            <div className="min-h-6" />
            <h3 className="mt-2 text-xl">{t.membership.enterprise.t}</h3>
            <p className="mt-2 font-display text-3xl leading-none">{t.membership.enterprise.p}</p>
            <p className="mt-7 flex-1 text-sm leading-relaxed text-muted-foreground">
              {t.membership.enterprise.body}
            </p>
            <Button asChild variant="outline" className="mt-8 w-full">
              <a href="mailto:hello@konexa.space">{t.membership.enterprise.cta}</a>
            </Button>
          </div>
        </div>


      </Section>

      {/* FAQ */}
      <Section id="faq" kicker={t.faq.kicker} title={t.faq.title} tone="muted">
        <Accordion type="single" collapsible className="max-w-3xl">
          {t.faq.items.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* Join / waitlist */}
      <section
        id="waitlist"
        className="relative overflow-hidden bg-navy-deep px-5 py-20 text-primary-foreground sm:py-28"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full opacity-[0.14] blur-3xl"
          style={{ background: "var(--gradient-brass)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.655 0.093 78 / 0.45), transparent)",
          }}
        />
        <div className="relative mx-auto max-w-5xl">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brass-soft">
            {t.form.kicker}
          </p>

          <div className="mt-8 grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
            <div>
              <h2 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                {t.form.title}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/65">
                {t.form.sub}
              </p>

              {sent ? (
                <div className="mt-10 flex max-w-lg items-center gap-3 border border-brass/40 bg-primary-foreground/[0.04] p-6 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-brass" />
                  {t.form.success}
                </div>
              ) : (
                <form onSubmit={onSubmit} className="relative mt-10 max-w-lg space-y-6">
                  {/* Honeypot — leave empty */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                  >
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-primary-foreground/80">
                      {t.form.email}
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={255}
                      autoComplete="email"
                      placeholder="name@company.com"
                      className="h-11 border-primary-foreground/20 bg-primary-foreground/[0.04] text-primary-foreground placeholder:text-primary-foreground/35 focus-visible:border-brass/60 focus-visible:ring-brass/30"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <span className="text-sm text-primary-foreground/80">
                      {t.form.role}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {t.form.roles.map((r, i) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRoleIdx(i)}
                          className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                            roleIdx === i
                              ? "border-brass bg-brass/15 text-brass-soft"
                              : "border-primary-foreground/20 text-primary-foreground/65 hover:border-primary-foreground/40"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <span className="text-sm text-primary-foreground/80">
                      {t.form.lang}
                    </span>
                    <div className="flex gap-2">
                      {(["pl", "en"] as Lang[]).map((l) => (
                        <button
                          key={l}
                          type="button"
                          onClick={() => setPrefLang(l)}
                          className={`rounded-full border px-3.5 py-1.5 text-sm uppercase transition-colors ${
                            prefLang === l
                              ? "border-brass bg-brass/15 text-brass-soft"
                              : "border-primary-foreground/20 text-primary-foreground/65 hover:border-primary-foreground/40"
                          }`}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                  <label className="flex items-start gap-3 text-sm text-primary-foreground/75">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(ev) => setConsent(ev.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-primary-foreground/30 accent-[#B78A3D]"
                      required
                    />
                    <span>
                      {t.form.consentLabel}{" "}
                      <Link
                        to="/privacy"
                        className="underline underline-offset-2 transition-colors hover:text-primary-foreground"
                      >
                        {t.form.privacyLink}
                      </Link>
                      .
                    </span>
                  </label>
                  {formError ? (
                    <p className="text-sm text-red-300" role="alert">
                      {formError}
                    </p>
                  ) : null}
                  <div className="space-y-3 pt-1">
                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting}
                      className="w-full bg-brass text-accent-foreground shadow-lift hover:bg-brass-soft sm:w-auto"
                    >
                      {submitting ? t.form.submitting : t.form.submit}
                      {!submitting ? <ArrowRight className="ml-1 h-4 w-4" /> : null}
                    </Button>
                  </div>
                </form>
              )}
            </div>

            <aside className="lg:border-l lg:border-primary-foreground/10 lg:pl-16">
              <div className="flex items-center gap-3">
                <span className="rule-brass" />
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-primary-foreground/45">
                  {t.form.downloadLabel}
                </p>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
                {t.form.downloadSub}
              </p>
              <StoreBadges
                appStoreLabel={t.hero.appStoreBadge}
                playStoreLabel={t.hero.playStoreBadge}
                className="mt-6"
              />
            </aside>
          </div>
        </div>
      </section>

    </main>
  );
}
