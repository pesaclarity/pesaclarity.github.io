/**
 * The home page demo: one made-up week of money, in five steps.
 *
 * The figures follow the app's own sum for someone without a steady salary
 * (pesaclarity-app v0.5.26, domain/budget/until_next_money.dart): what is on
 * hand, less a 10% buffer and any bills due before the next money, spread
 * over the days until then; less what was spent today. The app also weighs
 * your usual spending once it knows it, so real figures differ.
 *
 *   on hand 6,000 + 40,000 = 46,000; buffer 4,600; 10 days to next money
 *   money in:  (46,000 - 4,600) / 10            = 4,140 a day; safe 4,140
 *   money out: spent 1,200 today                 → safe 2,940
 *   bill due:  (46,000 - 4,600 - 15,000) / 10    = 2,640 a day; safe 1,440
 *
 * Every name, code and amount is made up.
 */

export interface DemoMessage {
  from: string;
  body: string;
  /** A calendar note or reminder rather than an SMS. */
  note?: boolean;
}

export interface DemoRow {
  name: string;
  detail: string;
  amount: string;
  /** Money in shows in green. */
  in?: boolean;
  /** The row this step adds. */
  isNew?: boolean;
}

export interface DemoStep {
  id: string;
  tab: string;
  title: string;
  body: string;
  /** The app screen this step is: its name and its key in site.ts `screens`. */
  screen?: { name: string; key: string };
  /** "Safe to spend today", or null while there is nothing to show. */
  safe: string | null;
  /** The line under it. */
  perDay?: string;
  /** What the phone shows. */
  view: "messages" | "activity" | "plan" | "summary";
  messages?: readonly DemoMessage[];
  rows?: readonly DemoRow[];
  bill?: { name: string; due: string; amount: string };
  summary?: readonly { label: string; value: string }[];
}

const messages: readonly DemoMessage[] = [
  {
    from: "Equity Bank",
    body: "KES 40,000.00 received from Wanjiku Designs. Ref XX00000.",
  },
  {
    from: "MPESA",
    body: "XX00XX0000 Confirmed. KES 1,200.00 paid to Green Basket Grocers. New M-PESA balance KES 4,800.00.",
  },
  {
    from: "Calendar",
    body: "Rent, KES 15,000, due Monday 21st",
    note: true,
  },
];

const deposit: DemoRow = {
  name: "Wanjiku Designs",
  detail: "Client payment · Equity Bank",
  amount: "+40,000",
  in: true,
};
const groceries: DemoRow = {
  name: "Green Basket Grocers",
  detail: "Food · M-Pesa",
  amount: "-1,200",
};

export const demoSteps: readonly DemoStep[] = [
  {
    id: "before",
    tab: "Before",
    title: "Messages everywhere",
    body: "A client pays into your bank account. You buy groceries with M-Pesa. Rent is due next week. Each one is a separate message, and none of them tells you what is left.",
    safe: null,
    view: "messages",
    messages,
  },
  {
    id: "money-in",
    tab: "Money in",
    title: "A bank deposit comes in",
    body: "Pesa Clarity reads the Equity Bank message on your phone and records KES 40,000 as money in. Safe to spend goes up, spread over the 10 days until your next money.",
    screen: { name: "Activity", key: "activity" },
    safe: "4,140",
    perDay: "About KES 4,140 a day for 10 days",
    view: "activity",
    rows: [{ ...deposit, isNew: true }],
  },
  {
    id: "money-out",
    tab: "Money out",
    title: "An M-Pesa payment goes out",
    body: "The M-Pesa message becomes KES 1,200 spent on Food at Green Basket Grocers. It comes off today's amount.",
    screen: { name: "Activity", key: "activity" },
    safe: "2,940",
    perDay: "About KES 4,140 a day for 10 days",
    view: "activity",
    rows: [{ ...groceries, isNew: true }, deposit],
  },
  {
    id: "bill",
    tab: "Bill due",
    title: "A bill is coming up",
    body: "You add rent, KES 15,000 due Monday, in Plan. It is due before your next money, so the app sets it aside first. Safe to spend drops before you spend the rent by mistake.",
    screen: { name: "Plan", key: "plan" },
    safe: "1,440",
    perDay: "About KES 2,640 a day for 10 days",
    view: "plan",
    bill: { name: "Rent", due: "Due Monday 21 Dec", amount: "15,000" },
  },
  {
    id: "after",
    tab: "After",
    title: "One clear view",
    body: "What came in, where it went and what is left, in one place. The same three messages, now a number you can act on.",
    screen: { name: "Home", key: "home" },
    safe: "1,440",
    perDay: "About KES 2,640 a day for 10 days",
    view: "summary",
    summary: [
      { label: "Came in", value: "40,000" },
      { label: "Went out", value: "1,200" },
      { label: "Set aside for bills", value: "15,000" },
    ],
  },
];
