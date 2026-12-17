/** Site-wide names, links and copy that more than one page uses. */

import { fetchAppRelease, formatSize } from "./release.mjs";
import type { Status } from "./product";

const org = "https://github.com/pesaclarity";

export const site = {
  name: "Pesa Clarity",
  promise: "See where your money goes. Know what's left.",
  description:
    "Pesa Clarity reads your M-Pesa and bank SMS on your phone and shows what came in, where it went and what is safe to spend. Free, no ads, open source.",
  locale: "en_KE",
} as const;

/** Who answers data protection requests, as the privacy policy names them. */
export const dpo = {
  name: "Dan Njuguna",
  email: "njugunahdann@gmail.com",
} as const;

/**
 * Where people write for help: the one place the support address lives, so
 * it can change without touching any page. For now it is the same inbox as
 * the Data Protection Officer's; a dedicated support address is still to
 * come.
 */
export const support = "njugunahdann@gmail.com";

/** A mailto link to support, with an optional subject. */
export function supportMail(subject?: string): string {
  return subject
    ? `mailto:${support}?subject=${encodeURIComponent(subject)}`
    : `mailto:${support}`;
}

export const links = {
  github: org,
  releases: `${org}/pesaclarity-app/releases`,
  appIssues: `${org}/pesaclarity-app/issues`,
  // The app repo: the star that shows people the project is alive.
  star: `${org}/pesaclarity-app`,
  brand: `${org}/docs/blob/main/BRAND.md`,
  contributing: `${org}/pesaclarity.github.io/blob/main/CONTRIBUTING.md`,
  // The guide every repo shares.
  contribute: `${org}/.github/blob/main/CONTRIBUTING.md`,
  parserContributing: `${org}/ujumbe-parsers/blob/main/CONTRIBUTING.md`,
  parserIssues: `${org}/ujumbe-parsers/issues`,
  // Where the message rules live, so anyone can add their bank.
  parsers: `${org}/ujumbe-parsers`,
  webSource: `${org}/pesaclarity.github.io`,
  // An open-source app store that installs straight from GitHub Releases.
  // Apps it installs are not "restricted", so Xiaomi phones let them read SMS.
  obtainium: "https://github.com/ImranR98/Obtainium/releases/latest",
  appSource: `${org}/pesaclarity-app`,
  // The app on Google Play, where Android users install and update it.
  play: "https://play.google.com/store/apps/details?id=com.pesaclarity.app",
  // The organisation's security policy, shared by every repository.
  security: `${org}/.github/blob/main/SECURITY.md`,
  // The payment service's own terms, which cover a gift's payment.
  citapayTerms: "https://pay.citatech.cloud/legal/terms",
} as const;

// The app release the download buttons point to: a tag such as v0.2.0, or
// "latest" for the newest full release. Until the first one, the test build.
export const releaseTag: string =
  import.meta.env.APP_RELEASE_TAG || "test-build";
const releaseFiles =
  releaseTag === "latest"
    ? `${links.releases}/latest/download`
    : `${links.releases}/download/${releaseTag}`;

/**
 * APKs on the app's GitHub Releases, one per flavour and chip: the plain
 * name is for most phones (64-bit), `-32bit` for older ones.
 */
export const apkFiles = {
  android: "pesaclarity-play.apk",
  android32: "pesaclarity-play-32bit.apk",
  fdroid: "pesaclarity-foss.apk",
  fdroid32: "pesaclarity-foss-32bit.apk",
} as const;

export const downloads = {
  // Android users install and update the app from Google Play.
  android: links.play,
  // The Play build's APK, for testers only; Play gives everyone else updates.
  testerApk: `${releaseFiles}/${apkFiles.android}`,
  fdroid: `${releaseFiles}/${apkFiles.fdroid}`,
  fdroid32: `${releaseFiles}/${apkFiles.fdroid32}`,
  testBuild: releaseTag === "test-build",
  // The unsigned iPhone build is only on the test build for now.
  ios: `${links.releases}/download/test-build/pesaclarity-ios-unsigned.ipa`,
  // A SideStore/AltStore source that lists the newest iPhone test build.
  iosSource: `${links.releases}/download/test-build/pesaclarity-sidestore.json`,
} as const;

/** Free tools that sign and install an iPhone app with your own Apple ID. */
export const iphoneTools = {
  sideStore: "https://sidestore.io",
  altStore: "https://altstore.io",
  xcodeSteps: `${links.appSource}#install-on-your-own-iphone-with-xcode`,
} as const;

/** A download on the install page: what it is for, and its file. */
export interface Apk {
  label: string;
  body: string;
  href: string;
  /** The release asset's name, which its size is read by. */
  file: string;
}

/** The official "Get it on Google Play" badge, kept in this repo. */
export const playBadge = {
  src: "/brand/google-play-badge.svg",
  alt: "Get it on Google Play",
  width: 155,
  height: 60,
} as const;

/** Every APK outside Google Play, in plain words: the F-Droid build. */
export const apks: readonly Apk[] = [
  {
    label: "F-Droid build",
    body: "Free of Google services.",
    href: downloads.fdroid,
    file: apkFiles.fdroid,
  },
  {
    label: "F-Droid, older phones",
    body: "The F-Droid build for 32-bit phones.",
    href: downloads.fdroid32,
    file: apkFiles.fdroid32,
  },
];

/** Headings for what's new in the build the buttons offer. */
export const whatsNew = {
  title: (version: string) => `What's new in ${version}`,
  /** How many changes the home page shows. */
  homeCount: 3,
  more: "See all that's new",
} as const;

/**
 * The release the buttons offer, read once when the site is built: its
 * version, date, sizes and what's new. Null when the build has no network.
 */
export const appRelease = await fetchAppRelease(releaseTag, {
  token: import.meta.env.GITHUB_TOKEN,
});

/**
 * The newest full release on GitHub. This can be ahead of Google Play: for
 * the version Play has, use `playBuild` in product.ts.
 */
export const playRelease =
  releaseTag === "latest"
    ? appRelease
    : await fetchAppRelease("latest", { token: import.meta.env.GITHUB_TOKEN });

/** The newest test build, for testers. */
export const testRelease =
  releaseTag === "test-build"
    ? appRelease
    : await fetchAppRelease("test-build", {
        token: import.meta.env.GITHUB_TOKEN,
      });

/** `19.4 MB`, the file most phones take; null when the size is unknown. */
export const mainApkSize: string | null = formatSize(
  appRelease?.sizes[apkFiles.android] ?? NaN,
);

/** A card: a short title and one line under it. */
export interface Item {
  title: string;
  body: string;
}

/** How big the Android download is, from the release, else in words. */
export const downloadSize = mainApkSize
  ? `${mainApkSize} on most phones`
  : "A small download";

/** Sharing a household or savings group space with its members. No server. */
export const sharedSpaces: Highlight = {
  title: "Share a space",
  lead: "Run a household or a savings group together. Each phone keeps its own copy, and changes travel as locked files you send each other. There is no server in the middle.",
  items: [
    {
      title: "Locked files, not a cloud",
      body: "Changes go in an encrypted .pcshare file you send any way you like: WhatsApp, Bluetooth or email. Only members can open it.",
    },
    {
      title: "Join in two steps",
      body: "Scan a QR code or open an invite file, then check the safety words match on both phones before anything is shared.",
    },
    {
      title: "Roles",
      body: "Each member has a role, and Who can change what shows what each role may do.",
    },
    {
      title: "Approvals on the approver's phone",
      body: "Changes that need a yes are signed on the approver's own phone, so nobody can approve for someone else.",
    },
  ],
};

/** How the app and its documents look. */
export const lookFeatures: readonly Item[] = [
  {
    title: "Light or dark",
    body: "Follow your phone, or always light or dark.",
  },
  { title: "Text fields", body: "Underlined or boxed, across the app." },
  {
    title: "Reports and documents",
    body: "Choose the cover, colour, charts, wording and branding.",
  },
];

/** A titled group of items, with a line under the title. */
export interface Highlight {
  title: string;
  lead: string;
  items: readonly Item[];
}

/** Money in more than one currency, in every space. */
export const currencies: Highlight = {
  title: "Many currencies",
  lead: "For your own money and a business alike.",
  items: [
    {
      title: "Your base currency",
      body: "Pick the currency you count in. The app suggests your phone's.",
    },
    {
      title: "Each amount as it was paid",
      body: "Every payment keeps the currency its message shows, with your base amount under it.",
    },
    {
      title: "Accounts kept apart",
      body: "Two accounts at one bank, such as KES and USD at Equity, stay apart by account number.",
    },
    {
      title: "Totals in one currency",
      body: "Totals add everything up in your base currency, at the rate of each day.",
    },
    {
      title: "The rate you got",
      body: "Use the rate you were given for a payment in place of the day's rate.",
    },
    {
      title: "Currency converter",
      body: "Convert any amount between two currencies, at a rate you set or the last one the app has.",
    },
  ],
};

/** A screen from the app, as an image in public/screens/. */
export interface Screen {
  /** The file name, without `.webp`. */
  file: string;
  name: string;
  alt: string;
  /** What it helps you decide or do, under it on the Screens page. */
  caption: string;
  /** Whether the screen is in the Google Play version (product.ts). */
  status?: Status;
}

/**
 * Every app screen the site shows: the app's own screens, filled with
 * made-up records, drawn from the version on Google Play
 * (src/data/screens-source.json says which commit).
 * All are 780 × 1688 WebP (390 × 844 at 2x), refreshed from the app's
 * screenshots by a pull request when a screen changes (README, App screens;
 * file names mapped in tool/app-screens.json).
 */
export const screens = {
  home: {
    file: "home",
    name: "Home",
    alt: "Pesa Clarity Home screen: All sorted, nothing to check; Safe to spend today KES 903.20, about KES 846 a day for 6 days; a daily-amount streak card; For you cards for bills this week and Mondays costing five times a Sunday; and Since payday",
    caption: "Can I spend today? Safe to spend first, then what needs you.",
  },
  activity: {
    file: "activity",
    name: "Activity",
    alt: "Activity screen with a search bar, drop-downs for account and type, this week's money out and in, and transactions grouped by day, one waiting for its payee's name",
    caption: "Where did it go? Every payment from your messages.",
  },
  plan: {
    file: "plan",
    name: "Plan",
    alt: "Plan screen for November 2026: My plan lasts to 24 November at 1,133 a day; 106,500 planned of 110,000 income with 3,500 free, split into debt, tax reserve, living, school and savings; and spending by category for food, eating out and transport against their budgets",
    caption: "Is the month on track? What you planned against what you spent.",
  },
  myPlan: {
    file: "my-plan",
    name: "My plan",
    alt: "My plan screen: money comes in as a salary monthly on 26 December, make it last until the day before, a daily pace learnt from your spending, bills protected first, and You can spend a day KES 2,125 for 24 days with KES 31,500 protected",
    caption:
      "How long must it last? Your next money, pace and what is protected.",
  },
  planMarkPaid: {
    file: "plan-mark-paid-sheet",
    name: "Mark paid",
    alt: "Mark rent paid sheet: amount KES 32,000, date paid, paid from M-Pesa or an account not in the app, the payee, an optional reference, and optional proof as a pasted message, a photo or a PDF",
    caption: "Paid a bill another way? Mark it paid, with proof if you like.",
  },
  personalBalanceCheck: {
    file: "personal-balance-check",
    name: "Balance check",
    alt: "Balance check screen: one thing to fix, where it went with fees and Fuliza charges per account, an M-Pesa balance KES 1,200 short because a payment was counted twice, a KCB account already right with 50 matches, and a Fix it button",
    caption: "Why doesn't my balance add up? Where the money went.",
  },
  goals: {
    file: "goals",
    name: "Goals",
    alt: "Goals screen with the debt-free date and how much is paid, progress on each debt and savings goals",
    caption: "Am I saving enough? Goals and your debt-free date.",
  },
  debts: {
    file: "debts",
    name: "Debts",
    alt: "Debts screen with what is left to pay and the debt-free date, the payoff order, each debt including Fuliza, and the Fuliza tracker",
    caption: "When will I be debt-free? Each debt, Fuliza included.",
  },
  insights: {
    file: "insights",
    name: "Insights",
    alt: "Insights screen with what changed this month, such as food up on last month with a link to ask about it, and spending by category",
    caption: "What changed this month, and why.",
  },
  ask: {
    file: "ask",
    name: "Ask",
    alt: "Ask screen with the question how much did I spend on food last month, the answer KES 13,805 for Food in October 2026 across 10 payments, down 400 on September, the payee Green Basket Grocers, suggestions to compare with September, and Food and October under Asking about",
    caption: "Ask in your own words, answered on your phone.",
  },
  askConversations: {
    file: "ask-conversations",
    name: "Ask conversations",
    alt: "Ask's Conversations screen with a search box and saved conversations under Today, This week and Earlier, such as Food last month, Fare this month and Debts left to pay, and a New conversation button",
    caption: "Pick up an earlier question.",
  },
  accounts: {
    file: "accounts",
    name: "My accounts",
    alt: "My accounts screen with totals in USD, M-Pesa in KES, two Equity Bank accounts told apart by account number, one in KES and one in USD, and cash in SSP",
    caption: "What each account holds, in its own currency.",
  },
  currencies: {
    file: "currencies",
    name: "Activity in two currencies",
    alt: "Activity screen with a note that 23 amounts at Equity Bank are now in its USD account, this week's totals in USD, a KES 25,000 rent payment with about USD 193.50 under it, and a USD salary",
    caption: "Each amount as it was paid, with your base amount under it.",
  },
  spaces: {
    file: "spaces",
    name: "Spaces",
    alt: "Spaces screen listing Personal, open now, a business called Green Basket and a household called Home, with where the app opens, Recently deleted and Delete all my data",
    caption: "Keep each part of life apart.",
  },
  today: {
    file: "today",
    name: "Today",
    alt: "Business Today screen with sales today split by cash, M-Pesa and credit, up on a usual Thursday, buttons for Bought, Got paid, Paid and Close the day, more ways to record, payments waiting for their M-Pesa message and a bar to ask about the business",
    caption: "How did today go? Sales by how people paid.",
  },
  sell: {
    file: "sell",
    name: "Sell",
    alt: "Sell screen with a group drop-down, a tile for each item showing its price and stock left, three items picked, an Add to a tab button and the total ready to pay",
    caption: "Ring up a sale by tapping items.",
  },
  sellKeypad: {
    file: "sell-keypad",
    name: "Sell by amount",
    alt: "Sell screen with a number pad, KES 350 typed for mixed vegetables and a Pay button",
    caption: "A quick sale with no items.",
  },
  pay: {
    file: "pay",
    name: "Pay",
    alt: "Pay sheet with the items and their plus and minus buttons, and the way-to-pay menu open: cash, M-Pesa, bank, on credit or split",
    caption: "Cash, M-Pesa, bank, credit or split.",
  },
  receipt: {
    file: "receipt",
    name: "Receipt",
    alt: "Sale saved with its receipt: two items, the total, paid by M-Pesa with its code, Send as set to a picture, and Share receipt and Print buttons",
    caption: "Share or print a receipt with the M-Pesa code.",
  },
  money: {
    file: "money",
    name: "Money",
    alt: "Money screen with what cash, M-Pesa and the bank hold, and today's sales with the account and time of each",
    caption: "What cash, M-Pesa and the bank hold now.",
  },
  people: {
    file: "people",
    name: "People",
    alt: "People screen with what customers owe in all, each customer's amount and a Remind button for each",
    caption: "Who owes you, with a reminder for each.",
  },
  stock: {
    file: "stock",
    name: "Stock",
    alt: "Stock screen with the stock value, items running low, a drop-down to show products or services, and each item with its price, cost and how much is left",
    caption: "What is running low, and what stock is worth.",
  },
  closeDay: {
    file: "close-day",
    name: "Close the day",
    alt: "Close the day screen showing what should be in the drawer, the cash counted matching it, an M-Pesa payment to match, today's total sales and a button to print the day's summary",
    caption: "Does the drawer match?",
  },
  tax: {
    file: "tax",
    name: "Tax",
    alt: "Tax screen with a Turnover Tax estimate, last month's sales, what is left to pay and its due date",
    caption: "What Turnover Tax might I owe, and by when?",
  },
  howYouCharge: {
    file: "how-you-charge",
    name: "How you charge",
    alt: "How do you charge? screen for a services business, with choices by time, monthly retainer, by project, by session, by job, through a platform and on commission",
    caption: "Set up each client by time, retainer, project or job.",
  },
  contract: {
    file: "contract",
    name: "Contract",
    alt: "Contract screen for a client paid by the day in US dollars: rate a day USD 250, 8 hours in a day, part days billed by the hour, and the fewest and most days a month",
    caption: "A day rate, in the client's currency.",
  },
  contractInvoice: {
    file: "contract-invoice",
    name: "Invoice",
    alt: "Invoice screen for a client: lines for three projects billed in days at USD 250, a total of USD 4,406.25, 5% withholding the client pays to KRA, what you receive, and the Equity Bank USD account to pay into",
    caption: "Bill the days, with withholding tax worked out.",
  },
  job: {
    file: "job",
    name: "Job",
    alt: "Shop website job: quoted KES 400,000 with two changes, KES 222,500 paid of 445,000, milestones for a deposit, design done, site live and a held-back amount, and a button to invoice the site-live milestone",
    caption: "A quote paid in milestones: what is paid and what to invoice.",
  },
  taxObligations: {
    file: "tax-obligations",
    name: "Tax obligations",
    alt: "Tax screen with Obligations, asking what kind of income sales are so Turnover Tax is worked out right, and payments to KRA with amounts kept as credit until allocated",
    caption: "What you owe KRA, and payments kept until allocated.",
  },
  consultingTimesheet: {
    file: "consulting-timesheet",
    name: "Timesheet",
    alt: "Timesheet for the week of 30 November, with billable and unbilled hours per day for one client and buttons for the month view, invoices and adding time",
    caption: "Where did my hours go? Billable and unbilled time.",
  },
  consultingHome: {
    file: "consulting-home",
    name: "Consulting overview",
    alt: "Consulting overview: do next with unbilled hours, late invoices and money in to match; what clients owe in euros by how late; withholding tax certificates; and clients",
    caption: "What to do next, and who owes you by how late.",
  },
  consultingClient: {
    file: "consulting-client",
    name: "Client",
    alt: "Client workspace for a sample client: a note that no KRA PIN is saved, a possible duplicate client to review, the balance in euros from two open invoices, an engagement, invoices and unbilled hours",
    caption: "One client's balance, engagements and hours.",
  },
  consultingPackage: {
    file: "consulting-package",
    name: "Invoice package",
    alt: "Invoice package screen: the commercial invoice and detailed timesheet in order with switches, add files, photos or receipts, and an eTIMS check that the KES amounts match",
    caption: "The invoice, timesheet and files, in order.",
  },
  consultingSettlement: {
    file: "consulting-settlement",
    name: "Issued invoice",
    alt: "Issued invoice in euros: professional fees for 22 days, no VAT charged, the total, and the rate used to convert it to KES 194,488.80",
    caption: "A foreign-currency invoice and the rate used.",
  },
  support: {
    file: "support",
    name: "Support Pesa Clarity",
    alt: "Support screen in the F-Droid build: free and it stays free, an amount drop-down set to 200, a Give 200 with M-Pesa button, what it costs, your gifts and Don't ask me again",
    caption: "Free, and giving never unlocks anything (F-Droid build).",
  },
} as const satisfies Record<string, Screen>;

export type ScreenKey = keyof typeof screens;

/** The Screens page: every screen, grouped by Space. */
export const gallery: readonly {
  id: string;
  title: string;
  lead: string;
  screens: readonly ScreenKey[];
}[] = [
  {
    id: "personal",
    title: "Personal money",
    lead: "The tabs you use every day, showing what's safe to spend, where your money went and what's coming up.",
    screens: [
      "home",
      "activity",
      "plan",
      "myPlan",
      "planMarkPaid",
      "personalBalanceCheck",
      "goals",
      "debts",
      "insights",
      "ask",
      "askConversations",
    ],
  },
  {
    id: "product-sellers",
    title: "Product sellers",
    lead: "A Business space that sells products, with tabs for today's sales, money, people, stock and insights.",
    screens: [
      "today",
      "sell",
      "sellKeypad",
      "pay",
      "receipt",
      "money",
      "people",
      "stock",
      "closeDay",
      "tax",
    ],
  },
  {
    id: "service-businesses",
    title: "Service businesses",
    lead: "A Business space that sells services, covering how each client pays, contracts, jobs, invoices and tax.",
    screens: [
      "howYouCharge",
      "contract",
      "contractInvoice",
      "job",
      "taxObligations",
    ],
  },
  {
    id: "consulting",
    title: "Consulting",
    lead: "Inside a services business under Time › Timesheet and invoices, where you track hours and clients, build invoice packs and match payments in other currencies.",
    screens: [
      "consultingTimesheet",
      "consultingHome",
      "consultingClient",
      "consultingPackage",
      "consultingSettlement",
    ],
  },
  {
    id: "everywhere",
    title: "In every space",
    lead: "Screens you'll find in every space, including Spaces, accounts in more than one currency and supporting the app.",
    screens: ["spaces", "accounts", "currencies", "support"],
  },
];

/** Pesa Clarity's CitaPay page. Its `?amount=` is in cents (20000 is KES 200). */
export const citapayPage = "https://pay.citatech.cloud/pay/@pesaclarity";

/**
 * Sponsoring: one-time gifts by M-Pesa through CitaPay. The page gives with
 * CitaPay's link, or `SPONSOR_URL` when that repository variable is set.
 * Giving never unlocks anything in the app.
 */
export const sponsor = {
  url: (import.meta.env.SPONSOR_URL as string | undefined) || citapayPage,
  amounts: [50, 100, 200, 500],
  provider: "CitaPay",
} as const;

/** What gifts pay for, most needed first. */
export const sponsorCosts: readonly Item[] = [
  {
    title: "Getting on the App Store",
    body: "Apple's developer account costs US$99 a year, and the price varies by region. That puts Pesa Clarity on every iPhone, with updates from the App Store.",
  },
  {
    title: "Keeping it running",
    body: "The website, a web address of its own, and the text messages that carry sign-in codes for backups.",
  },
  {
    title: "Time",
    body: "New banks, fixes and features, built and tested by the people who make it.",
  },
];
