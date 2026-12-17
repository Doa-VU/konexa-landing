/** Public store listing URLs for Konexa Space (com.konexa.app). */
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.konexa.app";

/** App Store Connect app id 6800489568 */
export const APP_STORE_URL = "https://apps.apple.com/app/id6800489568";

export const APP_LANDING_PATH = "/app?src=waitlist";

export type StorePlatform = "ios" | "android" | "other";

export function detectStorePlatform(userAgent: string): StorePlatform {
  const ua = userAgent || "";
  if (/iPad|iPhone|iPod/i.test(ua)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other";
}