import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { StoreBadges } from "@/components/StoreBadges";
import { content, type Lang } from "@/lib/konexa-content";
import {
  APP_STORE_URL,
  detectStorePlatform,
  PLAY_STORE_URL,
  type StorePlatform,
} from "@/lib/store-links";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Get Konexa — Download the app" },
      { name: "robots", content: "noindex, follow" },
      { property: "og:url", content: absoluteUrl("/app") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/app") }],
  }),
  component: AppRedirectPage,
});

function AppRedirectPage() {
  const [platform, setPlatform] = useState<StorePlatform>("other");
  const lang: Lang = "pl";
  const t = content[lang].hero;

  useEffect(() => {
    const detected = detectStorePlatform(
      typeof navigator !== "undefined" ? navigator.userAgent : "",
    );
    setPlatform(detected);
    if (detected === "ios") {
      window.location.replace(APP_STORE_URL);
      return;
    }
    if (detected === "android") {
      window.location.replace(PLAY_STORE_URL);
    }
  }, []);

  if (platform === "ios" || platform === "android") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-navy-deep px-5 text-primary-foreground">
        <p className="text-sm text-primary-foreground/70">Opening store…</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background px-5 py-16">
      <DownloadHeader lang={lang} />
      <StoreBadges appStoreLabel={t.appStoreBadge} playStoreLabel={t.playStoreBadge} />
    </main>
  );
}

function DownloadHeader({ lang }: { lang: Lang }) {
  const copy =
    lang === "en"
      ? { title: "Download Konexa", sub: "Choose your app store." }
      : { title: "Pobierz Konexa", sub: "Wybierz sklep z aplikacjami." };
  return (
    <div className="max-w-md text-center">
      <h1 className="font-display text-3xl text-foreground">{copy.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{copy.sub}</p>
    </div>
  );
}
