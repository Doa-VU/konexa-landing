/**
 * Run: node --experimental-strip-types src/lib/waitlist.selftest.ts
 */
import assert from "node:assert/strict";

import {
  isValidLinkedInProfileUrl,
  normalizeLinkedInProfileUrl,
  readWaitlistAttributionFromLocation,
} from "./waitlist.ts";

assert.equal(
  normalizeLinkedInProfileUrl("linkedin.com/in/x"),
  "https://linkedin.com/in/x",
);
assert.equal(
  normalizeLinkedInProfileUrl("www.linkedin.com/in/x/"),
  "https://www.linkedin.com/in/x/",
);
assert.equal(
  normalizeLinkedInProfileUrl("pl.linkedin.com/in/x?trk=1"),
  "https://pl.linkedin.com/in/x?trk=1",
);

assert.equal(isValidLinkedInProfileUrl("linkedin.com/in/x"), true);
assert.equal(isValidLinkedInProfileUrl("www.linkedin.com/in/x/"), true);
assert.equal(isValidLinkedInProfileUrl("pl.linkedin.com/in/x?trk=1"), true);
assert.equal(isValidLinkedInProfileUrl("https://www.linkedin.com/in/jane-doe/"), true);
assert.equal(isValidLinkedInProfileUrl("https://linkedin.com/in/jane"), true);
assert.equal(isValidLinkedInProfileUrl("https://example.com/in/jane"), false);
assert.equal(isValidLinkedInProfileUrl("https://linkedin.com/company/acme"), false);
assert.equal(isValidLinkedInProfileUrl("linkedin.com/company/acme"), false);

const attrs = readWaitlistAttributionFromLocation("?ref=KX-ABC&source=hero&utm_source=newsletter");
assert.equal(attrs.referral_code, "KX-ABC");
assert.equal(attrs.source, "hero");
assert.equal(attrs.utm_source, "newsletter");

console.log("waitlist.selftest.ts: ok");
