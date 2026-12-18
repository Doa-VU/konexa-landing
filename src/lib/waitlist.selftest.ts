/**
 * Run: node --experimental-strip-types src/lib/waitlist.selftest.ts
 */
import assert from "node:assert/strict";

import {
  isValidLinkedInProfileUrl,
  normalizeLinkedInProfileUrl,
  readWaitlistAttributionFromLocation,
} from "./waitlist.ts";

function assertOk(raw: string, slug: string) {
  const r = normalizeLinkedInProfileUrl(raw);
  assert.equal(r.ok, true, `expected ok for ${raw}`);
  if (!r.ok) return;
  assert.equal(r.slug, slug);
  assert.equal(r.url, `https://www.linkedin.com/in/${slug}`);
}

function assertErr(
  raw: string,
  error: "company" | "lnkd" | "invalid",
) {
  const r = normalizeLinkedInProfileUrl(raw);
  assert.equal(r.ok, false, `expected error for ${raw}`);
  if (r.ok) return;
  assert.equal(r.error, error);
}

assertOk(
  "https://www.linkedin.com/in/jan-kowalski-1a2b3c?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
  "jan-kowalski-1a2b3c",
);
assertOk(
  "linkedin.com/in/jan-kowalski/details/experience/",
  "jan-kowalski",
);
assertOk(
  "https://pl.linkedin.com/in/Jan-Kowalski?locale=pl_PL",
  "jan-kowalski",
);
assertOk(
  "https://www.linkedin.com/in/pawe%C5%82-nowak/",
  "paweł-nowak",
);
assertOk("Mój profil: https://www.linkedin.com/in/anna-k", "anna-k");
assertOk("jan-kowalski", "jan-kowalski");
assertOk("@jan-kowalski", "jan-kowalski");
assertOk("/in/jan-kowalski", "jan-kowalski");
assertOk("https://mobile.linkedin.com/in/anna-k", "anna-k");
assertOk("https://www.linkedin.com/mwlite/in/anna-k", "anna-k");

assertErr("https://www.linkedin.com/company/konexa", "company");
assertErr("https://www.linkedin.com/school/warsaw-university", "company");
assertErr("https://lnkd.in/abc123", "lnkd");
assertErr("lnkd.in/abc123", "lnkd");
assertErr("https://example.com/in/jane", "invalid");
assertErr("ab", "invalid");
assertErr("", "invalid");

assert.equal(isValidLinkedInProfileUrl("linkedin.com/in/x"), false); // slug too short
assert.equal(isValidLinkedInProfileUrl("linkedin.com/in/jan"), true);

const attrs = readWaitlistAttributionFromLocation(
  "?ref=KX-ABC&source=hero&utm_source=newsletter",
);
assert.equal(attrs.referral_code, "KX-ABC");
assert.equal(attrs.source, "hero");
assert.equal(attrs.utm_source, "newsletter");

console.log("waitlist.selftest.ts: ok");
