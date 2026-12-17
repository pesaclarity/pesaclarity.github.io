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
  status: Status;
}

const someCheck =
  "Other messages ask you to check them once, then the app reads that wording the same way.";

export const providers: readonly Provider[] = [
  {
    name: "M-Pesa",
    kind: "Mobile money",
    reads:
      "Sent, received, Paybill, Till, agent deposits and withdrawals, airtime, Fuliza, M-Shwari, Ziidi, Pochi la Biashara payments in, and reversals. Two M-Pesa lines on one phone stay apart.",
    status: "live",
  },
  {
    name: "Airtel Money",
    kind: "Mobile money",
    reads: "Money received, and data and voice bundles.",
    note: someCheck,
    status: "live",
  },
  {
    name: "KCB",
    kind: "Bank",
    reads:
      "Debits and credits, PesaLink, KCB to M-Pesa, Paybill confirmations, card payments and loan repayments.",
    status: "live",
  },
  {
    name: "Equity Bank",
    kind: "Bank",
    reads: "Money received (KES and USD) and transfers to a mobile wallet.",
    note: someCheck,
    status: "live",
  },
  {
    name: "Co-operative Bank",
    kind: "Bank",
    reads: "Card withdrawals, card payments and Paybill payments.",
    note: someCheck,
    status: "live",
  },
  {
    name: "Standard Chartered",
    kind: "Bank",
    reads: "Deposits and card payments.",
    note: someCheck,
    status: "live",
  },
  {
    name: "I&M Bank",
    kind: "Bank",
    reads:
      "A first rule for account alerts, not yet checked against real ones.",
    note: "Expect to check most messages once.",
    status: "live",
  },
  {
    name: "NCBA Loop",
    kind: "Bank",
    reads: "No rules yet.",
    note: "Every message asks you to check it once. Loop payouts to M-Pesa are read from the M-Pesa message.",
    status: "live",
  },
  {
    name: "Etica Capital",
    kind: "Savings",
    reads: "Money market fund payouts to M-Pesa.",
    status: "live",
  },
  {
    name: "NCBA Bank",
    kind: "Bank",
    reads: "Rules are being written.",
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
    who: "Salary, gigs, family support or all three, read from your M-Pesa and bank SMS.",
    setup: "The Personal space, ready when you open the app.",
    tabs: ["Home", "Activity", "Plan", "Goals", "Insights"],
    status: "live",
    workflows: [
      {
        goal: "Can I spend today?",
        how: "Safe to spend today, at the top of Home. If your income is irregular, or Plan has no budget, it first sets aside bills due before your next money.",
        where: "Home › Safe to spend today",
        status: "live",
        screen: "home",
      },
      {
        goal: "Where did it go?",
        how: "Every payment, read from your messages, with its category, fee and account. Moves between your own accounts are not counted as spending.",
        where: "Activity",
        status: "live",
        screen: "activity",
      },
      {
        goal: "Will rent be covered?",
        how: "Add bills that repeat, or one-offs, with a due date. Mark one paid, with a photo or PDF as proof if you like.",
        where: "Plan › Bills, income and one-offs",
        status: "live",
        screen: "planMarkPaid",
      },
      {
        goal: "Why doesn't my balance add up?",
        how: "The balance check shows where money went missing, checks a loan against what the lender says, and closes a month.",
        where: "Profile › Balances › Check all balances",
        status: "live",
        screen: "personalBalanceCheck",
      },
      {
        goal: "When will I be debt-free?",
        how: "Your debt-free date and payoff order, with Fuliza counted as a debt, and who you lent to or borrowed from.",
        where: "Goals › Debts",
        status: "live",
        screen: "debts",
      },
      {
        goal: "Am I saving enough?",
        how: "Goals with a date, including goals kept in Chumz, M-Shwari or Ziidi, and a rainy day fund for lean weeks.",
        where: "Goals",
        status: "live",
        screen: "goals",
      },
      {
        goal: "What changed this month?",
        how: "What changed, spending by category and the Financial Health Index.",
        where: "Insights",
        status: "live",
        screen: "insights",
      },
      {
        goal: "How much did I spend on food?",
        how: "Ask a question in your own words. It is answered from your records, on your phone.",
        where: "Home › Ask (top right)",
        status: "live",
        screen: "ask",
      },
    ],
  },
  {
    id: "product-sellers",
    title: "Product sellers",
    who: "Shops, kiosks, bars and market stalls that sell items from stock.",
    setup: "Add a Business space and choose Products (or Both).",
    tabs: ["Today", "Money", "People", "Stock", "Insights"],
    status: "live",
    workflows: [
      {
        goal: "How did today go?",
        how: "Sales today, split by cash, M-Pesa and credit, against a usual day like this one.",
        where: "Today",
        status: "live",
        screen: "today",
      },
      {
        goal: "Ring up a sale",
        how: "Tap items or type an amount. Take cash, M-Pesa, bank, credit or split, and the M-Pesa message is matched to the sale on its own.",
        where: "Today › + (Sell)",
        status: "live",
        screen: "sell",
      },
      {
        goal: "Give a receipt",
        how: "Share it as a picture, PDF or text, or print it on a 58 or 80 mm Bluetooth printer (Android).",
        where: "After a sale › Share receipt or Print",
        status: "live",
        screen: "receipt",
      },
      {
        goal: "Is my stock running low?",
        how: "Items, prices, restocks and counts. Add your own measures, such as a tot of a bottle or a crate of 24.",
        where: "Stock",
        status: "live",
        screen: "stock",
      },
      {
        goal: "Does the drawer match?",
        how: "Count the cash, see what should be there, and match each M-Pesa payment. A late-night place can end its day at 2, 4 or 6 am.",
        where: "Today › Close the day",
        status: "live",
        screen: "closeDay",
      },
      {
        goal: "Who still owes me?",
        how: "Customers who owe you and suppliers you owe, with statements and a friendly reminder by WhatsApp or SMS.",
        where: "People",
        status: "live",
        screen: "people",
      },
    ],
  },
  {
    id: "service-businesses",
    title: "Service businesses",
    who: "Salons, repairs, transport, tutoring: work paid for by the job or the hour.",
    setup: "Add a Business space and choose Services.",
    tabs: ["Today", "Clients", "Time", "Invoices", "Insights"],
    status: "live",
    workflows: [
      {
        goal: "What came in today?",
        how: "Got paid, Spent, Log hours and Billed, one tap each.",
        where: "Today",
        status: "live",
      },
      {
        goal: "Bill a client",
        how: "Invoices from logged hours or items, with withholding tax worked out and your M-PESA QR on the PDF.",
        where: "Invoices",
        status: "live",
        screen: "contractInvoice",
      },
      {
        goal: "Which clients owe me?",
        how: "Each client's balance and statement, with a reminder by WhatsApp or SMS.",
        where: "Clients",
        status: "live",
      },
      {
        goal: "What tax might I owe?",
        how: "Turnover Tax and income tax estimates, tax withheld by clients, and payments to KRA, from rules to check with KRA.",
        where: "Insights › Tax",
        status: "live",
        screen: "taxObligations",
      },
    ],
  },
  {
    id: "consulting",
    title: "Consulting",
    who: "Consultants and freelancers who bill by time, retainer or project, often in more than one currency.",
    setup:
      "Add a Business space that sells Services, then open Time › Timesheet and invoices.",
    tabs: ["Today", "Clients", "Time", "Invoices", "Insights"],
    status: "live",
    workflows: [
      {
        goal: "Where did my hours go?",
        how: "A timesheet with a timer, Copy last week, and Bill a month in one step.",
        where: "Time › Timesheet and invoices",
        status: "live",
        screen: "consultingTimesheet",
      },
      {
        goal: "What is each client worth to me?",
        how: "A client workspace with engagements, monthly retainers, invoices, hours and payments.",
        where: "Timesheet › Consulting overview",
        status: "live",
        screen: "consultingClient",
      },
      {
        goal: "Was I paid in full?",
        how: "Match payments to invoices, record withholding tax and its certificate, and see the gain or loss on a foreign-currency payment.",
        where: "Invoices › Match payments",
        status: "live",
        screen: "consultingSettlement",
      },
      {
        goal: "Send a complete invoice pack",
        how: "Put the invoice, timesheet and files in order and preview them on A4 before you share.",
        where: "Invoice › Package",
        status: "live",
        screen: "consultingPackage",
      },
      {
        goal: "Consulting tabs, vendors and a work calendar",
        how: "Its own Home, Work and More tabs, a Clients list, Vendors, a work calendar by day, week or month, and importing clients.",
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
    body: "Shared home costs. Share it with up to 6 people.",
  },
  {
    title: "Savings group",
    body: "Contributions, payouts and loans. Share it with up to 30 people.",
  },
  { title: "Rental property", body: "Rent in, repairs out." },
  { title: "Farm", body: "Inputs, labour and harvest sales." },
  { title: "Something else", body: "A project, or anything to keep apart." },
];

/** What the app does not do, said plainly. */
export const doesNot: readonly string[] = [
  "It cannot send, move, hold or lend money. It has no permission to send SMS.",
  "It never asks for your M-Pesa PIN or a bank login.",
  "It does not read personal chats: only messages from the senders you tick.",
  "It does not need an account to work.",
  "It does not show ads or sell data.",
  "It is not a bank, a lender or a tax adviser. Tax figures are estimates to check with KRA.",
];
