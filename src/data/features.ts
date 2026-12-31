/*
 * The five "What it does" pages (design/screens-batch-1.md, 3 to 7). Each row
 * is a question or task the app helps with, where to find it in the app, and
 * a label: on Google Play, in testing, planned, Android only or an estimate.
 * Evidence for each page is listed in the spec. Screen keys are in site.ts.
 */
import type { ScreenKey } from "./site";
import type { FeatureLabel } from "./product";

export type { FeatureLabel };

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
  /** A short worked sum, such as an invoice and what arrived. */
  figures?: {
    rows: readonly { label: string; value: string; total?: boolean }[];
    caption: string;
  };
}

/** Who a page's space suits, how it fits them, and what isn't built. */
export interface Fit {
  who: string;
  how: string;
  not?: string;
  /** Where it's available, when the list stands in for feature rows. */
  label?: FeatureRow["label"];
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
  /** How the space fits different kinds of work, and its limits. */
  fits?: {
    title: string;
    lead: string;
    items: readonly Fit[];
    limits?: string;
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
        body: "What you can spend today and still cover the bills due before your next money, and how much a day until payday.",
      },
      {
        top: 42,
        title: "Since payday",
        body: "Money in, money out and the difference since your last payday, with the fees you paid.",
      },
      {
        top: 66,
        title: "Coming up",
        body: "Bills and payments due next, by date, with the calendar a tap away.",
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
          where: "Home › Data checks › Salary check, and Money in to sort",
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
          caption: "Plan: what's left this month, and each budget.",
        },
        {
          id: "debts",
          title: "Debts and savings",
          body: "See the month you'll be debt-free and the order to pay debts off, with Fuliza counted as a debt. Set savings goals with a date, including money in Chumz, M-Shwari or Ziidi.",
          where: "Goals › Debts, and Goals",
          screen: "debts",
          caption:
            "Debts: highest interest first, and what paying more a month would change.",
        },
        {
          id: "review",
          title: "How the month went",
          body: "Insights shows spending by category and what changed since last month, fees and Fuliza charges as financial costs, possible leaks for you to confirm, and a financial health score out of 100.",
          where: "Insights",
          screen: "insights",
          caption: "Insights: where this month's money went.",
        },
      ],
    },
    rowsTitle: "Questions it answers",
    rows: [
      {
        title: "Can I spend today?",
        body: "One number at the top of Home. If your pay is irregular, bills due before your next money come off it first. Tap Full calculation to see the sum behind it, line by line.",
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
        where: "Home › Data checks › Report issue",
        label: "live",
      },
      {
        title: "When will I be debt-free?",
        body: "The month you'll be debt-free and what to pay off first, with Fuliza counted as a debt. You can keep track of who you lent money to as well.",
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
        where: "Settings › Spending priorities",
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
      {
        screen: "debts",
        caption:
          "Debts: highest interest first, and what paying more a month would change.",
      },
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
    name: "Shops and retail",
    summary: "Selling, stock, customer credit, suppliers and closing the day",
    title: "See today's sales, what's in stock and who still owes you",
    lead: "For dukas, kiosks, market stalls, bars and hardware shops. Add a Business space and choose Products, or Both if you also sell services.",
    tabs: ["Today", "Money", "People", "Stock", "Insights"],
    hero: {
      screen: "today",
      caption: "Today in a Business space. Example figures.",
    },
    notes: [
      {
        top: 31,
        title: "Sales today",
        body: "Split by cash, M-Pesa and credit, next to a usual day of the week.",
      },
      {
        top: 50,
        title: "Bought, got paid, paid, close day",
        body: "One tap to record stock or a cost, a customer paying or paying a supplier, or to close the day and count the drawer.",
      },
      {
        top: 63,
        title: "Waiting for payment",
        body: "M-Pesa sales and purchases waiting for their message. Each matches on its own when the message names the customer or its code; otherwise you tap to confirm.",
      },
      {
        top: 86,
        title: "Ask about the business",
        body: "Questions in plain words, answered on your phone.",
      },
    ],
    workflow: {
      title: "A day in the shop, step by step",
      lead: "From the first sale to closing time, this is what a Business space that sells products does. The figures are examples.",
      steps: [
        {
          id: "sell",
          title: "Ring up a sale",
          body: "Tap items or type an amount, then take cash, M-Pesa, bank, credit or a split. Stock goes down. When the M-Pesa or bank message arrives, it matches the sale on its own if it names the customer or its code; otherwise the app suggests it for you to confirm.",
          where: "Today › +, then Sell",
          example: {
            message:
              "XX00XX0000 Confirmed. Ksh450.00 received from EXAMPLE CUSTOMER on 5/11/26 at 10:42 AM. New Account balance is Ksh8,210.00.",
            mark: "Ksh450.00",
            rows: [
              {
                title: "Sale: 2 items",
                detail: "M-Pesa · matched to the sale",
                amount: "+450",
                in: true,
              },
            ],
          },
        },
        {
          id: "receipt",
          title: "Give a receipt",
          body: "Share it as a picture, PDF or text on WhatsApp or SMS, or print it on a Bluetooth receipt printer. Add your logo, till number, M-PESA QR and KRA PIN once, in Settings.",
          where: "After a sale › Share receipt or Print",
          screen: "receipt",
          caption: "Share or print a receipt.",
        },
        {
          id: "credit",
          title: "Sell on credit, then remind",
          body: "Choose On credit, with the customer and a due date. People shows who owes you and who has owed for over two weeks. Remind opens WhatsApp or SMS with the message ready for you to send, and you can share a statement as a PDF.",
          where: "Pay › On credit, then People › Customers",
          screen: "people",
          caption: "Who owes you, with a reminder for each.",
        },
        {
          id: "suppliers",
          title: "Buy stock and pay suppliers",
          body: "Tap Bought for stock or a cost, paid now or Pay later with the supplier and a date. People › Suppliers shows what you owe, what's due this week and what you paid this month.",
          where: "Today › Bought, and People › Suppliers",
        },
        {
          id: "stock",
          title: "Keep stock right",
          body: "Each item shows what it costs you, the profit on each and about how many days it will last at your usual pace. Count stock with a reason when something is spoiled, used, lost or miscounted, in your own units: a tot, a bunch, a crate of 24.",
          where: "Stock",
          screen: "stock",
          caption: "What is running low, and what stock is worth.",
        },
        {
          id: "close",
          title: "Close the day",
          body: "See what should be in the drawer, enter the cash you counted, and keep a note of any difference or book it. Payments that aren't matched to a sale wait here to be matched. It works even if you close at 2, 4 or 6 am.",
          where: "Today › Close day",
          screen: "closeDay",
          caption: "Does the drawer match?",
        },
        {
          id: "review",
          title: "See how the shop is doing",
          body: "Insights shows profit this month, best sellers, sales by day and how customers pay. Full records come as PDF or CSV: profit and loss, cash book, customers and suppliers, and a report made for a Sacco, a lender or an accountant.",
          where: "Insights, and Insights › Full records",
          figures: {
            rows: [
              { label: "Sales this month", value: "180,000" },
              { label: "What the goods sold cost", value: "−126,000" },
              { label: "Running costs", value: "−35,000" },
              { label: "Profit", value: "19,000", total: true },
            ],
            caption:
              "Example figures in KES, worked through in the lesson Profit isn't the same as sales.",
          },
        },
      ],
    },
    fits: {
      title: "Shops it fits",
      lead: "Anywhere you sell things you buy, keep stock and give credit.",
      items: [
        {
          who: "Dukas and kiosks",
          how: "Item tiles for quick sales, credit for regular customers, and M-Pesa payments matched to each sale.",
        },
        {
          who: "Market stalls",
          how: "Sell in your own units, such as a bunch, a heap or a kilo, and type an amount when there's no item to tap.",
        },
        {
          who: "Bars",
          how: "Tots and crates of 24, tabs for customers, and closing the day after midnight.",
        },
        {
          who: "Hardware and spare parts",
          how: "Many items with their cost and profit each, suppliers you pay later, and statements for account customers.",
        },
        {
          who: "Salons and mechanics who sell products",
          how: "Choose Both to get the till and stock for products alongside your services.",
        },
      ],
      limits:
        "Not built: payroll (wages are a category) and stock alerts as notifications (they show in the app). Tax figures are estimates to check with KRA.",
    },
    rowsTitle: "Everything it does for a shop",
    rows: [
      {
        title: "How did today go?",
        body: "Today's sales by cash, M-Pesa and credit, next to a usual day.",
        where: "Today",
        label: "live",
      },
      {
        title: "Ring up a sale",
        body: "Tap items or type an amount, take cash, M-Pesa, bank or credit. The M-Pesa message matches the sale on its own when it names the customer; otherwise you confirm it with a tap.",
        where: "Today › +, then Sell",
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
        where: "Today › Close day",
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
    name: "Independent work and services",
    summary:
      "Clients, work, invoices, withholding tax, payments and exchange rates",
    title: "Bill clients however you charge, and know when you're paid in full",
    lead: "For consultants, freelancers, contractors, tutors and trades. Add a Business space and choose Services.",
    tabs: ["Home", "Clients", "Work", "Invoices", "More"],
    hero: {
      screen: "consultingHome",
      caption: "Home in a services business. Example figures.",
    },
    notes: [
      {
        top: 31,
        title: "Outstanding",
        body: "What clients owe, how much of it is overdue and how late, in the client's currency.",
      },
      {
        top: 51,
        title: "Do next",
        body: "Hours not yet billed, late invoices and money in that isn't matched to an invoice.",
      },
      {
        top: 69,
        title: "Owed by",
        body: "Each client who owes you, how much and how late, with Clients a tap away.",
      },
      {
        top: 93,
        title: "Received this month",
        body: "What clients have paid this month, in each currency.",
      },
    ],
    workflow: {
      title: "One client, from first piece of work to money in",
      lead: "Here's the whole cycle for one client, whether you charge by the day, by the job or by the item. The figures are examples.",
      steps: [
        {
          id: "client",
          title: "Add the client",
          body: "Their name and contact, the currency they pay in and how many days they get to pay, and their KRA PIN for invoices. If they hold back withholding tax, switch on Client withholds tax for the work you do for them.",
          where: "Clients › New client",
          screen: "consultingClient",
          caption: "One client's balance, engagements and hours.",
        },
        {
          id: "work",
          title: "Record the work, however you charge",
          body: "A day rate, hourly rate or monthly retainer fills a month grid you can complete in one step, or log time on a timesheet or with a timer. A quoted job is billed by milestone, with a deposit and an amount held back until the end. Services priced per item work too.",
          where: "Work › Time, Timesheet and Calendar",
          screen: "job",
          caption:
            "A quote paid in milestones: what is paid and what to invoice.",
        },
        {
          id: "invoice",
          title: "Build the invoice",
          body: "Choose the period, and billable time and expenses you can recharge are pulled in. Confirm the rates, issue it in the client's currency, and send it alone or as a package with the timesheet and receipts. eTIMS details are typed in; the app doesn't connect to eTIMS.",
          where: "Invoices › New invoice, then Package",
          screen: "contractInvoice",
          caption: "An invoice in US dollars, with withholding tax.",
        },
        {
          id: "tax",
          title: "Record tax withheld as a credit",
          body: "When the client pays, record the tax they held back and its certificate number. It's kept as a tax credit rather than lost income, and the Tax screen adds it up.",
          where: "Invoice › Record payment",
          figures: {
            rows: [
              { label: "Invoice 014", value: "USD 1,200.00" },
              { label: "Withheld by the client, 5%", value: "−USD 60.00" },
              { label: "Paid in", value: "USD 1,140.00", total: true },
            ],
            caption: "Example figures. The USD 60 counts towards your tax.",
          },
        },
        {
          id: "rate",
          title: "Get the exchange rate right",
          body: "For a foreign currency, enter the rate on the day the money arrived. The app works out the realised gain or loss against the invoice's rate, and keeps a separate rate for tax. At 129.00 on the invoice and 130.00 when it arrived, USD 1,140 brings a KES 1,140 gain.",
          where: "Invoice › Record payment › Settlement",
          screen: "consultingSettlement",
          caption: "An invoice in euros, and the rate used.",
        },
        {
          id: "match",
          title: "Match money in to invoices",
          body: "Payments are recorded in full or in part, with any bank charge, and linked to the money that arrived. Match payments shows what a client says they paid, what's waiting to be matched and any client credit. Invoices show as issued, part paid or overdue, with the days late.",
          where: "Invoices › Match payments",
        },
        {
          id: "review",
          title: "See what each client is worth, and the tax",
          body: "Each client shows its profitability, and each engagement what's collected, what's billed but not paid and where it's heading at the current pace. Tax estimates add up Turnover Tax or income tax and what clients withheld.",
          where: "Clients, and More › Insights and Tax",
          screen: "taxObligations",
          caption: "Tax: what kind of income it is, and payments to KRA.",
        },
      ],
    },
    fits: {
      title: "However you charge",
      lead: "The app bills by time, by retainer, by milestone or by item. Here's how that fits different kinds of work.",
      items: [
        {
          who: "Consultants and advisers",
          how: "A day or hourly rate, or a monthly retainer, in the client's currency, with withholding tax.",
        },
        {
          who: "Designers, developers and writers",
          how: "A quoted project paid by milestone, with a deposit and an amount held back until it's done.",
        },
        {
          who: "Contractors and trades",
          how: "A quoted job with milestones, and parts or expenses added to the invoice.",
        },
        {
          who: "Tutors and coaches",
          how: "Hours on the timesheet, or each session as a priced item on a monthly invoice.",
        },
        {
          who: "Salons, barbers and transport",
          how: "Clients and invoices for regular customers. A salon that also sells products can choose Both for the till and stock.",
          not: "Walk-in customers, trips and bookings don't have their own screens.",
        },
      ],
      limits:
        "Not built yet: bookings and appointments, payouts from ride-hailing or delivery platforms, and commission splits. The app asks how you charge, but these answers don't change anything yet.",
    },
    rowsTitle: "Everything it does for independent work",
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
    name: "Households, groups, rentals and farms",
    summary: "Each kind of money kept apart, and shared when you choose",
    title: "Keep each kind of money in its own space",
    lead: "Every space has its own encrypted records, so the home's money never mixes with the shop's or the chama's. Switch between them from Spaces.",
    hero: {
      screen: "spaces",
      caption: "Spaces: each one kept apart. Sample names.",
    },
    fits: {
      title: "What each space adds, and what it doesn't",
      lead: "These spaces share Activity, Plan, Goals, Insights, splitting a payment and statement import. What changes is the categories, the figure on Home and who you can share with.",
      items: [
        {
          who: "Household",
          how: "Home shows what's left for the home this month and how many people add money. Categories for groceries, rent, school fees, health and giving. Share with up to 6 people, with approval when someone edits another person's record.",
          not: "Splitting one bill between members.",
          label: "live",
        },
        {
          who: "Savings group",
          how: "Home shows what's in the group's pot, how many members paid in this month and loans out. Categories for contributions, loan repayments, fines, payouts and group costs. Share with up to 30 people, with a treasurer and approvals.",
          not: "A member register, contribution schedules, rotation order and loan schedules.",
          label: "live",
        },
        {
          who: "Rental property",
          how: "Home shows profit this month, from rent and costs. Categories for rent, deposits, repairs, the caretaker and land rates. Just for you; it can't be shared.",
          not: "Tenants, units, a rent roll and arrears.",
          label: "live",
        },
        {
          who: "Farm",
          how: "Home shows profit over the last six months. Categories for harvest sales, seed, fertiliser, labour, feed, tools and fuel. Just for you; it can't be shared.",
          not: "Seasons you define, crops and yields.",
          label: "live",
        },
        {
          who: "Something else",
          how: "A balance on Home and the personal categories, for a project or anything you want kept apart. Just for you; it can't be shared.",
          label: "live",
        },
      ],
    },
    rowsTitle: "Five more kinds of space",
    rows: [],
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
      caption: "Ask: a question in plain words. Example figures.",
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
