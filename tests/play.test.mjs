// The Google Play listing reader (tool/play-listing.mjs), on synthetic HTML.
import { test } from "node:test";
import assert from "node:assert/strict";
import { compare, parseListing } from "../tool/play-listing.mjs";

const listing = (version, date) =>
  `<script>x({"141":[[["${version}"]],[[[36]],[[[24,"7.0"]]]]]})</script>` +
  `<div class="a">Updated on</div><div class="b">${date}</div>`;

test("reads the version, the update date and the lowest Android", () => {
  assert.deepEqual(parseListing(listing("0.9.0", "Dec 27, 2026")), {
    version: "0.9.0",
    updated: "2026-12-27",
    minAndroid: "7.0",
  });
  assert.equal(
    parseListing(listing("1.10.2", "Jan 3, 2027")).updated,
    "2027-01-03",
  );
});

test("gives up when the listing changes shape", () => {
  assert.equal(parseListing("<html>Varies with device</html>"), null);
  assert.equal(parseListing(listing("0.9.0", "27 December 2026")), null);
});

test("compares versions by number, not text", () => {
  assert.ok(compare("0.10.0", "0.9.0") > 0);
  assert.ok(compare("0.9.0", "0.9.1") < 0);
  assert.equal(compare("1.2.3", "1.2.3"), 0);
});
