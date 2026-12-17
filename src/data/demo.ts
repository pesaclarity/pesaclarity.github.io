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
  /** What the phone shows: the lock screen, or the app's Home. */
  view: "messages" | "app";
  messages?: readonly DemoMessage[];
  /** Money in, out and set aside so far this week. */
  week?: { in: string; out: string; aside: string };
  rows?: readonly DemoRow[];
  bill?: { name: string; due: string; amount: string; isNew?: boolean };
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

const rent = { name: "Rent", due: "Due Monday 21 Dec", amount: "15,000" };

export const demoSteps: readonly DemoStep[] = [
  {
    id: "before",
    tab: "Before",
    title: "Three messages and still no answer",
    body: "A client pays you, you buy groceries, and rent is due on Monday, but none of these messages tells you what you can actually spend.",
    safe: null,
    view: "messages",
    messages,
  },
  {
    id: "money-in",
    tab: "Money in",
    title: "Money comes in",
    body: "The Equity SMS becomes KES 40,000 in. With what you already had, that's about KES 4,140 a day until your next money, 10 days away.",
    screen: { name: "Activity", key: "activity" },
    safe: "4,140",
    perDay: "About KES 4,140 a day for 10 days",
    view: "app",
    week: { in: "40,000", out: "0", aside: "0" },
    rows: [{ ...deposit, isNew: true }],
  },
  {
    id: "money-out",
    tab: "Money out",
    title: "You buy groceries",
    body: "The M-Pesa SMS becomes KES 1,200 spent on food, and it comes straight off today's amount.",
    screen: { name: "Activity", key: "activity" },
    safe: "2,940",
    perDay: "About KES 4,140 a day for 10 days",
    view: "app",
    week: { in: "40,000", out: "1,200", aside: "0" },
    rows: [{ ...groceries, isNew: true }, deposit],
  },
  {
    id: "bill",
    tab: "Rent due",
    title: "Rent is coming",
    body: "Add rent once in Plan. It's due before your next money, so KES 15,000 is set aside now, before you spend it by mistake.",
    screen: { name: "Plan", key: "plan" },
    safe: "1,440",
    perDay: "About KES 2,640 a day for 10 days",
    view: "app",
    week: { in: "40,000", out: "1,200", aside: "15,000" },
    bill: { ...rent, isNew: true },
    rows: [groceries, deposit],
  },
  {
    id: "after",
    tab: "After",
    title: "Now you know",
    body: "You can see what came in, what went out, what's set aside for rent and what you can spend today, all on one screen.",
    screen: { name: "Home", key: "home" },
    safe: "1,440",
    perDay: "About KES 2,640 a day for 10 days",
    view: "app",
    week: { in: "40,000", out: "1,200", aside: "15,000" },
    bill: rent,
    rows: [groceries, deposit],
  },
];
