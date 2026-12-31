/**
 * What the app does, checked against the build on Google Play.
 *
 * Every claim here was checked against the source of the version Play
 * serves (`playBuild`), not against main or prerelease notes. Each one
 * carries a status:
 *
 *   live     in the Play build, and reachable from a screen
 *   testing  in a newer GitHub release or test build, not yet on Play
 *   planned  in development, or shown as "coming soon" in the app
 *
 * When Play moves to a new version, check the claims again against that
 * tag (pesaclarity-app `vX.Y.Z`, and the ujumbe commit its pubspec pins),
 * then update `playBuild`. The audit behind this file is in the pull
 * request that added it.
 */

import play from "./play.json";

export type Status = "live" | "testing" | "planned";

export const statusLabel: Record<Status, string> = {
  live: "On Google Play",
  testing: "In testing",
  planned: "Planned",
};

/** Every label a feature can carry: the three statuses and two others. */
export type FeatureLabel = Status | "android" | "estimate";

/**
 * The one place the labels are worded. StatusLabel shows `word`; the
 * "How we label each feature" list on /features/ shows `meaning`.
 */
export const labels: Record<FeatureLabel, { word: string; meaning: string }> = {
  live: {
    word: statusLabel.live,
    meaning: "In the version you get from Google Play today.",
  },
  testing: {
    word: statusLabel.testing,
    meaning: "In test builds on GitHub, not yet on Google Play.",
  },
  planned: {
    word: statusLabel.planned,
    meaning: "Being built, or shown in the app as coming soon.",
  },
  android: {
    word: "Android only",
    meaning: "Works on Android phones, not iPhone.",
  },
  estimate: {
    word: "Estimate",
    meaning: "A figure to check with someone else, such as KRA.",
  },
};

/**
 * The version on Google Play, read from the store listing before each build
 * by tool/play-listing.mjs (src/data/play.json is the committed fallback).
 * GitHub's "latest" release can be ahead of Play, so the site never infers
 * this from it.
 */
export const playBuild = {
  version: play.version,
  updated: new Date(`${play.updated}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }),
  minAndroid: play.minAndroid,
} as const;

/**
 * The app version the claims in this file, features.ts, faq.ts and
 * network.ts were last checked against. Pages that promise their claims are
 * true say this version, not the one on Play, until someone checks again.
 */
export const claimsChecked = "0.9.0";

/** A provider whose SMS the Play build reads. Kenya only, in KES. */
export interface Provider {
  name: string;
  kind: "Mobile money" | "Bank" | "Savings";
  /** What it reads by rule, in plain words. */
  reads: string;
  /** Shown when some or all messages need a one-time check. */
  note?: string;
  /**
   * How much it reads on its own: every common message ("full"), some, then
   * a one-time check for the rest ("some"), or very little until you check
   * messages ("help").
   */
  coverage: "full" | "some" | "help";
  status: Status;
}

export const coverageLabel: Record<Provider["coverage"], string> = {
  full: "Full coverage",
  some: "Partial coverage",
  help: "With your help",
};

const someCheck =
  "Other messages ask you to check them once, then the app reads that wording the same way.";

export const providers: readonly Provider[] = [
  {
    name: "M-Pesa",
    kind: "Mobile money",
    reads:
      "Sent, received, Paybill, Till, agent deposits and withdrawals, airtime, Fuliza, M-Shwari, Ziidi, Pochi la Biashara payments in, and reversals. Two M-Pesa lines on one phone stay apart.",
    coverage: "full",
    status: "live",
  },
  {
    name: "Airtel Money",
    kind: "Mobile money",
    reads: "Money received, and data and voice bundles.",
    note: someCheck,
    coverage: "some",
    status: "live",
  },
  {
    name: "KCB",
    kind: "Bank",
    reads:
      "Debits and credits, PesaLink, KCB to M-Pesa, Paybill confirmations, card payments and loan repayments.",
    coverage: "full",
    status: "live",
  },
  {
    name: "Equity Bank",
    kind: "Bank",
    reads: "Money received (KES and USD) and transfers to a mobile wallet.",
    note: someCheck,
    coverage: "some",
    status: "live",
  },
  {
    name: "Co-operative Bank",
    kind: "Bank",
    reads: "Card withdrawals, card payments and Paybill payments.",
    note: someCheck,
    coverage: "some",
    status: "live",
  },
  {
    name: "Standard Chartered",
    kind: "Bank",
    reads: "Deposits and card payments.",
    note: someCheck,
    coverage: "some",
    status: "live",
  },
  {
    name: "I&M Bank",
    kind: "Bank",
    reads:
      "A first rule for account alerts, not yet checked against real ones.",
    note: "Expect to check most messages once.",
    coverage: "help",
    status: "live",
  },
  {
    name: "NCBA Loop",
    kind: "Bank",
    reads: "No rules yet.",
    note: "Every message asks you to check it once. Loop payouts to M-Pesa are read from the M-Pesa message.",
    coverage: "help",
    status: "live",
  },
  {
    name: "Etica Capital",
    kind: "Savings",
    reads: "Money market fund payouts to M-Pesa.",
    coverage: "full",
    status: "live",
  },
  {
    name: "NCBA Bank",
    kind: "Bank",
    reads:
      "Account debits and credits, transfers to M-Pesa, Till payments and M-Pesa deposits.",
    coverage: "some",
    status: "live",
  },
];

/** What the app does not do, said plainly. */
export const doesNot: readonly string[] = [
  "It can't send, move, hold or lend money, and it has no permission to send SMS.",
  "It never asks for your M-Pesa PIN or a bank login.",
  "It doesn't read your personal chats, only messages from the senders you pick.",
  "It doesn't need an account to work.",
  "It doesn't show ads or sell your data.",
  "It isn't a bank, a lender or a tax adviser, so treat its tax figures as estimates to check with KRA.",
];
