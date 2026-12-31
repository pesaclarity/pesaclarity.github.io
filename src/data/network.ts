/**
 * Everything the Google Play version of the app sends over the network, for
 * the table on /privacy/ and the short list on the home page.
 *
 * Each row restates the privacy policy (its version is set at the top of
 * src/pages/privacy.astro), checked against pesaclarity-app at the `playBuild` tag:
 * the update check is always on outside F-Droid
 * (features/app_status/application/update_check_choice.dart), exchange rates
 * load whenever the app opens (routing/app_shell.dart, ratesRefreshProvider),
 * the patch check runs on every launch (shorebird_patch_banner.dart), and the
 * settings names come from profile_screen.dart and the Privacy screen.
 * Change the policy and this file together.
 */

/** Who receives a connection, for the diagram on /privacy/. */
export type Receiver =
  | "Our server"
  | "Shorebird"
  | "GitHub"
  | "A public rates service"
  | "Your Firefly III server";

export interface NetworkCall {
  id: string;
  what: string;
  to: Receiver;
  carries: string;
  when: string;
  default: string;
  stop: string;
  /** A one-line version for the home page; rows without it stay off home. */
  short?: string;
}

export const networkCalls: readonly NetworkCall[] = [
  {
    id: "update-check",
    to: "Our server",
    what: "Update check",
    carries:
      "The app's version, build and platform. No account, device or phone id.",
    when: "Once a day",
    default: "On",
    stop: "Always on in the Google Play version, so the app can warn you about a version that gets amounts wrong.",
    short: "Once a day, with no account, device or phone id.",
  },
  {
    id: "monthly-count",
    to: "Our server",
    what: "Monthly count",
    carries:
      "A random number your phone makes each month, sent with the update check. It isn't made from anything about you.",
    when: "With the update check",
    default: "On",
    stop: "Settings › Privacy and security › Privacy › Count this phone in monthly totals",
    short:
      "A random number, so we know how many phones use it. You can switch it off.",
  },
  {
    id: "crash-reports",
    to: "Our server",
    what: "Crash reports",
    carries:
      "The app and system version, the chip type and details of the fault. You see it all first.",
    when: "After the app closes because of a fault",
    default: "Asks each time",
    stop: "Settings › Privacy and security › Privacy: choose Never send",
    short: "Only if you say yes, after seeing what would be sent.",
  },
  {
    id: "patches",
    to: "Shorebird",
    what: "App patches",
    carries:
      "App ID, release and patch number, platform, chip type and an installation ID, sent to Shorebird.",
    when: "When the app opens",
    default: "On",
    stop: "Can't be switched off in the Google Play build. Update automatically, in the Support group of Settings, decides whether a patch downloads without asking.",
  },
  {
    id: "sign-in",
    to: "Our server",
    what: "Sign-in",
    carries:
      "Your email or Google account, which our server keeps only as a keyed hash, and your phone's maker and model for your list of devices.",
    when: "When you sign in, then now and then to keep you signed in. Until accounts open, the app says they arrive in a later update",
    default: "Off",
    stop: "Use the app without an account, or delete your account in Settings.",
  },
  {
    id: "vault",
    to: "Our server",
    what: "Vault backups",
    carries:
      "Backups encrypted on your phone with your passphrase. We can't open them.",
    when: "When you back up to the vault. Until the service opens, the app shows it as not available yet",
    default: "Off",
    stop: "Back up to a file you keep instead.",
    short: "Only if you choose it, encrypted on your phone first.",
  },
  {
    id: "ask-model",
    to: "GitHub",
    what: "The larger Ask model",
    carries: "One download request to GitHub, which sees your IP address.",
    when: "Once, when you ask for it",
    default: "Off",
    stop: "Don't download it, or delete it any time.",
  },
  {
    id: "rates",
    to: "A public rates service",
    what: "Exchange rates",
    carries: "Your base currency's code, such as KES.",
    when: "When the app opens, at most every 12 hours",
    default: "On",
    stop: "Can't be switched off. Rates you set yourself always win.",
    short: "Your base currency's code, to fetch exchange rates.",
  },
  {
    id: "firefly",
    to: "Your Firefly III server",
    what: "Firefly III",
    carries:
      "Your transactions, sent to the Firefly III server you choose, never to ours.",
    when: "Each time the app opens, once you start sending",
    default: "Off",
    stop: "Don't turn it on, or turn it off.",
  },
];

/** What the F-Droid build does differently. */
export const fdroidNote =
  "The F-Droid build on our download page checks for updates and counts phones like the Google Play build. You can switch the count off in Settings › Privacy and security › Privacy.";
