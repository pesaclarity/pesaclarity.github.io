#!/usr/bin/env node
// Reads the version on Google Play, when it was last updated and the lowest
// Android it needs from the public store listing, and writes
// src/data/play.json.
//
//   node tool/play-listing.mjs
//
// The Pages workflow runs this before each build (daily, on every push and
// after each app build). If the listing can't be read or parsed, or it
// shows an older version than the committed one, it changes nothing and
// exits 0, so the build uses the file last committed. Run it by hand and
// commit the result to refresh that fallback.
//
// The site's feature and privacy claims are checked by hand against one
// app version (`claimsChecked` in src/data/product.ts). When Play moves past
// it, this prints a GitHub Actions warning so someone checks them again.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = join(root, "src/data/play.json");
const listing =
  "https://play.google.com/store/apps/details?id=com.pesaclarity.app&hl=en&gl=KE";

const months = {
  Jan: 1,
  Feb: 2,
  Mar: 3,
  Apr: 4,
  May: 5,
  Jun: 6,
  Jul: 7,
  Aug: 8,
  Sep: 9,
  Oct: 10,
  Nov: 11,
  Dec: 12,
};

/** Compares two x.y.z versions: negative, zero or positive. */
export function compare(a, b) {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pa[i] - pb[i];
  }
  return 0;
}

/**
 * Pulls the version, the minimum Android and the update date out of the
 * listing's HTML. Returns null when any of them is missing.
 */
export function parseListing(html) {
  const v = html.match(
    /\[\[\["(\d+\.\d+\.\d+)"\]\],\[\[\[\d+\]\],\[\[\[\d+,"(\d+(?:\.\d+)*)"\]\]\]\]/,
  );
  const d = html.match(
    />Updated on<\/div><div[^>]*>([A-Z][a-z]{2}) (\d{1,2}), (\d{4})</,
  );
  if (!v || !d || !months[d[1]]) return null;
  const updated = `${d[3]}-${String(months[d[1]]).padStart(2, "0")}-${d[2].padStart(2, "0")}`;
  return { version: v[1], updated, minAndroid: v[2] };
}

async function main() {
  const current = JSON.parse(readFileSync(dataPath, "utf8"));
  let found = null;
  try {
    const res = await fetch(listing, {
      headers: { "accept-language": "en", "user-agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(20000),
    });
    if (res.ok) found = parseListing(await res.text());
    else console.warn(`Google Play answered ${res.status}.`);
  } catch (e) {
    console.warn(`Couldn't reach Google Play: ${e.message}`);
  }
  let play = current;
  if (!found) {
    console.warn(`Kept the committed Play version, ${current.version}.`);
  } else if (compare(found.version, current.version) < 0) {
    console.warn(
      `The listing shows ${found.version}, older than the committed ${current.version}; kept ${current.version}.`,
    );
  } else {
    play = found;
    writeFileSync(dataPath, `${JSON.stringify(found, null, 2)}\n`);
    console.log(`Google Play: ${found.version}, updated ${found.updated}.`);
  }
  const product = readFileSync(join(root, "src/data/product.ts"), "utf8");
  const checked = product.match(/claimsChecked = "(\d+\.\d+\.\d+)"/)?.[1];
  if (checked && compare(play.version, checked) > 0) {
    console.log(
      `::warning title=Site claims are behind Google Play::Play is at ${play.version}; the site's feature and privacy claims were checked against ${checked}. Check them against v${play.version} and update claimsChecked in src/data/product.ts.`,
    );
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
