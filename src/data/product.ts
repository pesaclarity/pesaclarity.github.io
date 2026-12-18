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

export type Status = "live" | "testing" | "planned";

export const statusLabel: Record<Status, string> = {
  live: "On Google Play",
  testing: "In testing",
  planned: "Planned",
};

/**
 * The version on Google Play, read from the listing. GitHub's "latest"
 * release can be ahead of Play, so the site never infers this from it.
 */
export const playBuild = {
  version: "0.5.26",
  updated: "15 December 2026",
  minAndroid: "7.0",
} as const;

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
  full: "Read in full",
  some: "Partly",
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
    reads: "Rules are being written.",
    coverage: "help",
    status: "planned",
  },
];

/** A thing the app helps you do, tied to the screen that does it. */
export interface Workflow {
  /** What it helps you decide or finish, as a question or a task. */
  goal: string;
  /** How, in the app's own words. */
  how: string;
  /** Where: tab and button names as the app shows them. */
  where: string;
  status: Status;
  /** A screen key in site.ts `screens`, when the site has one. */
  screen?: string;
}

/** A kind of money the app is set up for, and what it helps with. */
export interface SpaceGuide {
  id: string;
  title: string;
  /** Who it is for, in one line. */
  who: string;
  /** How to set it up in the app. */
  setup: string;
  /** The tabs the app shows for it. */
  tabs: readonly string[];
  workflows: readonly Workflow[];
  status: Status;
}

export const spaceGuides: readonly SpaceGuide[] = [
  {
    id: "personal",
    title: "Personal money",
    who: "Salary, side gigs and money from family, all in one view.",
    setup: "The Personal space, ready when you open the app.",
    tabs: ["Home", "Activity", "Plan", "Goals", "Insights"],
    status: "live",
    workflows: [
      {
        goal: "Can I spend today?",
        how: "One number at the top of Home, and if your pay is irregular, bills due before your next money come off it first.",
        where: "Home › Safe to spend today",
        status: "live",
        screen: "home",
      },
      {
        goal: "Where did it go?",
        how: "Every M-Pesa and bank payment, sorted, with the fee shown. Moving money between your own accounts doesn't count as spending.",
        where: "Activity",
        status: "live",
        screen: "activity",
      },
      {
        goal: "Will rent be covered?",
        how: "Add rent, school fees and other bills once, then tick them off when they're paid and keep the receipt if you like.",
        where: "Plan › Bills, income and one-offs",
        status: "live",
        screen: "planMarkPaid",
      },
      {
        goal: "Why doesn't my balance add up?",
        how: "Compare each balance with what the app expects to find the gap, and check a loan against what the lender says.",
        where: "Profile › Balances › Check all balances",
        status: "live",
        screen: "personalBalanceCheck",
      },
      {
        goal: "When will I be debt-free?",
        how: "See your debt-free date and what to pay off first, with Fuliza counted as a debt, and keep track of who you lent money to.",
        where: "Goals › Debts",
        status: "live",
        screen: "debts",
      },
      {
        goal: "Am I saving enough?",
        how: "Goals with a date, including money in Chumz, M-Shwari or Ziidi, and a rainy day fund for lean weeks.",
        where: "Goals",
        status: "live",
        screen: "goals",
      },
      {
        goal: "What changed this month?",
        how: "Spending by category, what changed since last month, and your Financial Health Index.",
        where: "Insights",
        status: "live",
        screen: "insights",
      },
      {
        goal: "How much did I spend on food?",
        how: "Ask in plain words and get an answer from your own records, right on your phone.",
        where: "Home › Ask (top right)",
        status: "live",
        screen: "ask",
      },
    ],
  },
  {
    id: "product-sellers",
    title: "Product sellers",
    who: "Shops, kiosks, bars and market stalls.",
    setup: "Add a Business space and choose Products (or Both).",
    tabs: ["Today", "Money", "People", "Stock", "Insights"],
    status: "live",
    workflows: [
      {
        goal: "How did today go?",
        how: "Today's sales by cash, M-Pesa and credit, next to a usual day.",
        where: "Today",
        status: "live",
        screen: "today",
      },
      {
        goal: "Ring up a sale",
        how: "Tap items or type an amount, take cash, M-Pesa, bank or credit, and the M-Pesa SMS matches itself to the sale.",
        where: "Today › + (Sell)",
        status: "live",
        screen: "sell",
      },
      {
        goal: "Give a receipt",
        how: "Send it as a picture, PDF or text, or print it on a Bluetooth receipt printer.",
        where: "After a sale › Share receipt or Print",
        status: "live",
        screen: "receipt",
      },
      {
        goal: "Is my stock running low?",
        how: "Prices, restocks and counts, in your own units: a tot, a bunch, a crate of 24.",
        where: "Stock",
        status: "live",
        screen: "stock",
      },
      {
        goal: "Does the drawer match?",
        how: "Count the cash and see what should be there, even if you close at 2, 4 or 6 am.",
        where: "Today › Close the day",
        status: "live",
        screen: "closeDay",
      },
      {
        goal: "Who still owes me?",
        how: "See which customers owe you and which suppliers you owe, and send a reminder on WhatsApp or SMS.",
        where: "People",
        status: "live",
        screen: "people",
      },
    ],
  },
  {
    id: "service-businesses",
    title: "Service businesses",
    who: "Salons, repairs, transport and tutoring, paid by the job or by the hour.",
    setup: "Add a Business space and choose Services.",
    tabs: ["Today", "Clients", "Time", "Invoices", "Insights"],
    status: "live",
    workflows: [
      {
        goal: "What came in today?",
        how: "Record money in, spending, hours and bills with one tap each.",
        where: "Today",
        status: "live",
      },
      {
        goal: "Bill a client",
        how: "Invoices from your hours or items, with withholding tax worked out and your M-PESA QR on the PDF.",
        where: "Invoices",
        status: "live",
        screen: "contractInvoice",
      },
      {
        goal: "Which clients owe me?",
        how: "Every client's balance and statement, and a reminder on WhatsApp or SMS.",
        where: "Clients",
        status: "live",
      },
      {
        goal: "What tax might I owe?",
        how: "Estimates of Turnover Tax and income tax, plus the tax your clients withheld, to check with KRA.",
        where: "Insights › Tax",
        status: "live",
        screen: "taxObligations",
      },
    ],
  },
  {
    id: "consulting",
    title: "Consulting",
    who: "Freelancers and consultants who bill by the hour, retainer or project, in more than one currency.",
    setup:
      "Add a Business space that sells Services, then open Time › Timesheet and invoices.",
    tabs: ["Today", "Clients", "Time", "Invoices", "Insights"],
    status: "live",
    workflows: [
      {
        goal: "Where did my hours go?",
        how: "A timesheet with a timer, a button to copy last week, and a whole month billed in one step.",
        where: "Time › Timesheet and invoices",
        status: "live",
        screen: "consultingTimesheet",
      },
      {
        goal: "What is each client worth to me?",
        how: "Each client in one place: engagements, retainers, invoices, hours and payments.",
        where: "Timesheet › Consulting overview",
        status: "live",
        screen: "consultingClient",
      },
      {
        goal: "Was I paid in full?",
        how: "Match payments to invoices, record withholding tax, and see any gain or loss on the exchange rate.",
        where: "Invoices › Match payments",
        status: "live",
        screen: "consultingSettlement",
      },
      {
        goal: "Send a complete invoice pack",
        how: "Put the invoice, timesheet and files together and preview them on A4 before you send.",
        where: "Invoice › Package",
        status: "live",
        screen: "consultingPackage",
      },
      {
        goal: "Coming next: tabs made for consulting",
        how: "Its own Home, Work and More tabs, vendors, a work calendar and client import.",
        where: "Version 0.6.0",
        status: "testing",
      },
    ],
  },
];

/** Spaces that share Personal's tabs, with their own summary on Home. */
export const otherSpaces: readonly { title: string; body: string }[] = [
  {
    title: "Household",
    body: "Shared home costs, with up to 6 people.",
  },
  {
    title: "Savings group",
    body: "Contributions, payouts and loans, with up to 30 people.",
  },
  { title: "Rental property", body: "Rent in, repairs out." },
  { title: "Farm", body: "Inputs, labour and harvest sales." },
  {
    title: "Something else",
    body: "A project, or anything you want kept apart.",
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
