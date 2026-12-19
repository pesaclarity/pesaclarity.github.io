/*
 * The five "What it does" pages (design/screens-batch-1.md, 3 to 7). Each row
 * is a question or task the app helps with, where to find it in the app, and
 * a label: on Google Play, in testing, planned, Android only or an estimate.
 * Evidence for each page is listed in the spec. Screen keys are in site.ts.
 */
import type { ScreenKey } from "./site";
import type { Status } from "./product";

export type FeatureLabel = Status | "android" | "estimate";

export interface FeatureRow {
  title: string;
  body: string;
  /** Tab and button names as the app shows them. */
  where?: string;
  label: FeatureLabel;
}

/** A numbered note on the hero screen: where it sits and what it shows. */
export interface ScreenNote {
  /** How far down the screen the marker sits, in per cent. */
  top: number;
  title: string;
  body: string;
}

/** A made-up message and the records the app makes from it. */
export interface MessageExample {
  message: string;
  /** The part of the message to underline. */
  mark: string;
  rows: readonly {
    title: string;
    detail: string;
    amount: string;
    in?: boolean;
  }[];
}

/** One step of a complete workflow, in the order it happens. */
export interface WorkflowStep {
  id: string;
  title: string;
  body: string;
  where: string;
  screen?: ScreenKey;
  caption?: string;
  example?: MessageExample;
}

export interface FeaturePage {
  slug: "personal" | "retail" | "services" | "spaces" | "intelligence";
  /** Short name, for breadcrumbs, the overview and the page title. */
  name: string;
  /** The line under the name on the overview. */
  summary: string;
  title: string;
  lead: string;
  /** The tabs the app shows for it, when the page is about one space. */
  tabs?: readonly string[];
  hero: { screen: ScreenKey; caption: string };
  /** Numbered notes on the hero screen, which replace the plain screen. */
  notes?: readonly ScreenNote[];
  /** A complete workflow, step by step, with a title and a short intro. */
  workflow?: {
    title: string;
    lead: string;
    steps: readonly WorkflowStep[];
  };
  rowsTitle: string;
  rows: readonly FeatureRow[];
  shots?: readonly { screen: ScreenKey; caption: string }[];
  next: { title: string; text: string; href: string; label: string };
  description: string;
}

export const featurePages: readonly FeaturePage[] = [
  {
    slug: "personal",
    name: "Personal finance",
    summary: "Safe to spend, where it went, bills, debts, goals and insights",
    title: "Know where your money went, and what's safe to spend",
    lead: "Salary, side gigs and money from family, in one view, with a plan that works when pay doesn't arrive monthly. It's the Personal space, ready when you open the app.",
    tabs: ["Home", "Activity", "Plan", "Goals", "Insights"],
    hero: {
      screen: "home",
      caption: "Home in the Personal space. Example figures.",
    },
    notes: [
      {
        top: 27,
        title: "Safe to spend today",
        body: "What you can spend today and still cover the bills due before your next money.",
      },
      {
        top: 41,
        title: "Calculation",
        body: "The sum behind it, line by line, from what's on hand to the daily amount.",
      },
      {
        top: 71,
        title: "For you",
        body: "Bills due this week, and patterns worth knowing, such as your dearest weekday.",
      },
      {
        top: 86,
        title: "Ask about your money",
        body: "Questions in plain words, answered from your records on your phone.",
      },
    ],
    workflow: {
      title: "A month, step by step",
      lead: "From the day money arrives to the end of the month, this is what the Personal space does. The figures are examples.",
      steps: [
        {
          id: "income",
          title: "Money comes in",
          body: "Each M-Pesa or bank message becomes a record as it arrives. The app asks you once to confirm your salary, and asks about money in it can't place, such as a transfer from family.",
          where: "Home › Financial health › Salary check, and Money in to sort",
          example: {
            message:
              "XX00XX0000 Confirmed. You have received KES 42,000.00 from EXAMPLE EMPLOYER LTD. New M-PESA balance is KES 44,350.00.",
            mark: "KES 42,000.00",
            rows: [
              {
                title: "Example Employer Ltd",
                detail: "Salary · M-Pesa",
                amount: "+42,000",
                in: true,
              },
            ],
          },
        },
        {
          id: "spending",
          title: "Spending sorts itself",
          body: "Payments are sorted into categories as they happen, with the fee shown on each. Moving money between your own accounts isn't counted as spending. Anything the app isn't sure about waits in Things to sort.",
          where: "Activity, and Home › Things to sort",
          screen: "activity",
          caption: "Activity: every payment, sorted.",
        },
        {
          id: "balances",
          title: "Balances that add up",
          body: "Each account's balance is checked against its latest message. When something doesn't add up, the app shows the likely reason, such as a payment counted twice, and offers the fix.",
          where: "Settings › Accounts › Balances › Check all balances",
          screen: "personalBalanceCheck",
          caption: "Balance check: what doesn't add up, and why.",
        },
        {
          id: "plan",
          title: "A plan for the month",
          body: "Add rent, school fees and other bills once, set budgets by category with a warning before you go over, and tick bills off when they're paid. Safe to spend takes them all into account.",
          where: "Plan, and Plan › My plan",
          screen: "plan",
          caption: "Plan: bills, budgets and what's left free.",
        },
        {
          id: "debts",
          title: "Debts and savings",
          body: "See your Debt-free by date and the order to pay debts off, with Fuliza counted as a debt. Set savings goals with a date, including money in Chumz, M-Shwari or Ziidi.",
          where: "Goals › Debts, and Goals",
          screen: "debts",
          caption: "Debts: your Debt-free by date.",
        },
        {
          id: "review",
          title: "How the month went",
          body: "Insights shows spending by category and what changed since last month, fees and Fuliza charges as financial costs, possible leaks for you to confirm, and a financial health score out of 100.",
          where: "Insights",
          screen: "insights",
          caption: "Insights: what changed this month.",
        },
      ],
    },
    rowsTitle: "Questions it answers",
    rows: [
      {
        title: "Can I spend today?",
        body: "One number at the top of Home. If your pay is irregular, bills due before your next money come off it first. Tap Calculation to see the sum behind it, line by line.",
        where: "Home › Safe to spend today",
        label: "live",
      },
      {
        title: "Where did it go?",
        body: "Every M-Pesa and bank payment, sorted, with the fee shown. Moving money between your own accounts doesn't count as spending.",
        where: "Activity",
        label: "live",
      },
      {
        title: "Will rent be covered?",
        body: "Add rent, school fees and other bills once, then tick them off when they're paid and keep the receipt if you like.",
        where: "Plan › Bills, income and one-offs",
        label: "live",
      },
      {
        title: "Why doesn't my balance add up?",
        body: "Compare each balance with what the app expects, and check a loan against what the lender says.",
        where: "Settings › Accounts › Balances › Check all balances",
        label: "live",
      },
      {
        title: "Does a number look wrong?",
        body: "Report a total, balance or category that looks off. The report stays on your phone, and Home keeps it in view until you mark it resolved.",
        where: "Home › Financial health › Report issue",
        label: "live",
      },
      {
        title: "When will I be debt-free?",
        body: "Your Debt-free by date and what to pay off first, with Fuliza counted as a debt. You can keep track of who you lent money to as well.",
        where: "Goals › Debts",
        label: "live",
      },
      {
        title: "Am I saving enough?",
        body: "Goals with a date, including money in Chumz, M-Shwari or Ziidi, and a rainy day fund for lean weeks.",
        where: "Goals",
        label: "live",
      },
      {
        title: "What changed this month?",
        body: "Spending by category, what changed since last month, fees and Fuliza charges as financial costs, and your Financial Health Index.",
        where: "Insights",
        label: "live",
      },
      {
        title: "Where is money slipping away?",
        body: "The same charge twice within minutes, many small withdrawals, Fuliza most months. Each comes with the payments behind it, and only the ones you confirm count as leakage.",
        where: "Insights › Leakage › Review",
        label: "live",
      },
      {
        title: "How much goes on needs?",
        body: "Mark each category as basic needs, secondary needs or luxuries, and Insights splits your spending that way.",
        where: "Settings › Space settings › Spending priorities",
        label: "live",
      },
      {
        title: "How much did I spend on food?",
        body: "Ask in plain words and get the answer from your own records, on your phone.",
        where: "Home › Ask",
        label: "live",
      },
    ],
    shots: [
      { screen: "activity", caption: "Activity: every payment, sorted." },
      {
        screen: "planMarkPaid",
        caption: "Plan: tick a bill off when it's paid.",
      },
      { screen: "debts", caption: "Debts: your Debt-free by date." },
      {
        screen: "issueSheet",
        caption: "Report a number that looks wrong. It stays on your phone.",
      },
    ],
    next: {
      title: "Balance or safe to spend?",
      text: "A short guide to why the number you can spend is smaller than your balance.",
      href: "/learn/balance-vs-safe-to-spend/",
      label: "Read the guide",
    },
    description:
      "What Pesa Clarity does for your own money: safe to spend today, where it went, bills, debts, goals, insights and Ask.",
  },
  {
    slug: "retail",
    name: "For your shop",
    summary: "Selling, stock, customer credit, receipts and closing the day",
    title: "See today's sales and who still owes you",
    lead: "For shops, kiosks, bars and market stalls. Add a Business space and choose Products, or Both if you also sell services.",
    tabs: ["Today", "Money", "People", "Stock", "Insights"],
    hero: {
      screen: "today",
      caption: "Today, next to a usual day. Sample figures.",
    },
    rowsTitle: "From the first sale to closing time",
    rows: [
      {
        title: "How did today go?",
        body: "Today's sales by cash, M-Pesa and credit, next to a usual day.",
        where: "Today",
        label: "live",
      },
      {
        title: "Ring up a sale",
        body: "Tap items or type an amount, take cash, M-Pesa, bank or credit, and the M-Pesa message matches itself to the sale.",
        where: "Today › + (Sell)",
        label: "live",
      },
      {
        title: "Give a receipt",
        body: "Send it as a picture, PDF or text.",
        where: "After a sale › Share receipt",
        label: "live",
      },
      {
        title: "Print a receipt",
        body: "On a 58 mm or 80 mm Bluetooth receipt printer.",
        where: "After a sale › Print",
        label: "android",
      },
      {
        title: "Is my stock running low?",
        body: "Prices, restocks and counts, in your own units: a tot, a bunch, a crate of 24.",
        where: "Stock",
        label: "live",
      },
      {
        title: "Does the drawer match?",
        body: "Count the cash and see what should be there, even if you close at 2, 4 or 6 am.",
        where: "Today › Close the day",
        label: "live",
      },
      {
        title: "Who still owes me?",
        body: "Which customers owe you and which suppliers you owe, with a reminder on WhatsApp or SMS.",
        where: "People",
        label: "live",
      },
      {
        title: "What tax might I owe?",
        body: "Turnover Tax and income tax estimates, and money set aside for tax. Turn on Tax computation in Settings first.",
        where: "Insights › Tax",
        label: "estimate",
      },
    ],
    shots: [
      { screen: "sellKeypad", caption: "Sell: type an amount or tap items." },
      { screen: "closeDay", caption: "Close the day: does the drawer match?" },
      { screen: "people", caption: "People: who owes you, and a reminder." },
    ],
    next: {
      title: "Keep the shop's money apart from yours",
      text: "A short guide to running business and household money side by side.",
      href: "/learn/business-and-household-money/",
      label: "Read the guide",
    },
    description:
      "What Pesa Clarity does for a shop, kiosk, bar or market stall: sales, receipts, stock, customer credit and closing the day.",
  },
  {
    slug: "services",
    name: "For your services",
    summary: "Time, invoices in any currency, withholding tax and payments",
    title: "Bill your hours, and know when you've been paid in full",
    lead: "For freelancers and consultants, and for salons, repairs, transport and tutoring. Add a Business space and choose Services.",
    tabs: ["Home", "Clients", "Work", "Invoices", "More"],
    hero: {
      screen: "consultingTimesheet",
      caption: "Work: the week's billable hours. Sample figures.",
    },
    rowsTitle: "From the hours you work to the money that lands",
    rows: [
      {
        title: "Where did my hours go?",
        body: "A timesheet with a timer, a button to copy last week, and a whole month billed in one step.",
        where: "Work › Timesheet and invoices",
        label: "live",
      },
      {
        title: "Bill a client",
        body: "Invoices from your hours or items, in any currency, with withholding tax worked out and your M-PESA QR on the PDF.",
        where: "Invoices",
        label: "live",
      },
      {
        title: "Send a complete invoice pack",
        body: "The invoice, timesheet and files in the order you choose, shared as one PDF.",
        where: "Invoice › Package",
        label: "live",
      },
      {
        title: "Was I paid in full?",
        body: "Match payments to invoices, record withholding tax, and see any gain or loss on the exchange rate.",
        where: "Invoices › Match payments",
        label: "live",
      },
      {
        title: "What is each client worth to me?",
        body: "Each client in one place: engagements, retainers, invoices, hours and payments.",
        where: "Home",
        label: "live",
      },
      {
        title: "Which clients owe me?",
        body: "Every client's balance, with overdue invoices marked.",
        where: "Clients",
        label: "live",
      },
      {
        title: "What tax might I owe?",
        body: "Turnover Tax and income tax estimates, plus the tax your clients withheld. Turn on Tax computation in Settings first.",
        where: "More › Tax",
        label: "estimate",
      },
      {
        title: "Who do I pay, and when am I working?",
        body: "Vendors you pay, a work calendar, and your client list imported in one go.",
        where: "More, and Work",
        label: "live",
      },
    ],
    shots: [
      {
        screen: "contractInvoice",
        caption: "An invoice in US dollars, with withholding tax.",
      },
      {
        screen: "consultingSettlement",
        caption: "An invoice in euros, and the rate used.",
      },
      {
        screen: "taxObligations",
        caption: "Tax: estimates to check with KRA.",
      },
    ],
    next: {
      title: "Set up a services business",
      text: "Help with adding a Business space and your first client.",
      href: "/help/business/set-up-a-business/",
      label: "Open the help",
    },
    description:
      "What Pesa Clarity does for freelancers, consultants and service businesses: timesheets, invoices in any currency, withholding tax and matching payments.",
  },
  {
    slug: "spaces",
    name: "Household, savings group, rental and farm",
    summary: "Each kind of money kept apart, and shared when you choose",
    title: "Keep each kind of money in its own space",
    lead: "Every space has its own encrypted records, so the home's money never mixes with the shop's or the chama's. Switch between them from Spaces.",
    hero: {
      screen: "spaces",
      caption: "Spaces: each one kept apart. Sample names.",
    },
    rowsTitle: "Five more kinds of space",
    rows: [
      {
        title: "Household",
        body: "Shared home costs, split payments, and money lent and borrowed. Share it with up to 6 people.",
        label: "live",
      },
      {
        title: "Savings group",
        body: "Contributions, loan repayments, fines, payouts and group costs, with a treasurer and approvals. Share it with up to 30 people.",
        label: "live",
      },
      {
        title: "Rental property",
        body: "Rent collected, deposits, repairs, the caretaker and land rates, with profit each month.",
        label: "live",
      },
      {
        title: "Farm",
        body: "Harvest sales, seed, fertiliser, labour, feed and tools, with profit over the last six months.",
        label: "live",
      },
      {
        title: "Something else",
        body: "A project, or anything you want kept apart.",
        label: "live",
      },
    ],
    next: {
      title: "Add a space",
      text: "Step-by-step help for adding a household, savings group or other space.",
      href: "/help/spaces/add-a-space/",
      label: "Open the help",
    },
    description:
      "Household, savings group, rental property and farm spaces in Pesa Clarity, each kept apart, and how sharing a space works without a server.",
  },
  {
    slug: "intelligence",
    name: "Answers and insights",
    summary:
      "Ask, Insights and the Financial Health Index, worked out on your phone",
    title: "Answers worked out on your phone",
    lead: "Ask, Insights and the Financial Health Index use your own records and small models that run on the phone. Nothing about your money is sent anywhere to work them out.",
    hero: {
      screen: "ask",
      caption: "Ask: a question in plain words. Sample figures.",
    },
    rowsTitle: "What it works out for you",
    rows: [
      {
        title: "Ask",
        body: "Ask in plain words, such as \u201cHow much did I spend on food last month?\u201d, and get the answer from the space you have open. It works without internet.",
        label: "live",
      },
      {
        title: "The larger Ask model",
        body: "An optional extra download that words answers better. It needs a phone with about 3 GB of memory, comes from GitHub, and can be deleted any time.",
        label: "live",
      },
      {
        title: "Insights",
        body: "Spending by category, what changed since last month, how long your money will last, and what fees and Fuliza cost you.",
        label: "live",
      },
      {
        title: "Your week",
        body: "A short weekly check-in, including days you spent nothing.",
        label: "live",
      },
      {
        title: "Leakage review",
        body: "Rules flag possible leaks, such as a charge paid twice. You see the evidence and confirm or dismiss each one. Nothing counts until you confirm it.",
        label: "live",
      },
      {
        title: "Subscriptions",
        body: "Charges that repeat, and what they cost you each month.",
        label: "live",
      },
      {
        title: "Your year",
        body: "How this year compares with the last, in December and January.",
        label: "live",
      },
      {
        title: "Financial Health Index",
        body: "A score from how you spend, save, borrow and plan, with bands for Coping and Healthy, under Financial health in Insights. Confirmed leakage counts against it. Its thresholds are early and will be tuned.",
        label: "live",
      },
      {
        title: "Category suggestions",
        body: "Small models on your phone suggest categories. With Help improve the app on, they learn from the ones you confirm, on the phone.",
        label: "live",
      },
    ],
    next: {
      title: "Get better answers from Ask",
      text: "Help with the questions Ask understands and the larger model.",
      href: "/help/ask/ask-about-your-money/",
      label: "Open the help",
    },
    description:
      "Ask, Insights and the Financial Health Index in Pesa Clarity, worked out on your phone with small models and no cloud AI.",
  },
];
