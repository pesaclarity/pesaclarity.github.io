/** Site-wide names, links and copy that more than one page uses. */

import { fetchAppRelease } from "./release.mjs";
import type { Status } from "./product";

const org = "https://github.com/pesaclarity";

export const site = {
  name: "Pesa Clarity",
  promise: "Understand your money",
  description:
    "Pesa Clarity reads your M-Pesa and bank SMS on your phone and keeps the books for your own money, a shop or service work. Your records stay on your phone. Free on your phone, no ads, open source.",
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

/**
 * The release the buttons offer, read once when the site is built: its
 * version, date, sizes and what's new. Null when the build has no network.
 */
export const appRelease = await fetchAppRelease(releaseTag, {
  token: import.meta.env.GITHUB_TOKEN,
});

/** A card: a short title and one line under it. */
export interface Item {
  title: string;
  body: string;
}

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
    alt: "Pesa Clarity Home screen for Thursday, 19 Nov: Safe to spend today KES 903, about 846 a day for 6 days, to payday by 25 Nov; Since payday, 25 Oct to 19 Nov, money in 116,500, money out 69,957 with 33 fees, difference +46,543; Coming up, KPLC tokens 2,500 due tomorrow and an emergency fund 8,000 due 26 Nov; and the Ask about your money bar",
    caption: "Can I spend today? Safe to spend first, then what's coming up.",
  },
  activity: {
    file: "activity",
    name: "Activity",
    alt: "Activity screen with a search bar for payee, amount or note, drop-downs for All, All accounts and Any time, out this week 5,825 and in this week 0, and transactions grouped by day: yesterday Green Basket Grocers -2,802 and Matatu fare -250, then Tue 17 Nov with Fuliza draws +300 as 1 entry, Sunrise Cafe -377 and Matatu fare -250",
    caption: "Where did it go? Every payment from your messages.",
  },
  plan: {
    file: "plan",
    name: "Plan",
    alt: "Plan screen for Nov 2026: Left this month KES 32,740, 67,760 of 100,500 spent and 13,500 bills due, heading for 101,300, 800 over; then Budgets, with a Pending only link: Food 13,113 of 18,000, Eating out 2,592 of 4,000, Transport 3,400 of 6,000, Airtime and data 400 of 1,000, and Rent 25,000 of 25,000, paid",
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
  issueSheet: {
    file: "issue-sheet",
    name: "Report an issue",
    alt: "Issue sheet, marked Stays on this phone: subject Money out chosen from Safe to spend, Money in, Money out, Account balance and Category; All accounts chosen from Cash, KCB, M-Pesa and Example Sacco; period 1 to 14 Nov; shown KES 12,350; optional Expected and Note fields; and a Report button",
    caption: "Report a number that looks wrong. It stays on your phone.",
  },
  categoriesReorganise: {
    file: "categories-reorganise",
    name: "Reorganise categories",
    alt: "Reorganise screen, drag to reorder or tap to move: spending categories Eating out, Food with Groceries under it, Housing with Rent, Electricity and Water, and Transport with Matatu and boda and Fuel, each with a drag handle. Subcategories stay under their category and system categories keep their place",
    caption: "Reorder categories, and keep subcategories under them.",
  },
  personalBalanceCheck: {
    file: "personal-balance-check",
    name: "Balance check",
    alt: "Balance check screen: where it went, with fees, Fuliza charges and amounts not explained for KCB and M-Pesa this month; lineage gaps, with M-Pesa KES 1,200 short because a KES 1,200 payment might be counted twice; KCB already right, every message agrees, 50 matches; and data health with 1 duplicate record found",
    caption: "Why doesn't my balance add up? Where the money went.",
  },
  goals: {
    file: "goals",
    name: "Goals",
    alt: "Goals screen with a New goal button: Emergency fund 40%, 60,000 of 150,000 at 8,181.82 a month to Sep 2027; New laptop 40%, 36,000 of 90,000 at 10,800 a month to Mar 2027; and Borrowing and lending: debts 103,300, 2 to clear by Aug 2027, lending 2,000 while you owe 21,000, and net worth -3,393, down 59,315 this month",
    caption: "Am I saving enough? Each goal and what to put in a month.",
  },
  debts: {
    file: "debts",
    name: "Debts",
    alt: "Debts screen paying the highest interest first: Bank loan 82,300 at 13% p.a., cleared Aug 2027; Grace Wanjiru 21,000 interest-free, cleared May 2027; Fuliza 300 with a Fuliza is paid button; Fuliza in Nov 2026, 3 draws, 10 days overdrawn, 0 in fees; and What if I add more a month, where +3,000 means debt-free Jun 2027, 2 months sooner",
    caption: "When will I be debt-free? Each debt, Fuliza included.",
  },
  insights: {
    file: "insights",
    name: "Insights",
    alt: "Insights screen for Nov 2026: money out this month KES 63,760, with 6,500 in and 0 in fees; spending by category, Rent 25,000 (39%), School fees 15,000 (24%) and Food 13,113 (21%); and a This month so far chart, 3,764 over last month",
    caption:
      "Where did this month's money go? Spending by category, against last month.",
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
    alt: "My accounts screen: each amount keeps its message's currency and totals are in USD; under Read, M-Pesa in KES, two Equity Bank accounts told apart by account number, ···4321 in KES and ···8765 in USD, and Cash in SSP; under Change, Add or remove accounts and Balances for 4 accounts",
    caption: "What each account holds, in its own currency.",
  },
  currencies: {
    file: "currencies",
    name: "Activity in two currencies",
    alt: "Activity screen with a note that 23 amounts at Equity Bank were in USD and are now in Equity Bank ···8765; out this week USD 242.86 and in USD 2,500, with SSP and KES counted at the rate of their day; a KES 25,000 rent payment to Achieng Otieno with about USD 193.50 under it; and USD 2,500 in from Lakeview Consulting",
    caption: "Each amount as it was paid, with your base amount under it.",
  },
  spaces: {
    file: "spaces",
    name: "Spaces",
    alt: "Spaces screen, each space locked on this phone: Personal, open now, a business called Green Basket and a household called Home; an Add a space button; and under Also, where the app opens, Join a shared space, Recently deleted, Recently deleted transactions and Delete all my data",
    caption: "Keep each part of life apart.",
  },
  today: {
    file: "today",
    name: "Today",
    alt: "Business Today screen for Green Basket Grocers: sales today KES 2,130, up 33% on a usual Thursday, cash 1,690 and on credit 440; buttons for Bought, Got paid, Paid, Close day and More; 74 payments under Waiting for payment, such as a sale by M-Pesa for 1,900; and a bar to ask about Green Basket Grocers",
    caption: "How did today go? Sales by how people paid.",
  },
  sell: {
    file: "sell",
    name: "Sell",
    alt: "Sell screen with a search box, an All drop-down and a tile for each item with its price and stock left, bananas down to 2 bunches; avocados, eggs and kale picked; an Other sale tile to type an amount; an Add to a tab button; and Pay for 3 items, KES 610",
    caption: "Ring up a sale by tapping items.",
  },
  sellKeypad: {
    file: "sell-keypad",
    name: "Sell by amount",
    alt: "Sell screen for an other sale: KES 350 typed on a number pad, Mixed vegetables under What for (optional), and a Pay button for KES 350",
    caption: "A quick sale with no items.",
  },
  pay: {
    file: "pay",
    name: "Pay",
    alt: "Pay KES 610 sheet with each item's minus and plus buttons and line total, 4 for 100, 1 for 450 and 2 for 60; the How are they paying? menu open on Cash, with M-Pesa, Bank, On credit and Split; Cash given (optional); and a Done button",
    caption: "Cash, M-Pesa, bank, credit or split.",
  },
  receipt: {
    file: "receipt",
    name: "Receipt",
    alt: "Sale saved, KES 580 by M-Pesa, with its Green Basket Grocers receipt GB-000214 for 5 Nov 2026: eggs 1 tray 450 and milk 2 packets 130, total KES 580, paid by M-Pesa; Send as set to Picture, an optional phone number; and Share receipt and Print buttons",
    caption: "Share a receipt by WhatsApp or SMS, or print it.",
  },
  money: {
    file: "money",
    name: "Money",
    alt: "Money screen for Green Basket Grocers: a loss of KES 11,230 this month, as costs are more than sales; November sales 7,331 and costs 18,561; sales today cash 1,690, on credit 440, total 2,130; and Close the day to count your cash",
    caption: "Am I making money? Profit, sales and costs this month.",
  },
  people: {
    file: "people",
    name: "People",
    alt: "People screen: customers owe you KES 2,500, 3 customers with 850 over 2 weeks; Peter Kamau 850, Achieng Otieno 1,200 and Grace Wanjiru 450, each with a reminder button; and you owe 5,160, all due this week, to Fresh Farm Supplies 4,500 and Valley Dairy 660",
    caption: "Who owes you, with a reminder for each, and who you owe.",
  },
  stock: {
    file: "stock",
    name: "Stock",
    alt: "Stock screen with Count stock and Add buttons: 1 running low, 8 items, worth 8,911 at cost; an All drop-down; and each item with its price, cost and how much is left, such as avocados selling at 25 each, costing 12, with 48 left, and bananas low at 2 bunches with a Bought button",
    caption: "What is running low, and what stock is worth.",
  },
  closeDay: {
    file: "close-day",
    name: "Close the day",
    alt: "Close the day screen for Thursday, 5 Nov: should be in the drawer 4,290, start 3,400 plus in 1,690 minus out 800; cash you counted KES 4290 and the drawer matches the records; 4 M-Pesa payments not matched to a sale, each with a Match button; and total sales today 2,130, cash 1,690 and on credit 440",
    caption: "Does the drawer match?",
  },
  tax: {
    file: "tax",
    name: "Tax",
    alt: "Tax screen: Turnover Tax you may owe KES 793.03, an estimate at 1.5% of sales; sales in October 45,537, tax 683.06, nothing paid to KRA, so 683.06 left to pay, due 20 Nov; sales this month, 1 to 5 November, 7,331, tax so far 109.97, due 20 Dec; and sales over the last 12 months of 1,128,368, inside the Turnover Tax band",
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
    alt: "Timesheet for the week of 30 Nov to 6 Dec, with a calendar button, Add and a week or month switch: 8.5h logged in 3 entries, 8h not billed; a bar chart with 8h on Monday and 0.5h on Tuesday; by client, Northwind Sample 8.5h; and Monday's entries, Data audit 5h and Client call 3h, both billable and unbilled",
    caption: "Where did my hours go? Billable and unbilled time.",
  },
  consultingHome: {
    file: "consulting-home",
    name: "Consulting overview",
    alt: "Consulting home: EUR 2,160 outstanding, all of it overdue with 2 invoices late; do next with unbilled hours, nothing to bill, late invoices, the oldest 43 days, and money in to match; owed by Northwind Sample, EUR 2,160.00, 43 days late, and older invoices; and EUR 600.00 received this month",
    caption: "What to do next, and who owes you by how late.",
  },
  consultingClient: {
    file: "consulting-client",
    name: "Client",
    alt: "Client workspace for Northwind Sample, with Edit and Archive: client since 2026; EUR 2,760 outstanding from 2 open invoices, each currency shown on its own; a possible duplicate, Northwind Sample Limited, to review or mark not the same; one engagement, Supply review in EUR; and billing with 2 open invoices and 4.5 h unbilled",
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
    alt: "Issued invoice, scrolled to its rates: total EUR 1,320.00; professional fees converted at 1 EUR = 147.34 KES, entered by you, for KES 194,488.80; a Package button; a payment on 20 Nov awaiting match, EUR 1,320.00 that landed as KES 195,808.80; and the settlement at your rate of 1 EUR = 148.34 KES",
    caption: "The rate on the invoice, and the rate it was paid at.",
  },
  support: {
    file: "support",
    name: "Support Pesa Clarity",
    alt: "Support screen in the F-Droid build: free, and it stays free, and giving never unlocks anything; buy us a coffee, with the amount set to 200 and a Give 200 with M-Pesa button; your gifts, costs and Don't ask me again",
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
    title: "Personal finance",
    lead: "The tabs you use every day, showing what's safe to spend, where your money went and what's coming up.",
    screens: [
      "home",
      "activity",
      "plan",
      "myPlan",
      "planMarkPaid",
      "personalBalanceCheck",
      "issueSheet",
      "goals",
      "debts",
      "insights",
      "categoriesReorganise",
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
    lead: "Inside a services business, where you track hours and clients, build invoice packs and match payments in other currencies.",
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
    body: "The website, its own web address, and the emails that carry sign-in codes for backups.",
  },
  {
    title: "Time",
    body: "New banks, fixes and features, built and tested by the people who make it.",
  },
];
