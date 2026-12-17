import type { NavigateOptions } from "@tanstack/react-router";
import type { Lang } from "@/lib/konexa-content";

type NavigateFn = (options: NavigateOptions) => void | Promise<void>;

export function isMobileApplyViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 767px)").matches;
}

/** Desktop: invoke modal opener. Mobile: navigate to full-page /apply. */
export function openApplyInviteFlow(
  navigate: NavigateFn,
  lang: Lang,
  openModal: () => void,
): void {
  if (isMobileApplyViewport()) {
    void navigate({
      to: "/apply",
      search: lang === "en" ? { lang: "en" } : {},
    });
    return;
  }
  openModal();
}