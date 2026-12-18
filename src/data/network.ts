/**
 * Everything the Google Play version of the app sends over the network, for
 * the table on /privacy/ and the short list on the home page.
 *
 * Each row restates the privacy policy (version 2.8, below the table on
 * /privacy/), checked against pesaclarity-app at the `playBuild` tag:
 * the update check is always on outside F-Droid
 * (features/app_status/application/update_check_choice.dart), and the
 * settings names come from profile_screen.dart and the Privacy screen.
 * Change the policy and this file together.
 */

export interface NetworkCall {
  id: string;
  what: string;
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
    what: "Monthly count",
    carries:
      "A random number your phone makes each month, sent with the update check. It isn't made from anything about you.",
    when: "With the update check",
    default: "On",
    stop: "Settings › Privacy › Count this phone in monthly totals",
    short:
      "A random number, so we know how many phones use it. You can switch it off.",
  },
  {
    id: "crash-reports",
    what: "Crash reports",
    carries:
      "The app and system version, the chip type and details of the fault. You see it all first.",
    when: "After the app closes because of a fault",
    default: "Asks each time",
    stop: "Settings › Privacy: choose Never send",
    short: "Only if you say yes, after seeing what would be sent.",
  },
  {
    id: "patches",
    what: "App patches",
    carries:
      "App ID, release and patch number, platform, chip type and an installation ID, sent to Shorebird.",
    when: "When the app checks for a patch",
    default: "On",
    stop: "Settings › Update automatically",
  },
  {
    id: "sign-in",
    what: "Sign-in",
    carries:
      "Your email or Google account, which our server keeps only as a keyed hash.",
    when: "When you sign in",
    default: "Off",
    stop: "Use the app without an account, or delete your account in Settings.",
  },
  {
    id: "vault",
    what: "Vault backups",
    carries:
      "Backups encrypted on your phone with your passphrase. We can't open them.",
    when: "When you back up to the vault",
    default: "Off",
    stop: "Back up to a file you keep instead.",
    short: "Only if you choose it, encrypted on your phone first.",
  },
  {
    id: "ask-model",
    what: "The larger Ask model",
    carries: "One download request to GitHub, which sees your IP address.",
    when: "Once, when you ask for it",
    default: "Off",
    stop: "Don't download it, or delete it any time.",
  },
  {
    id: "rates",
    what: "Exchange rates",
    carries: "Your base currency's code, such as KES.",
    when: "When you count money in other currencies",
    default: "Only then",
    stop: "Set your own rates.",
  },
  {
    id: "firefly",
    what: "Firefly III",
    carries:
      "Your transactions, sent to the Firefly III server you choose, never to ours.",
    when: "When it syncs",
    default: "Off",
    stop: "Don't turn it on, or turn it off.",
  },
];

/** What the F-Droid build does differently. */
export const fdroidNote =
  "In the F-Droid build, the update check runs only after you say yes, and the monthly count is off until you switch it on.";
